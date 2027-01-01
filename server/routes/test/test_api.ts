import express from "express";
const router = express.Router();

import {
  getTempFromESP32,
  getLastestTempFromESP32,
  handlePostTempFromESP32,
  handleGetAllTemps,
} from "../../controllers/test";

router.get(
  "/temp-water-test",
  getTempFromESP32
);

router.get(
  "/latest-temp",
  getLastestTempFromESP32
);

router.post(
  "/temp-water-test",
  handlePostTempFromESP32
);
router.get("/temps", handleGetAllTemps);

export default router;
