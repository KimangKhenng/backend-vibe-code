import { Router, type ErrorRequestHandler, type Response } from "express";
import mongoose from "mongoose";
import { Todo } from "../models/todo.js";

export const todosRouter = Router();

// Only these fields are writable by clients. Omitted fields stay untouched.
function todoFields(body: unknown) {
  const { title, completed } = (body ?? {}) as {
    title?: string;
    completed?: boolean;
  };

  return {
    ...(title !== undefined && { title }),
    ...(completed !== undefined && { completed }),
  };
}

function sendNotFound(res: Response) {
  res.status(404).json({ error: "Todo not found" });
}

todosRouter.get("/", async (_req, res) => {
  res.json(await Todo.find());
});

todosRouter.post("/", async (req, res) => {
  res.status(201).json(await Todo.create(todoFields(req.body)));
});

todosRouter.get("/:id", async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (!todo) return sendNotFound(res);
  res.json(todo);
});

todosRouter.patch("/:id", async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    todoFields(req.body),
    { returnDocument: "after", runValidators: true },
  );
  if (!todo) return sendNotFound(res);
  res.json(todo);
});

todosRouter.delete("/:id", async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return sendNotFound(res);
  res.status(204).end();
});

// Invalid input, including a malformed id, is the client's fault.
const handleInputErrors: ErrorRequestHandler = (error, _req, res, next) => {
  if (
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError
  ) {
    res.status(400).json({ error: error.message });
    return;
  }
  next(error);
};

todosRouter.use(handleInputErrors);
