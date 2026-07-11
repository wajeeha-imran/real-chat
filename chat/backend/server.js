import express from "express";
import http from "http";
import cors from "cors";

import { AppDataSource } from "./config/data-source.js";
import initSocket from "./socket.js";

import authRoutes from "./routes/authRoutes.js";
import messageRoutes from "./routes/message.js";
import userRoutes from "./routes/user.js";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use(authRoutes);
// If your routes use /api, then use:
// app.use("/api", authRoutes);

app.use(messageRoutes);
app.use(userRoutes);

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);


const PORT = process.env.PORT || 5000;


AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database Connected");

    server.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database Connection Failed");
    console.error(err);
  });
