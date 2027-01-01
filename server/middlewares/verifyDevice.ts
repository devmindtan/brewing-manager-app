import { Request, Response, NextFunction } from "express";
import { timingSafeEqual } from "crypto";
import { DEVICE_API_KEY } from "../lib/config";

// Xác thực thiết bị (ESP32) bằng header `x-device-key` = DEVICE_API_KEY.
export const verifyDevice = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!DEVICE_API_KEY) {
    return res
      .status(503)
      .json({ message: "Server chưa cấu hình DEVICE_API_KEY cho thiết bị" });
  }
  const given = Buffer.from(String(req.headers["x-device-key"] || ""));
  const expected = Buffer.from(DEVICE_API_KEY);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return res.status(401).json({ message: "Khoá thiết bị không hợp lệ" });
  }
  next();
};
