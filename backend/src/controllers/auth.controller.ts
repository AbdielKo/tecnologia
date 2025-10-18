import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

function signToken(id: string, role: string) {
  return jwt.sign({ id, role }, process.env.JWT_SECRET!, {
    expiresIn: process.env.JWT_EXPIRES || "7d",
  });
}

// POST /api/auth/register
export async function register(req: Request, res: Response) {
  const { name, email, password, role } = req.body;

  // Seguridad: si envían role, solo admin puede crear secretary
  if (role && !["user", "secretary", "admin"].includes(role)) {
    return res.status(400).json({ message: "Rol inválido" });
  }

  // Si piden crear secretary/admin, debe venir un admin autenticado
  // @ts-ignore
  const requester = req.user as { role?: string } | undefined;

  let finalRole = "user";
  if (role && role !== "user") {
    if (!requester || requester.role !== "admin") {
      return res.status(403).json({ message: "Solo admin puede crear ese rol" });
    }
    finalRole = role;
  }

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "Email ya registrado" });

  const user = await User.create({ name, email, password, role: finalRole });
  const token = signToken(user.id, user.role);
  res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

// POST /api/auth/login
export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: "Credenciales inválidas" });
  }
  const token = signToken(user.id, user.role);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}
