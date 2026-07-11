import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";

import User from "../entities/User.js";
import Message from "../entities/Message.js";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,

  synchronize: true,
  logging: false,

  ssl: {
    rejectUnauthorized: false,
  },

  entities: [
    User,
    Message,
  ],
});