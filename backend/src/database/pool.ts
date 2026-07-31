import mysql from "mysql2/promise";
import { env } from "../config/env";

export const pool = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  namedPlaceholders: true,
});

/**
 * Waits for the database to accept connections. Useful on startup when the
 * MySQL container may still be initializing.
 */
export async function waitForDatabase(retries = 10, delayMs = 3000): Promise<void> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const conn = await pool.getConnection();
      conn.release();
      return;
    } catch (err) {
      const remaining = retries - attempt;
      console.warn(
        `Database not ready (attempt ${attempt}/${retries}). Retrying in ${delayMs}ms...`
      );
      if (remaining === 0) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}
