import express from "express";
const router = express.Router();

import {
  handleGetAllRecipes,
  handleCreateRecipe,
  handleGetRecipeById,
  handleUpdateRecipeById,
  handleDeleteRecipeById,
} from "../controllers/CRUD_Controllers/CRUD_recipe";
import { handlePaginationRecipe } from "../controllers/pagination";
import {
  handleGetTotalRecipes,
  handleGetTop5RecipesMostUsed,
  handleGetTop5RecipesRecentlyUpdated,
} from "../controllers/Report_Controllers/statistic_recipe_controller";
router.get("/recipes", handleGetAllRecipes);
router.get("/recipe/:id", handleGetRecipeById);
router.post("/recipe", handleCreateRecipe);
router.put(
  "/recipe/:id",
  handleUpdateRecipeById
);
router.delete(
  "/recipe/:id",
  handleDeleteRecipeById
);

router.get(
  "/pagination-recipe",
  handlePaginationRecipe
);

router.get(
  "/total-recipes",
  handleGetTotalRecipes
);
router.get(
  "/top-5-recipes-most-used",
  handleGetTop5RecipesMostUsed
);
router.get(
  "/top-5-recipes-recently-updated",
  handleGetTop5RecipesRecentlyUpdated
);

export default router;
