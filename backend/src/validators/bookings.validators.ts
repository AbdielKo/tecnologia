import { body, param } from "express-validator";

export const createBookingRules = [
  body("trip").isMongoId().withMessage("trip inválido"),
  body("seats").isInt({ min: 1 }).withMessage("seats debe ser entero >= 1")
];

export const cancelBookingRules = [
  param("id").isMongoId().withMessage("id inválido")
];
