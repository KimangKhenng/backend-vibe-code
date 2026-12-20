import { model, Schema } from "mongoose";

// `cast: false` rejects wrong types instead of converting them (123 -> "123").
const todoSchema = new Schema({
  title: { type: String, required: true, trim: true, cast: false },
  completed: { type: Boolean, required: true, default: false, cast: false },
});

export const Todo = model("Todo", todoSchema);
