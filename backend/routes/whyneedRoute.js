import express from "express";
import {
  addWhyNeeded,
  bulkUpdateWhyNeeded,
  deleteWhyNeeded,
  getAllServicesWithSubservices,
  getSingleWhyNeeded,
  getWhyNeeded,
  updateWhyNeeded,
  updateWhyNeedImage,
} from "../controllers/whyneedController.js";
import { isAdmin } from "../middleware/auth.js";
import { serviceUpload } from "../middleware/multer.js";

const whyneedRouter = express.Router();

whyneedRouter.post("/add", isAdmin, serviceUpload, addWhyNeeded);
whyneedRouter.get("/both", getAllServicesWithSubservices);
whyneedRouter.get("/all/:serviceId", getWhyNeeded);
whyneedRouter.get("/all/:serviceId/:whyneedId", getSingleWhyNeeded);
whyneedRouter.put(
  "/image/:serviceId",
  isAdmin,
  serviceUpload,
  updateWhyNeedImage
);
whyneedRouter.put(
  "/bulk/:serviceId",
  isAdmin,
  serviceUpload,
  bulkUpdateWhyNeeded
);
whyneedRouter.put("/:serviceId/:whyneedId", isAdmin, updateWhyNeeded);
whyneedRouter.delete("/:serviceId/:whyneedId", isAdmin, deleteWhyNeeded);

export default whyneedRouter;
