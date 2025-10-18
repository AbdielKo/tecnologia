import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface JwtPayload {
  id: string;
  role: "admin" | "secretary" | "user";
}

export function auth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token faltante" });
  }
  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    // @ts-ignore
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Token inválido" });
  }
}

export function authorizeRole(...roles: Array<"admin" | "secretary" | "user">) {
  return (req: Request, res: Response, next: NextFunction) => {
    // @ts-ignore
    const user = req.user as JwtPayload | undefined;
    if (!user) return res.status(401).json({ message: "No autenticado" });
    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: "No autorizado" });
    }
    next();
  };
}

/** Permite continuar sin token. Si hay token válido, adjunta req.user */
export function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) {
    const token = header.split(" ")[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
      // @ts-ignore
      req.user = decoded;
    } catch {
      // ignorar token inválido
    }
  }
  next();
}
