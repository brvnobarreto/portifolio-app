import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import type { Server } from "node:http";
import { app } from "../src/app";
import { pool } from "../src/database/pool";
import { contactSchema } from "../src/services/contactService";

let server: Server;
let base: string;
before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  base = `http://127.0.0.1:${address.port}`;
});
after(async () => {
  await new Promise<void>((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
  await pool.end();
});

test("invalid contact is rejected before accessing the database", async () => {
  const response = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "  ", email: "invalido", message: "curta" }),
  });
  assert.equal(response.status, 400);
  const body = (await response.json()) as { error: string };
  assert.match(body.error, /nome/);
  assert.match(body.error, /e-mail/);
  assert.match(body.error, /mensagem/);
});

test("valid input is trimmed and overlong messages are rejected", () => {
  const input = {
    name: " Bruno ",
    email: " bruno@example.com ",
    message: " Uma mensagem válida. ",
  };
  assert.deepEqual(contactSchema.parse(input), {
    name: "Bruno",
    email: "bruno@example.com",
    message: "Uma mensagem válida.",
  });
  assert.equal(
    contactSchema.safeParse({ ...input, message: "a".repeat(2001) }).success,
    false,
  );
});

test("malformed JSON returns 400 rather than a server error", async () => {
  const response = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{invalid",
  });
  assert.equal(response.status, 400);
  assert.match(((await response.json()) as { error: string }).error, /JSON/);
});

test("oversized payload returns 413 without accessing the database", async () => {
  const response = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "x".repeat(17000) }),
  });
  assert.equal(response.status, 413);
});

test("invalid featured query parameter returns 400 before accessing the database", async () => {
  const response = await fetch(`${base}/api/projects?featured=yes`);
  assert.equal(response.status, 400);
  assert.match(((await response.json()) as { error: string }).error, /featured/);
});

test("contact endpoint limits repeated attempts by client", async () => {
  const body = JSON.stringify({ name: "A", email: "invalido", message: "curta" });
  const responses = await Promise.all(
    Array.from({ length: 6 }, () =>
      fetch(`${base}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      }),
    ),
  );

  assert.ok(responses.every((response) => response.status === 400 || response.status === 429));
  const limited = responses.find((response) => response.status === 429);
  assert.ok(limited);
  assert.ok(Number(limited.headers.get("retry-after")) > 0);
});
