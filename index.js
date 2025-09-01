import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import todosRouter from "./routes/todos.js";

dotenv.config();

const app = express();
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

// Healthcheck
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Todos-Route
app.use("/api/todos", todosRouter);

// Fehlerhandler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Serverfehler" });
});

const PORT = process.env.PORT || 4000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API läuft auf Port ${PORT}`)))
  .catch((e) => {
    console.error("DB-Verbindung fehlgeschlagen", e);
    process.exit(1);
  });
