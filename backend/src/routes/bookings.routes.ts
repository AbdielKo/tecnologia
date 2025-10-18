import { Router } from "express";
import { auth, authorizeRole } from "../middlewares/auth.js";
import { createBooking, myBookings, listBookings, cancelBooking } from "../controllers/bookings.controller.js";
import { validate } from "../middlewares/validate.js";
import { createBookingRules, cancelBookingRules } from "../validators/bookings.validators.js";

const router = Router();

router.post("/", auth as any, authorizeRole("user", "secretary", "admin") as any, createBookingRules, validate as any, createBooking as any);
router.get("/my", auth as any, authorizeRole("user", "secretary", "admin") as any, myBookings as any);
router.get("/", auth as any, authorizeRole("admin", "secretary") as any, listBookings as any);
router.put("/:id/cancel", auth as any, authorizeRole("user", "secretary", "admin") as any, cancelBookingRules, validate as any, cancelBooking as any);

export default router;
