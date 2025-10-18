import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  console.error(err);

  if (err?.name === "CastError") {
    return res.status(400).json({ message: "Identificador inválido" });
  }

  if (err?.name === "ValidationError") {
    const details = Object.values(err.errors || {}).map((e: any) => e.message);
    return res.status(400).json({ message: "Datos inválidos", details });
  }

  const code = err.status || 500;
  res.status(code).json({ message: err.message || "Error interno" });
}
