import express from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.js";
import cors from "cors";
import { webOrigins } from "./origins.js";

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, !origin || webOrigins.includes(origin));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  }),
);

// Mount Better Auth before body parsers so it can read the raw request body.
app.all("/api/auth/*splat", toNodeHandler(auth));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

export default app;
