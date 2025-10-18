import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
import { optionalAuth } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { registerRules, loginRules } from "../validators/auth.validators.js";

const router = Router();

/** Registro público; si el token es de admin y envías role=secretary/admin, crea staff */
router.post("/register", optionalAuth as any, registerRules, validate as any, register as any);
router.post("/login", loginRules, validate as any, login as any);

export default router;
