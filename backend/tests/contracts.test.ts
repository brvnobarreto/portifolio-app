import assert from "node:assert/strict";
import { test } from "node:test";
import { getHealth } from "../src/controllers/healthController";
import { HttpError } from "../src/middlewares/errorHandler";
import { pool } from "../src/database/pool";
import { projectRepository } from "../src/repositories/projectRepository";
import { portfolioService } from "../src/services/portfolioService";

test("unknown project slug is exposed as a 404 domain error", async () => {
  const original = projectRepository.findBySlug;
  projectRepository.findBySlug = async () => null;
  try {
    await assert.rejects(
      portfolioService.getProjectBySlug("missing-project"),
      (error: unknown) =>
        error instanceof HttpError &&
        error.status === 404 &&
        error.message === "Project not found",
    );
  } finally {
    projectRepository.findBySlug = original;
  }
});

test("health endpoint reports degraded status when the database is unavailable", async () => {
  const original = pool.query;
  pool.query = async () => {
    throw new Error("isolated database unavailable");
  };

  const response = {
    statusCode: 0,
    body: undefined as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(body: unknown) {
      this.body = body;
      return this;
    },
  };

  try {
    await getHealth({} as never, response as never);
    assert.equal(response.statusCode, 503);
    assert.deepEqual(response.body, {
      status: "degraded",
      database: "down",
      timestamp: (response.body as { timestamp: string }).timestamp,
    });
  } finally {
    pool.query = original;
  }
});
