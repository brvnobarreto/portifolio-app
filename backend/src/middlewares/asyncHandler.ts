import { NextFunction, Request, Response, RequestHandler } from "express";

/**
 * Wraps an async route handler so rejected promises are forwarded to the
 * Express error handler instead of crashing the process.
 */
export function asyncHandler(handler: RequestHandler): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}
