import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { AppDataSource } from "./data-source.js";
import { register, login } from "./controller/authController.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
// Melayani file statis dari folder 'public'
app.use(express.static(path.join(__dirname, "../public")));

AppDataSource.initialize().then(() => {
  app.post("/api/register", register);
  app.post("/api/login", login);

  app.listen(process.env.PORT, () =>
    console.log("Server running on http://localhost:5000"),
  );
});
