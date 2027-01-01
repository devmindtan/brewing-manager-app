import express from "express";
const router = express.Router();

import {
  searchIngredient,
  searchBatch,
  searchRecipe,
} from "../controllers/search_IF-IDF";
router.post(
  "/search-ingredient",
  searchIngredient
);
router.post("/search-batch", searchBatch);

router.post("/search-recipe", searchRecipe);

export default router;
