import express from "express";
const router = express.Router();

import {
  handleGetAllBatches,
  handleGetBatchById,
  handleCreateBatch,
  handleDeleteBacthById,
  handleUpdateBatchById,
  handleUpdateFeedbackBatchStep,
  handleGetBatchStepById,
  handleCancelBacthById,
  handleGetAllCompletedBatches,
} from "../controllers/CRUD_Controllers/CRUD_batch";

import {
  handleGetBatchSummaryByDateRange,
  handleGetTotalBatches,
  handleGetTotalBatchesByTime,
} from "../controllers/Report_Controllers/statistic_batch_controller";

import { handlePaginationBatch } from "../controllers/pagination";

router.get("/batches", handleGetAllBatches);
router.get(
  "/completed-batches",
  handleGetAllCompletedBatches
);

router.get("/batch/:id", handleGetBatchById);
router.post("/batch/", handleCreateBatch);
router.put(
  "/batch/:id",
  handleUpdateBatchById
);

router.put(
  "/batch-step/:id",
  handleUpdateFeedbackBatchStep
);

router.delete(
  "/batch/:id",
  handleDeleteBacthById
);

router.put(
  "/batch-cancel/:id",
  handleCancelBacthById
);

router.get(
  "/pagination-batch",
  handlePaginationBatch
);

router.get(
  "/total-batches",
  handleGetTotalBatches
);

router.get(
  "/total-batches-by-time",
  handleGetTotalBatchesByTime
);

router.get(
  "/batch-step/:id",
  handleGetBatchStepById
);

router.get(
  "/batch-summary-by-date-range",
  handleGetBatchSummaryByDateRange
);

export default router;
