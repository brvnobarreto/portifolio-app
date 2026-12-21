import { NextFunction, Request, Response } from "express";

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }

  if (err && typeof err === "object" && "type" in err) {
    if (err.type === "entity.parse.failed") {
      return res
        .status(400)
        .json({ error: "O corpo da requisição deve conter JSON válido." });
    }
    if (err.type === "entity.too.large") {
      return res
        .status(413)
        .json({ error: "A mensagem excede o tamanho permitido." });
    }
  }

  if (err instanceof Error) {
    console.error("Unhandled request error", {
      name: err.name,
      message: err.message,
    });
  } else {
    console.error("Unhandled request error", { type: typeof err });
  }
  return res
    .status(500)
    .json({ error: "Serviço indisponível. Tente novamente mais tarde." });
}
