import { existsSync } from "node:fs";
import mongoose from "mongoose";
import request from "supertest";
import { afterAll, beforeAll, expect, it } from "vitest";
import { app } from "./app.js";

if (existsSync(".env")) process.loadEnvFile();

// Needs MongoDB running (docker compose up -d). Each run creates its own
// database and drops it, so development data is never touched.
beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI!, {
    dbName: `backend-vibe-code-test-${Date.now()}`,
    serverSelectionTimeoutMS: 5000,
  });
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

it("creates a todo (201)", async () => {
  const res = await request(app).post("/todos").send({ title: "Buy milk" });
  expect(res.status).toBe(201);
});
it("rejects a missing title (400)", async () => {
  const res = await request(app).post("/todos").send({});
  expect(res.status).toBe(400);
});
it("returns 404 for an unknown id", async () => {
  const res = await request(app).delete("/todos/64b7f0c2a1b2c3d4e5f60718");
  expect(res.status).toBe(404);
});
