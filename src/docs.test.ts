import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("API docs", () => {
  it("serves the Scalar UI at /docs", async () => {
    const res = await request(app).get("/docs");

    expect(res.status).toBe(200);
    expect(res.type).toBe("text/html");
    expect(res.text).toContain("/docs/openapi.json");
  });

  it("combines every module's YAML into one spec", async () => {
    const { body } = await request(app).get("/docs/openapi.json");
    const operations = Object.entries(body.paths).flatMap(([route, item]) =>
      Object.keys(item as object)
        .filter((key) => key !== "parameters")
        .map((method) => `${method.toUpperCase()} ${route}`),
    );

    expect(operations.sort()).toEqual([
      "DELETE /todos/{id}",
      "GET /health",
      "GET /todos",
      "GET /todos/{id}",
      "PATCH /todos/{id}",
      "POST /todos",
    ]);
  });

  it("has no broken $ref", async () => {
    const { body } = await request(app).get("/docs/openapi.json");
    const refs = [...JSON.stringify(body).matchAll(/"\$ref":"#\/([^"]+)"/g)];
    const broken = refs
      .map(([, pointer]) => pointer)
      .filter(
        (pointer) =>
          pointer.split("/").reduce((node, key) => node?.[key], body) ===
          undefined,
      );

    expect(refs.length).toBeGreaterThan(0);
    expect(broken).toEqual([]);
  });
});
