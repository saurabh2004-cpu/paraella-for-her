import express from "express";
import {
  addFaqs,
  deleteFaq,
  getFaqs,
  getSingleFaq,
  updateFaq,
} from "../controllers/faqsController.js";
import { isAdmin } from "../middleware/auth.js";

const faqsRouter = express.Router();

faqsRouter.post("/add", isAdmin, addFaqs);
faqsRouter.get("/all/:serviceId", getFaqs);
faqsRouter.get("/all/:serviceId/:faqId", getSingleFaq);
faqsRouter.put("/:serviceId/:faqId", isAdmin, updateFaq);
faqsRouter.delete("/:serviceId/:faqId", isAdmin, deleteFaq);

export default faqsRouter;
