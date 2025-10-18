import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚍 Eterazama API corriendo en http://localhost:${PORT}`);
  });
}

bootstrap().catch((e) => {
  console.error("Error al iniciar:", e);
  process.exit(1);
});
