import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes.js";
import usersRoutes from "./routes/users.routes.js";
import tripsRoutes from "./routes/trips.routes.js";
import bookingsRoutes from "./routes/bookings.routes.js";

import { errorHandler } from "./middlewares/errorHandler.js";

import swaggerUi from "swagger-ui-express";
import fs from "fs";
import path from "path";

const swaggerPath = path.resolve("src/docs/swagger.json");
const swaggerDoc = JSON.parse(fs.readFileSync(swaggerPath, "utf-8"));

const app = express();

// Seguridad y utilidades
app.use(helmet());
app.use(cors({ origin: ["http://localhost:3000", "http://localhost:5173"], credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

// Rate limit básico para auth (evita brute force)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100, // 100 req por IP
  standardHeaders: true,
  legacyHeaders: false
});
app.use("/api/auth", authLimiter);

// Docs
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/trips", tripsRoutes);
app.use("/api/bookings", bookingsRoutes);

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true, service: "eterazama" }));

// Errores
app.use(errorHandler);

export default app;
