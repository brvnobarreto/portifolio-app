import { Request, Response } from "express";
import { pool } from "../database/pool";

export async function getHealth(_req: Request, res: Response) {
  let database = "down";
  try {
    await pool.query("SELECT 1");
    database = "up";
  } catch {
    database = "down";
  }

  res.status(database === "up" ? 200 : 503).json({
    status: database === "up" ? "ok" : "degraded",
    database,
    timestamp: new Date().toISOString(),
  });
}
