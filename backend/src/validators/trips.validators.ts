import { body, param, query } from "express-validator";

export const listTripsRules = [
  query("origin").optional().isString(),
  query("destination").optional().isString(),
  query("date").optional().isISO8601().withMessage("date debe ser YYYY-MM-DD"),
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 100 })
];

export const createTripRules = [
  body("origin").isString().trim().notEmpty(),
  body("destination").isString().trim().notEmpty(),
  body("departureTime").isISO8601().withMessage("departureTime debe ser ISO date"),
  body("capacity").isInt({ min: 1 }),
  body("price").isFloat({ min: 0 }),
  body("busPlate").optional().isString()
];

export const updateTripRules = [
  param("id").isMongoId().withMessage("id inválido"),
  body("origin").optional().isString(),
  body("destination").optional().isString(),
  body("departureTime").optional().isISO8601(),
  body("capacity").optional().isInt({ min: 1 }),
  body("price").optional().isFloat({ min: 0 }),
  body("busPlate").optional().isString()
];

export const deleteTripRules = [
  param("id").isMongoId().withMessage("id inválido")
];
