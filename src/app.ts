import express from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.js";
import cors from "cors";
import { webOrigins } from "./origins.js";
import deviceRouter from "./routes/devices.js"; 
import morgan from "morgan";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { requireSocketAuth } from "./middlewares/requireSocketAuth.js";
import registerDeviceSockets from "./socket-events/device.js";
const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: (origin, callback) => {
      callback(null, !origin || webOrigins.includes(origin));
    }
  }
})

io.use(requireSocketAuth);
io.on("connection", (socket)=>{
  console.log(`Socket connected: ${socket.id} for user ${socket.data.user.id}`);
  registerDeviceSockets(io, socket);
})

app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, !origin || webOrigins.includes(origin));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  }),
);

if (process.env.NODE_ENV === "production") {
  app.use(morgan("tiny"));
} else {
  app.use(morgan("dev"));
}

app.all("/api/auth/*splat", toNodeHandler(auth));
app.use(express.json());
app.use("/devices/", deviceRouter)

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

export default httpServer;
