import { Request, Response, NextFunction } from "express";
import { AuthenticatedRequest } from "./verifyToken";

// Dùng sau verifyToken: chỉ SUPER_ADMIN được đi tiếp.
export const verifySuperAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const user = (req as AuthenticatedRequest).user;
  if (!user || user.role !== "SUPER_ADMIN") {
    return res
      .status(403)
      .json({ message: "Bạn không có quyền dùng chức năng này" });
  }
  next();
};
