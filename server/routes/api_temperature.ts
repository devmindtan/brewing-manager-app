import express from "express";
import { verifyDevice } from "../middlewares/verifyDevice";
import {
  getTempFromESP32,
  getLastestTempFromESP32,
  handlePostTempFromESP32,
  handleGetAllTemps,
} from "../controllers/temperature";

const router = express.Router();

// Thiết bị ESP32 ghi dữ liệu: cần header `x-device-key` (không cần đăng nhập).
router.get("/temp-water-test", verifyDevice, getTempFromESP32);
router.post("/temp-water-test", verifyDevice, handlePostTempFromESP32);

// Giao diện đọc dữ liệu: cần đăng nhập (kiểm tra ở app.ts).
router.get("/latest-temp", getLastestTempFromESP32);
router.get("/temps", handleGetAllTemps);

export default router;
