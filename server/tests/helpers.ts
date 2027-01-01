import bcrypt from "bcryptjs";
import request from "supertest";
import { Role } from "@prisma/client";
import { app } from "../app";
import { prisma } from "../lib/prisma";

export const api = () => request(app);

// Xoá sạch dữ liệu giữa các test (giữ bảng migration), đánh số id lại từ 1.
export async function resetDb() {
  const tables = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables
    WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`;
  const list = tables.map((t) => `"public"."${t.tablename}"`).join(", ");
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE ${list} RESTART IDENTITY CASCADE`);
}

export async function createUser(
  username = "admin",
  password = "admin123",
  role: Role = "SUPER_ADMIN"
) {
  return prisma.user.create({
    data: {
      username,
      password: await bcrypt.hash(password, 10),
      phone: "0900000000",
      role,
    },
  });
}

// Tạo user rồi đăng nhập qua API, trả về token.
export async function loginAs(username = "admin", role: Role = "SUPER_ADMIN") {
  await createUser(username, "secret123", role);
  const res = await api()
    .post("/api/user-login")
    .send({ username, password: "secret123" });
  return res.body.token as string;
}
