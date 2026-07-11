import express from "express";
import { AppDataSource } from "../config/data-source.js";
import Message from "../entities/Message.js";

const router = express.Router();

const messageRepo = AppDataSource.getRepository(Message);

// Get all messages (group + private)
router.get("/messages", async (req, res) => {
  try {
    const messages = await messageRepo.find({
      order: {
        createdAt: "ASC",
      },
    });

    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to fetch messages",
    });
  }
});

export default router;