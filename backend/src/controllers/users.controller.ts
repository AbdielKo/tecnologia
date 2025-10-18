import { Request, Response } from "express";
import User from "../models/User.js";
import { ok } from "../utils/response.js";

// GET /api/users
export async function listUsers(_req: Request, res: Response) {
  const users = await User.find().select("-password");
  res.json(ok(users));
}
