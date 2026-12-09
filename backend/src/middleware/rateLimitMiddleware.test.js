import assert from "node:assert/strict";
import { once } from "node:events";
import express from "express";
import { test } from "node:test";
import { createRateLimitMiddleware } from "./rateLimitMiddleware.js";

test("limits the notes API and leaves unrelated routes available", async (t) => {
  const app = express();
  app.use(
    "/api/notes",
    createRateLimitMiddleware({ windowMs: 60_000, limit: 1 }),
  );
  app.get("/api/notes", (_req, res) => res.json({ ok: true }));
  app.get("/health", (_req, res) => res.json({ ok: true }));

  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  const firstNotesResponse = await fetch(`${baseUrl}/api/notes`);
  assert.equal(firstNotesResponse.status, 200);

  const exceededResponse = await fetch(`${baseUrl}/api/notes`);
  assert.equal(exceededResponse.status, 429);
  assert.equal(
    (await exceededResponse.json()).message,
    "Too many requests, please try again later.",
  );
  assert.ok(
    exceededResponse.headers.get("ratelimit") ||
      exceededResponse.headers.get("ratelimit-limit"),
  );

  assert.equal((await fetch(`${baseUrl}/health`)).status, 200);
  assert.equal((await fetch(`${baseUrl}/health`)).status, 200);
});
