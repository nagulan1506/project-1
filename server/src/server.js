import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRouter from "./routes/auth.js";

dotenv.config();

const app = express();

app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "password-reset-server" });
});

app.use("/api/auth", authRouter);

const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI;

async function boot() {
  if (!MONGO_URI) {
    console.error("Missing MONGO_URI env");
    process.exit(1);
  }
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

boot().catch((err) => {
  console.error(err);
  process.exit(1);
});
