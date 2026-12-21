import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pool, waitForDatabase } from "./pool";
import { RowDataPacket } from "mysql2";

export interface Migration {
  version: number;
  name: string;
  sql: string;
}

export function splitSqlStatements(sql: string): string[] {
  return sql
    .replace(/^\s*--.*$/gm, "")
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean);
}

export const migrations: Migration[] = [
  {
    version: 1,
    name: "initial-schema",
    sql: readFileSync(join(__dirname, "schema.sql"), "utf-8"),
  },
];

export async function migrate(): Promise<void> {
  await waitForDatabase();
  const conn = await pool.getConnection();
  try {
    await conn.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version INT UNSIGNED PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    const [rows] = await conn.query<(RowDataPacket & { version: number })[]>(
      "SELECT version FROM schema_migrations ORDER BY version ASC",
    );
    const applied = new Set(rows.map((row) => Number(row.version)));
    let appliedCount = 0;

    for (const migration of migrations) {
      if (applied.has(migration.version)) continue;

      await conn.beginTransaction();
      try {
        for (const statement of splitSqlStatements(migration.sql)) {
          await conn.query(statement);
        }
        await conn.execute(
          "INSERT INTO schema_migrations (version, name) VALUES (?, ?)",
          [migration.version, migration.name],
        );
        await conn.commit();
        appliedCount += 1;
      } catch (error) {
        await conn.rollback();
        throw error;
      }
    }
    console.log(`Migration complete: ${appliedCount} version(s) applied.`);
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
