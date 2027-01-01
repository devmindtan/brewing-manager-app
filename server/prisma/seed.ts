// Seed dữ liệu tối thiểu cho database local: một tài khoản SUPER_ADMIN.
// Chạy: npm run db:seed (idempotent: chạy lại không tạo trùng).
import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";

async function main() {
  const username = process.env.SEED_ADMIN_USERNAME || "admin";
  const password = process.env.SEED_ADMIN_PASSWORD || "admin123";

  const existing = await prisma.user.findUnique({ where: { username } });
  if (existing) {
    console.log(`Tài khoản "${username}" đã tồn tại, bỏ qua.`);
    return;
  }

  await prisma.user.create({
    data: {
      username,
      password: await bcrypt.hash(password, 10),
      fullname: "Quản trị viên",
      phone: "0000000000",
      role: "SUPER_ADMIN",
    },
  });
  console.log(`Đã tạo SUPER_ADMIN "${username}".`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
