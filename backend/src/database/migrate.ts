import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pool, waitForDatabase } from "./pool";

/**
 * Applies the SQL schema. Statements are idempotent (CREATE TABLE IF NOT EXISTS),
 * so this can safely run on every deploy.
 */
export async function migrate(): Promise<void> {
  await waitForDatabase();

  const schema = readFileSync(join(__dirname, "schema.sql"), "utf-8");
  const statements = schema
    // Strip full-line SQL comments so they don't swallow the statement that follows.
    .replace(/^\s*--.*$/gm, "")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const conn = await pool.getConnection();
  try {
    for (const statement of statements) {
      await conn.query(statement);
    }
    console.log(`Migration complete: ${statements.length} statements applied.`);
  } finally {
    conn.release();
  }
}

// Allow running directly: `npm run db:migrate`
if (require.main === module) {
  migrate()
    .then(() => pool.end())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Migration failed:", err);
      process.exit(1);
    });
}
