import express from "express";
import {
  handleCreateNewBeerProduct,
  handleGetAllBeerProducts,
  handleGetBeerProductById,
  handleUpdateBeerProductById,
  handleDeleteBeerProductById,
} from "../controllers/CRUD_Controllers/CRUD_beer_product";
import { handleGetTotalBeerProducts } from "../controllers/Report_Controllers/statistic_beer_product_controller";
const router = express.Router();

router.post(
  "/beer-product",
  handleCreateNewBeerProduct
);

router.get(
  "/beer-products",
  handleGetAllBeerProducts
);

router.get(
  "/beer-product/:id",
  handleGetBeerProductById
);

router.put(
  "/beer-product/:id",
  handleUpdateBeerProductById
);

router.delete(
  "/beer-product/:id",
  handleDeleteBeerProductById
);

router.get(
  "/total-beer-products",
  handleGetTotalBeerProducts
);

export default router;
