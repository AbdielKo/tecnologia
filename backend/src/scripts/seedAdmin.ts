import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

async function run() {
  await connectDB();
  const email = process.argv[2] || "admin@eterazama.com";
  const pass = process.argv[3] || "admin123";
  const name = "Admin";
  let u = await User.findOne({ email });
  if (u) {
    u.role = "admin";
    await u.save();
    console.log("✅ Admin actualizado:", email);
  } else {
    await User.create({ name, email, password: pass, role: "admin" });
    console.log("✅ Admin creado:", email);
  }
  process.exit(0);
}
run().catch(e => { console.error(e); process.exit(1); });
