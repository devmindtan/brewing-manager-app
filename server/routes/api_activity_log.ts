import express from "express";
const router = express.Router();

import {
  handleGetAllActivityLogs,
  handleGetActivityLogById,
} from "../controllers/CRUD_Controllers/CRUD_activity_log";
import { handlePaginationActivityLog } from "../controllers/pagination";
router.get(
  "/activity-logs",
  handleGetAllActivityLogs
);

router.get(
  "/activity-log/:id",
  handleGetActivityLogById
);

router.get(
  "/pagination-activity-log",
  handlePaginationActivityLog
);

export default router;
