import express from "express";
import { serviceUpload } from "../middleware/multer.js";
import { isAdmin } from "../middleware/auth.js";
import {
  createRecipe,
  deleteRecipe,
  getAllRecipes,
  getRecipeDetails,
  updateRecipe,
} from "../controllers/receipeController.js";

const receipeRouter = express.Router();

receipeRouter.post("/create", isAdmin, serviceUpload, createRecipe);
receipeRouter.get("/all", getAllRecipes);
receipeRouter.get("/:recipeId", getRecipeDetails);
receipeRouter.put("/update/:recipeId", isAdmin, serviceUpload, updateRecipe);
receipeRouter.delete("/:recipeId", isAdmin, deleteRecipe);

export default receipeRouter;
