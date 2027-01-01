import { Request, Response } from "express";
import { sendError } from "../lib/http";
import {
  batchExists,
  getLatestTemperature,
  getTemperaturesByBatch,
  recordTemperature,
} from "../services/temperatureService";

// Dải đo của cảm biến nhiệt độ nước (DS18B20: -55..125 °C).
const MIN_TEMP = -55;
const MAX_TEMP = 125;

const parseTemperature = (value: unknown): number | null => {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= MIN_TEMP && n <= MAX_TEMP ? n : null;
};

// undefined = không gửi; null = gửi nhưng sai.
const parseBatchId = (value: unknown): number | null | undefined => {
  if (value === undefined || value === null || value === "") return undefined;
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
};

// Lưu số đo từ ESP32. Trả lỗi (hoặc null) nếu dữ liệu không hợp lệ.
async function save(res: Response, rawTemp: unknown, rawBatchId: unknown) {
  const temperature = parseTemperature(rawTemp);
  if (temperature === null) {
    res.status(400).json({
      success: false,
      temperature: null,
      message: `Nhiệt độ không hợp lệ (cần là số từ ${MIN_TEMP} đến ${MAX_TEMP})`,
    });
    return null;
  }
  const batchId = parseBatchId(rawBatchId);
  if (batchId === null) {
    res.status(400).json({ success: false, message: "batchId không hợp lệ" });
    return null;
  }
  if (batchId !== undefined && !(await batchExists(batchId))) {
    res.status(404).json({ success: false, message: "Không tìm thấy mẻ" });
    return null;
  }
  return recordTemperature(temperature, batchId ?? null);
}

// GET /temp-water-test?temp=25.5[&batchId=3] (firmware ESP32 hiện tại)
const getTempFromESP32 = async (req: Request, res: Response) => {
  try {
    const log = await save(res, req.query.temp, req.query.batchId);
    if (!log) return;
    res.json({ success: true, temperature: String(log.temperature), message: "Thành công" });
  } catch (e) {
    sendError(res, e, "getTempFromESP32");
  }
};

// POST /temp-water-test { temperature, batchId? }
const handlePostTempFromESP32 = async (req: Request, res: Response) => {
  try {
    const log = await save(res, req.body?.temperature, req.body?.batchId);
    if (!log) return;
    res.json({ success: true, data: log });
  } catch (e) {
    sendError(res, e, "handlePostTempFromESP32");
  }
};

// GET /latest-temp[?batchId=3]: đọc từ database nên không mất khi server khởi động lại.
const getLastestTempFromESP32 = async (req: Request, res: Response) => {
  try {
    const batchId = parseBatchId(req.query.batchId);
    if (batchId === null) {
      return res.status(400).json({ message: "batchId không hợp lệ" });
    }
    const log = await getLatestTemperature(batchId);
    if (!log) {
      return res.status(404).json({ message: "Chưa có dữ liệu nhiệt độ" });
    }
    res.json({
      temperature: String(log.temperature),
      timestamp: log.timestamp,
      batchId: log.batchId,
    });
  } catch (e) {
    sendError(res, e, "getLastestTempFromESP32");
  }
};

// GET /temps?batchId=3: lịch sử nhiệt độ của một mẻ (tối đa 500 điểm mới nhất).
const handleGetAllTemps = async (req: Request, res: Response) => {
  try {
    const batchId = parseBatchId(req.query.batchId);
    if (!batchId) {
      return res.status(400).json({ message: "batchId không hợp lệ" });
    }
    const logs = await getTemperaturesByBatch(batchId);
    // Giữ dạng { data: { data } } mà giao diện đang đọc.
    res.json({ success: true, data: { message: "Thành công", data: logs } });
  } catch (e) {
    sendError(res, e, "handleGetAllTemps");
  }
};

export {
  getTempFromESP32,
  getLastestTempFromESP32,
  handlePostTempFromESP32,
  handleGetAllTemps,
};
