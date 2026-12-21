import { NextFunction, Request, Response } from "express";

type Bucket = { count: number; resetAt: number };

const windowMs = 15 * 60 * 1000;
const maxRequests = 5;
const buckets = new Map<string, Bucket>();

function getClientKey(req: Request): string {
  return req.ip || req.socket.remoteAddress || "unknown";
}

export function contactRateLimit(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const now = Date.now();
  const key = getClientKey(req);
  const current = buckets.get(key);
  const bucket = !current || current.resetAt <= now
    ? { count: 0, resetAt: now + windowMs }
    : current;

  bucket.count += 1;
  buckets.set(key, bucket);

  if (bucket.count > maxRequests) {
    const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
    res.setHeader("Retry-After", retryAfter);
    return res.status(429).json({
      error: "Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.",
    });
  }

  // Keep the in-memory store bounded when the process receives many distinct clients.
  if (buckets.size > 10000) {
    for (const [bucketKey, value] of buckets) {
      if (value.resetAt <= now) buckets.delete(bucketKey);
    }
  }

  return next();
}
