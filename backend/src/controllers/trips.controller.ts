import { Request, Response } from "express";
import Trip from "../models/Trip.js";
import { ok } from "../utils/response.js";

// GET /api/trips?origin=&destination=&date=YYYY-MM-DD&page=1&limit=10
export async function listTrips(req: Request, res: Response) {
  const { origin, destination, date } = req.query as { origin?: string; destination?: string; date?: string };
  const q: any = {};
  if (origin) q.origin = new RegExp(`^${origin}$`, "i");
  if (destination) q.destination = new RegExp(`^${destination}$`, "i");
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    q.departureTime = { $gte: start, $lt: end };
  }

  const page = Math.max(parseInt((req.query.page as string) || "1"), 1);
  const limit = Math.max(parseInt((req.query.limit as string) || "10"), 1);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Trip.find(q).sort({ departureTime: 1 }).skip(skip).limit(limit),
    Trip.countDocuments(q)
  ]);

  res.json(ok({ page, limit, total, items }));
}

// POST /api/trips
export async function createTrip(req: Request, res: Response) {
  const trip = await Trip.create(req.body);
  res.status(201).json(ok(trip));
}

// PUT /api/trips/:id
export async function updateTrip(req: Request, res: Response) {
  const trip = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!trip) return res.status(404).json({ message: "Viaje no encontrado" });
  res.json(ok(trip));
}

// DELETE /api/trips/:id
export async function deleteTrip(req: Request, res: Response) {
  const trip = await Trip.findByIdAndDelete(req.params.id);
  if (!trip) return res.status(404).json({ message: "Viaje no encontrado" });
  res.json(ok({ deleted: true }));
}
