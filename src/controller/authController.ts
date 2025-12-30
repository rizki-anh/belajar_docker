import type { Request, Response } from "express";
import { AppDataSource } from "../data-source.js";
import { User } from "../entities/User.js";
import { registerSchema, loginSchema } from "../schemas/authSchema.js";
import bcrypt from "bcrypt";

const userRepository = AppDataSource.getRepository(User);

export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    const existingUser = await userRepository.findOneBy({
      email: validatedData.email,
    });
    if (existingUser)
      return res.status(400).json({ message: "Email sudah terdaftar" });

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);
    const user = userRepository.create({
      namaLengkap: validatedData.namaLengkap,
      email: validatedData.email,
      password: hashedPassword,
    });

    await userRepository.save(user);
    res.status(201).json({ message: "Registrasi berhasil" });
  } catch (error: any) {
    res.status(400).json({ error: error.errors || error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const user = await userRepository.findOneBy({ email: validatedData.email });

    if (
      !user ||
      !(await bcrypt.compare(validatedData.password, user.password))
    ) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    res.json({
      message: "Login berhasil",
      user: { id: user.id, email: user.email },
    });
  } catch (error: any) {
    res.status(400).json({ error: error.errors || error.message });
  }
};
