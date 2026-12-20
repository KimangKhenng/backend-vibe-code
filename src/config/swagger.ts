import path from "node:path";
import { Scalar } from "@scalar/express-api-reference";
import type { Express } from "express";
import swaggerJSDoc from "swagger-jsdoc";

// Each module documents itself in YAML next to its code: *.routes.yaml holds
// paths, *.model.yaml holds schemas. New files are picked up automatically.
// Reuse definitions with $ref, not YAML anchors: swagger-jsdoc silently skips
// any file that declares an anchor.
const yamlFiles = path.join(
  import.meta.dirname,
  "..",
  "**/*.{routes,model}.yaml",
);

export function setupSwagger(app: Express) {
  const spec = swaggerJSDoc({
    definition: {
      openapi: "3.0.3",
      info: { title: "Backend Vibe Code API", version: "1.0.0" },
      servers: [{ url: "/" }],
    },
    apis: [yamlFiles],
    failOnErrors: true,
  });

  app.get("/docs/openapi.json", (_req, res) => {
    res.json(spec);
  });

  app.get(
    "/docs",
    Scalar({
      url: "/docs/openapi.json",
      pageTitle: "Backend Vibe Code API docs",
      // Keep the API description on this machine: no analytics or AI features,
      // and no Scalar toolbar (share, deploy and sign-up prompts) on localhost.
      showDeveloperTools: "never",
      telemetry: false,
      agent: { disabled: true },
      mcp: { disabled: true },
    }),
  );
}
