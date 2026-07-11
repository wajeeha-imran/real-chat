import express from "express";
import http from "http";
import cors from "cors";
import { AppDataSource } from "./config/data-source.js";
import initSocket from "./socket.js";
import authRoutes from "./routes/authRoutes.js"; // <-- Import your auth routes
import messageRoutes from "./routes/message.js";
import userRoutes from "./routes/user.js";

const app = express();

app.use(cors());
app.use(express.json());

// Register authentication routes
app.use(authRoutes);
// OR use app.use("/api/auth", authRoutes);
app.use(messageRoutes);
app.use(userRoutes);

const server = http.createServer(app);

initSocket(server);

AppDataSource.initialize()
  .then(() => {
    console.log("DB connected");

    server.listen(5000, () => {
      console.log("Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.error("Database Error:");
    console.error(err);
  });