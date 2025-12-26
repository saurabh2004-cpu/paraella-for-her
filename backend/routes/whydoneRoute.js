import express from "express";
import {
  addWhyDone,
  deleteWhyDone,
  getSingleWhyDone,
  getWhyDone,
  updateWhyDone,
} from "../controllers/whydoneController.js";
import { isAdmin } from "../middleware/auth.js";

const whydoneRouter = express.Router();

whydoneRouter.post("/add", isAdmin, addWhyDone);
whydoneRouter.get("/all/:serviceId", getWhyDone);
whydoneRouter.get("/:serviceId/:whydoneId", getSingleWhyDone);
whydoneRouter.put("/:serviceId/:whydoneId", isAdmin, updateWhyDone);
whydoneRouter.delete("/:serviceId/:whydoneId", isAdmin, deleteWhyDone);

export default whydoneRouter;
