import { Role } from "@prisma/client";
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../lib/config";

export interface AuthenticatedRequest extends Request {
  user: JwtUserPayload;
}

export interface JwtUserPayload {
  id: number;
  username: string;
  role: Role;
  phone: string;
}

// Yêu cầu header `Authorization: Bearer <token>` hợp lệ; gắn người dùng vào req.user.
// Tài khoản đầu tiên tạo bằng `npm run db:seed`, không còn lối tắt "DB trống thì cho qua".
export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Bạn cần đăng nhập" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtUserPayload;
    (req as AuthenticatedRequest).user = decoded;
    next();
  } catch {
    return res
      .status(401)
      .json({ message: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn" });
  }
};

// Lấy id người dùng đã đăng nhập (dùng sau verifyToken).
export const currentUserId = (req: Request): number =>
  (req as AuthenticatedRequest).user.id;
