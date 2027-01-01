import { formatVNDateTime } from "../../lib/format";
import { currentUserId } from "../../middlewares/verifyToken";
import { sendError } from "../../lib/http";
import { Request, Response } from "express";
import { compareAndLogChanges } from "../../services/logActivityService";
import {
  getAllBatches,
  getBatchById,
  createBatch,
  deleteBacthById,
  updateBatchById,
  updateFeedbackBatchStep,
  getBatchStepById,
  cancelBatchById,
  getAllCompletedBatches,
} from "../../services/crud/CRUD_batch_service";
import { batchSchema } from "../../middlewares/schema";
import { logActivity } from "../../services/logActivity";
const handleGetAllBatches = async (req: Request, res: Response) => {
  try {
    const handle = await getAllBatches();
    res.status(200).json(handle);
  } catch (e) {
    console.error("Lỗi trong controller handleGetAllBatchs:", e);
    res.status(500).json({
      message: "Lỗi server khi tìm mẻ",
    });
  }
};

const handleGetAllCompletedBatches = async (req: Request, res: Response) => {
  try {
    const handle = await getAllCompletedBatches();
    res.status(200).json(handle);
  } catch (e) {
    console.error("Lỗi trong controller handleGetAllCompletedBatches:", e);
    res.status(500).json({
      message: "Lỗi server khi tìm mẻ đã hoàn thành",
    });
  }
};

const handleGetBatchById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const handle = await getBatchById(id);
    res.status(200).json(handle);
  } catch (e) {
    console.error("Lỗi trong controller handleGetBatchById:", e);
    res.status(500).json({
      message: "Lỗi server khi tìm mẻ",
    });
  }
};

const handleGetBatchStepById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const handle = await getBatchStepById(id);
    res.status(200).json(handle);
  } catch (e) {
    console.error("Lỗi trong controller handleGetBatchStepById:", e);
    res.status(500).json({
      message: "Lỗi server khi tìm các bước nấu",
    });
  }
};

const handleCreateBatch = async (req: Request, res: Response) => {
  try {
    const parsed = batchSchema.parse(req.body);

    const result = await createBatch(
      parsed.beerName,
      Number(parsed.volume),
      parsed.notes || "",
      Number(parsed.recipeId),
      currentUserId(req)
    );
    const data = result.data;
    res.status(201).json(result);
    if (data.length === 0) {
      return "Mẻ đang chưa được tạo";
    }
    const logCreatedAt = formatVNDateTime(data.createdAt);
    await logActivity(
      "create",
      "Batch",
      data.id,
      `Thêm mẻ "${data.beerName}": ${data.volume}L với trạng thái ${data.status} bởi ${data.createdBy.username} vào ngày ${logCreatedAt}`
      // userId // nếu có
    );
  } catch (e) {
    sendError(res, e, "handleCreateBatch");
  }
};

const handleUpdateBatchById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const { beerName, notes } = req.body;

    const oldResult = await getBatchById(Number(id));

    const result = await updateBatchById(id, {
      beerName: beerName,
      notes: notes,
    });

    const oldData = oldResult.data;
    const newData = result.data;

    res.status(200).json(result);
    await compareAndLogChanges(
      oldData,
      newData,
      ["beerName", "volume", "notes", "recipeId"],
      "Batch",
      newData.id,
      oldData.beerName
      // userId // nếu có
    );
  } catch (e) {
    console.error("Lỗi trong controller handleUpdateBatchById:", e);
    res.status(500).json({
      message: "Lỗi server khi cập nhật mẻ",
    });
  }
};

const handleDeleteBacthById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const logDeleteDate = formatVNDateTime();
    const deleted = await deleteBacthById(id);
    res.status(200).json(deleted);
    const data = deleted.data;
    await logActivity(
      "delete",
      "Batch",
      data.id,
      `Xóa mẻ ${data.code}: "${data.beerName}": ${data.volume}L vào ngày ${logDeleteDate}`
      // userId // nếu có
    );
  } catch (e) {
    console.error("Lỗi trong controller handleDeleteBacthById:", e);
    res.status(500).json({
      message: "Lỗi server khi xóa mẻ",
    });
  }
};

const handleCancelBacthById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const logCancelledDate = formatVNDateTime();
    const cancelled = await cancelBatchById(id);
    res.status(200).json(cancelled);
    const data = cancelled.data;
    await logActivity(
      "cancel",
      "Batch",
      data.id,
      `Hủy mẻ ${data.code}: "${data.beerName}": ${data.volume}L vào ngày ${logCancelledDate}`
      // userId // nếu có
    );
  } catch (e) {
    console.error("Lỗi trong controller handleCancelBacthById:", e);
    res.status(500).json({
      message: "Lỗi server khi hủy mẻ",
    });
  }
};

const handleUpdateFeedbackBatchStep = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const updateData = req.body;
    const updated = await updateFeedbackBatchStep(id, updateData);
    res.status(200).json(updated);
  } catch (e) {
    console.error("Lỗi trong controller handleUpdateFeedbackBatchSteps:", e);
    res.status(500).json({
      message: "Lỗi server khi cập nhật feedback",
    });
  }
};
export {
  handleGetAllBatches,
  handleGetBatchById,
  handleCreateBatch,
  handleDeleteBacthById,
  handleUpdateBatchById,
  handleUpdateFeedbackBatchStep,
  handleGetBatchStepById,
  handleCancelBacthById,
  handleGetAllCompletedBatches,
};
