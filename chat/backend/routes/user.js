import express from "express";
import { AppDataSource } from "../config/data-source.js";
import User from "../entities/User.js";

const router = express.Router();

const userRepo = AppDataSource.getRepository(User);

// Get all users
router.get("/users", async (req, res) => {
  try {
    const users = await userRepo.find({
      select: {
        id: true,
        username: true,
        online: true,
      },
      order: {
        id: "ASC",
      },
    });

    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to fetch users",
    });
  }
});

export default router;