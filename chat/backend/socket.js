import { Server } from "socket.io";
import { AppDataSource } from "./config/data-source.js";
import Message from "./entities/Message.js";
import User from "./entities/User.js";

// Store: socket.id -> userId
const onlineUsers = new Map();

export default function initSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // =========================
    // USER JOIN
    // =========================
    socket.on("join", async (userId) => {
      onlineUsers.set(socket.id, userId);

      const repo = AppDataSource.getRepository(User);
      const user = await repo.findOneBy({ id: userId });

      if (user) {
        user.online = true;
        await repo.save(user);

        io.emit("status", {
          userId,
          online: true,
        });
      }
    });

    // =========================
    // GROUP CHAT
    // =========================
    socket.on("groupMessage", async ({ senderId, group, content }) => {
      const repo = AppDataSource.getRepository(Message);

      const msg = repo.create({
        senderId,
        group,
        content,
      });

      await repo.save(msg);

      io.emit("groupMessage", msg);
    });

    // =========================
    // PRIVATE CHAT
    // =========================
    socket.on(
      "privateMessage",
      async ({ senderId, receiverId, content }) => {
        const repo = AppDataSource.getRepository(Message);

        const msg = repo.create({
          senderId,
          receiverId,
          content,
        });

        await repo.save(msg);

        // Send back to sender
        socket.emit("privateMessage", msg);

        // Find receiver socket
        let receiverSocketId = null;

        for (const [socketId, userId] of onlineUsers.entries()) {
          if (userId === receiverId) {
            receiverSocketId = socketId;
            break;
          }
        }

        // Send to receiver
        if (receiverSocketId) {
          io.to(receiverSocketId).emit("privateMessage", msg);
        }
      }
    );

    // =========================
    // LOGOUT
    // =========================
    socket.on("logout", async (userId) => {
      const repo = AppDataSource.getRepository(User);

      const user = await repo.findOneBy({ id: userId });

      if (user) {
        user.online = false;
        await repo.save(user);

        io.emit("status", {
          userId,
          online: false,
        });
      }

      onlineUsers.delete(socket.id);

      socket.disconnect(true);
    });

    // =========================
    // DISCONNECT
    // =========================
    socket.on("disconnect", async () => {
      console.log("User disconnected:", socket.id);

      const userId = onlineUsers.get(socket.id);

      if (!userId) return;

      const repo = AppDataSource.getRepository(User);

      const user = await repo.findOneBy({ id: userId });

      if (user) {
        user.online = false;
        await repo.save(user);

        io.emit("status", {
          userId,
          online: false,
        });
      }

      onlineUsers.delete(socket.id);
    });
  });
}