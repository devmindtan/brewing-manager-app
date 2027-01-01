import { currentUserId } from "../../middlewares/verifyToken";
import { sendError } from "../../lib/http";
import { Request, Response } from "express";

import {
  createNewBeerProduct,
  deleteBeerProductById,
  getAllBeerProducts,
  getBeerProductById,
  updateBeerProductById,
} from "../../prisma/CRUD_Services/CRUD_beerProduct_service";

import { beerProductSchema } from "../../middlewares/schema";

const handleCreateNewBeerProduct = async (req: Request, res: Response) => {
  try {
    const parsed = beerProductSchema.parse(req.body);
    const result = await createNewBeerProduct(
      parsed.batchId,
      parsed.productId,
      Number(parsed.quantity),
      parsed.productionDate,
      parsed.expiryDate,
      parsed.status,
      currentUserId(req),
      parsed.notes
    );
    res.status(200).json(result);
  } catch (e) {
    sendError(res, e, "handleCreateNewBeerProduct");
  }
};

const handleGetAllBeerProducts = async (req: Request, res: Response) => {
  try {
    const result = await getAllBeerProducts();
    res.status(200).json(result);
  } catch (e) {
    console.error("Lỗi trong controller handleGetAllBeerProducts:", e);
    res.status(500).json({
      message: "Lỗi server khi lấy danh sách lô sản phẩm bia",
    });
  }
};

const handleGetBeerProductById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const result = await getBeerProductById(id);
    res.status(200).json(result);
  } catch (e) {
    console.error("Lỗi trong controller handleGetBeerProductById:", e);
    res.status(500).json({
      message: "Lỗi server khi lấy danh sách lô sản phẩm bia",
    });
  }
};

const handleUpdateBeerProductById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const result = await updateBeerProductById(id, req.body);
    res.status(200).json(result);
  } catch (e) {
    console.error("Lỗi trong controller handleUpdateBeerProductById:", e);
    res.status(500).json({
      message: "Lỗi server khi cập nhật lô sản phẩm bia",
    });
  }
};

const handleDeleteBeerProductById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const result = await deleteBeerProductById(id);
    res.status(200).json(result);
  } catch (e) {
    console.error("Lỗi trong controller handleDeleteBeerProductById:", e);
    res.status(500).json({
      message: "Lỗi server khi xóa lô sản phẩm bia",
    });
  }
};

export {
  handleCreateNewBeerProduct,
  handleGetAllBeerProducts,
  handleGetBeerProductById,
  handleUpdateBeerProductById,
  handleDeleteBeerProductById,
};
