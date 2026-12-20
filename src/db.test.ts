import mongoose from "mongoose";
import { afterEach, describe, expect, it, vi } from "vitest";
import { connectDatabase } from "./db.js";

describe("connectDatabase", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("connects with MONGODB_URI", async () => {
    const connect = vi.spyOn(mongoose, "connect").mockResolvedValue(mongoose);
    vi.stubEnv("MONGODB_URI", "mongodb://db.test/example");

    await connectDatabase();

    expect(connect).toHaveBeenCalledWith("mongodb://db.test/example", {
      serverSelectionTimeoutMS: 5000,
    });
  });

  it("fails clearly when MONGODB_URI is missing", async () => {
    const connect = vi.spyOn(mongoose, "connect").mockResolvedValue(mongoose);
    vi.stubEnv("MONGODB_URI", "");

    await expect(connectDatabase()).rejects.toThrow("MONGODB_URI is not set");
    expect(connect).not.toHaveBeenCalled();
  });
});
