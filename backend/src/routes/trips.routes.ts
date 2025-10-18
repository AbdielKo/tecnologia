import { Router } from "express";
import { listTrips, createTrip, updateTrip, deleteTrip } from "../controllers/trips.controller.js";
import { auth, authorizeRole } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { listTripsRules, createTripRules, updateTripRules, deleteTripRules } from "../validators/trips.validators.js";

const router = Router();

router.get("/", listTripsRules, validate as any, listTrips as any);
router.post("/", auth as any, authorizeRole("admin", "secretary") as any, createTripRules, validate as any, createTrip as any);
router.put("/:id", auth as any, authorizeRole("admin", "secretary") as any, updateTripRules, validate as any, updateTrip as any);
router.delete("/:id", auth as any, authorizeRole("admin") as any, deleteTripRules, validate as any, deleteTrip as any);

export default router;
