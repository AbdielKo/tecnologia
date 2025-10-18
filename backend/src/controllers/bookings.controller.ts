import { Request, Response } from "express";
import Booking from "../models/Booking.js";
import { ok } from "../utils/response.js";
import { checkAndHoldSeats, releaseSeats } from "../services/booking.service.js";

// POST /api/bookings  { trip, seats }
export async function createBooking(req: Request, res: Response) {
  const { trip, seats } = req.body as { trip: string; seats: number };
  if (!trip || !seats || seats < 1) return res.status(400).json({ message: "Datos inválidos" });
  // @ts-ignore
  const userId = (req.user && req.user.id) as string;

  const { total } = await checkAndHoldSeats(trip, seats);
  const booking = await Booking.create({ user: userId, trip, seats, total, status: "confirmed" });
  res.status(201).json(ok(booking));
}

// GET /api/bookings/my
export async function myBookings(req: Request, res: Response) {
  // @ts-ignore
  const userId = req.user.id as string;
  const bookings = await Booking.find({ user: userId }).populate("trip");
  res.json(ok(bookings));
}

// GET /api/bookings  (admin/secretary)
export async function listBookings(_req: Request, res: Response) {
  const bookings = await Booking.find().populate("trip user", "-password");
  res.json(ok(bookings));
}

// PUT /api/bookings/:id/cancel
export async function cancelBooking(req: Request, res: Response) {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Reserva no encontrada" });

  // @ts-ignore
  const user = req.user as { id: string; role: string };
  const isOwner = booking.user.toString() === user.id;
  const canManage = user.role === "admin" || user.role === "secretary";
  if (!isOwner && !canManage) return res.status(403).json({ message: "No autorizado" });

  if (booking.status === "cancelled") return res.json(ok(booking));

  booking.status = "cancelled";
  await booking.save();
  await releaseSeats(booking.trip.toString(), booking.seats);
  res.json(ok(booking));
}
