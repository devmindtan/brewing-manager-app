import express from "express";
import {
  handleCreateNewProduct,
  handleGetAllProducts,
  handleGetProductById,
  handleDeleteProductById,
  handleUpdateProductById,
} from "../controllers/CRUD_Controllers/CRUD_product";
const router = express.Router();

router.post(
  "/product",
  handleCreateNewProduct
);

router.get("/products", handleGetAllProducts);

router.get(
  "/product/:id",
  handleGetProductById
);

router.put(
  "/product/:id",
  handleUpdateProductById
);
router.delete(
  "/product/:id",
  handleDeleteProductById
);

export default router;
