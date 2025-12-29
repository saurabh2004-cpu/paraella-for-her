import express from "express";
import {
  createTestimonial,
  deleteTestimonial,
  getAllTestimonial,
  getTestimonial,
  updateTestimonial,
} from "../controllers/testimonialController.js";
import { isAdmin } from "../middleware/auth.js";
import { serviceUpload } from "../middleware/multer.js";

const testimonialRouter = express.Router();

testimonialRouter.post("/create", isAdmin, serviceUpload, createTestimonial);
testimonialRouter.get("/all", getAllTestimonial);
testimonialRouter.get("/:testimonialId", getTestimonial);
testimonialRouter.put("/:testimonialId", isAdmin,serviceUpload, updateTestimonial);
testimonialRouter.delete("/:testimonialId", isAdmin, deleteTestimonial);

export default testimonialRouter;
