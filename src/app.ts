import express from "express";
import { todosRouter } from "./routes/todos.js";

export const app = express();

app.use("/todos", express.json(), todosRouter);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});
