import { PrismaClient } from "@prisma/client";

// Một PrismaClient dùng chung cho toàn bộ server. Mỗi `new PrismaClient()` mở
// một pool kết nối riêng, nên không tạo thêm instance ở nơi khác.
export const prisma = new PrismaClient();
