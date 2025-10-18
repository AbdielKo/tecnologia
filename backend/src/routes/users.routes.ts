import { Router } from "express";
import { listUsers } from "../controllers/users.controller.js";
import { auth, authorizeRole } from "../middlewares/auth.js";

const router = Router();

router.get("/", auth as any, authorizeRole("admin") as any, listUsers as any);

export default router;
