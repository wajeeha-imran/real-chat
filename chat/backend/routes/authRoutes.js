import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source.js";
import User from "../entities/User.js";

const router = express.Router();
const userRepo = AppDataSource.getRepository(User);

// Register
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  const exists = await userRepo.findOneBy({ username });
  if (exists) return res.status(400).json({ error: "Username already exists" });

  const hashed = await bcrypt.hash(password, 10);
  const user = userRepo.create({ username, password: hashed });
  const saved = await userRepo.save(user);

  res.json({ id: saved.id, username: saved.username });
});

// Login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await userRepo.findOneBy({ username });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token, userId: user.id });
});

export default router;
