import mongoose, { Schema, Document } from "mongoose";

export interface ITrip extends Document {
  origin: string;
  destination: string;
  departureTime: Date;
  busPlate?: string;
  capacity: number;
  price: number;
  seatsTaken: number;
}

const TripSchema = new Schema<ITrip>(
  {
    origin: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    departureTime: { type: Date, required: true },
    busPlate: { type: String },
    capacity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    seatsTaken: { type: Number, default: 0 }
  },
  { timestamps: true }
);

// índice para filtrar rápido por ruta y fecha
TripSchema.index({ origin: 1, destination: 1, departureTime: 1 });

export default mongoose.model<ITrip>("Trip", TripSchema);
