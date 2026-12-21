import assert from "node:assert/strict";
import { test } from "node:test";
import { migrations, splitSqlStatements } from "../src/database/migrate";

test("initial migration is versioned and contains the schema", () => {
  assert.deepEqual(
    migrations.map(({ version, name }) => ({ version, name })),
    [{ version: 1, name: "initial-schema" }],
  );
  assert.match(migrations[0].sql, /CREATE TABLE IF NOT EXISTS profile/);
});

test("SQL splitter removes full-line comments and empty statements", () => {
  assert.deepEqual(
    splitSqlStatements("-- comment\nCREATE TABLE one (id INT);\n\n-- next\nSELECT 1;"),
    ["CREATE TABLE one (id INT)", "SELECT 1"],
  );
});
