import express from "express";
const router = express.Router();

import {
  handleGetAllIngredients,
  handleGetAllIngredientById,
  handleCreateIngredient,
  handleUpdateIngredientById,
  handleDeleteIngredientById,
  handleCreateNewCost,
} from "../controllers/CRUD_Controllers/CRUD_ingredient";
import {
  handleGetTotalIngredients,
  handleGetIngredientStockStatus,
} from "../controllers/Report_Controllers/statistic_ingredient_controller";
import {
  handleGetAllTypes,
  handleCreateType,
  handleDeleteType,
} from "../controllers/CRUD_Controllers/CRUD_type";

import { handlePaginationIngredient } from "../controllers/pagination";

router.get(
  "/ingredients",
  handleGetAllIngredients
);

router.get(
  "/ingredient/:id",
  handleGetAllIngredientById
);

router.post(
  "/ingredient",
  handleCreateIngredient
);

router.post(
  "/ingredient-cost",
  handleCreateNewCost
);

router.put(
  "/ingredient/:id",
  handleUpdateIngredientById
);

router.delete(
  "/ingredient/:id",
  handleDeleteIngredientById
);

router.get("/types", handleGetAllTypes);
router.post("/type", handleCreateType);
router.delete("/type/:id", handleDeleteType);

router.get(
  "/pagination-ingredient",
  handlePaginationIngredient
);

router.get(
  "/total-ingredients",
  handleGetTotalIngredients
);

router.get(
  "/total-ingredients-stock-status",
  handleGetIngredientStockStatus
);

export default router;
