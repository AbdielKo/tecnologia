import Trip from "../models/Trip.js";

export async function checkAndHoldSeats(tripId: string, seats: number) {
  const trip = await Trip.findById(tripId);
  if (!trip) throw Object.assign(new Error("Viaje no encontrado"), { status: 404 });
  if (trip.seatsTaken + seats > trip.capacity) {
    throw Object.assign(new Error("No hay suficientes asientos"), { status: 400 });
  }
  trip.seatsTaken += seats;
  await trip.save();
  const total = seats * trip.price;
  return { trip, total };
}

export async function releaseSeats(tripId: string, seats: number) {
  const trip = await Trip.findById(tripId);
  if (!trip) return;
  trip.seatsTaken = Math.max(0, trip.seatsTaken - seats);
  await trip.save();
}
