import express from "express";
import { setupSwagger } from "./config/swagger.js";
import { healthRouter } from "./modules/health/health.routes.js";
import { todosRouter } from "./modules/todos/todo.routes.js";

export const app = express();

app.use("/health", healthRouter);
app.use("/todos", express.json(), todosRouter);
setupSwagger(app);
