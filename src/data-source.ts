import "reflect-metadata"; // WAJIB DI BARIS PERTAMA
import { DataSource } from "typeorm";
import { User } from "./entities/User.js";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv";

dotenv.config();

// Mendefinisikan __dirname secara manual untuk ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD as string,
  database: process.env.DB_NAME || "test_db",
  synchronize: false,
  logging: true,
  // Menggunakan join untuk path yang aman
  entities: [join(__dirname, "entities/*.ts")],
  migrations: [join(__dirname, "migrations/*.ts")],
});
