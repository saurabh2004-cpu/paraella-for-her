import express from "express";
import {
  createForm,
  deleteForm,
  getAllForms,
  getFormById,
} from "../controllers/formController.js";
import { isAdmin } from "../middleware/auth.js";
import { formRateLimiter } from "../middleware/rateLimiter.js";

const formRouter = express.Router();

formRouter.post("/create", formRateLimiter, createForm);
formRouter.get("/all", getAllForms);
formRouter.get("/:formId", getFormById);
formRouter.delete("/:formId", isAdmin, deleteForm);

export default formRouter;
