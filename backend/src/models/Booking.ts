import mongoose, { Schema, Document, Types } from "mongoose";

export type BookingStatus = "confirmed" | "cancelled";

export interface IBooking extends Document {
  user: Types.ObjectId;
  trip: Types.ObjectId;
  seats: number;
  total: number;
  status: BookingStatus;
}

const BookingSchema = new Schema<IBooking>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    trip: { type: Schema.Types.ObjectId, ref: "Trip", required: true },
    seats: { type: Number, required: true, min: 1 },
    total: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["confirmed", "cancelled"], default: "confirmed" }
  },
  { timestamps: true }
);

export default mongoose.model<IBooking>("Booking", BookingSchema);
