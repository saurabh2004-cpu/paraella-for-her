import express from "express";
import {
  activateSubservice,
  createSubservice,
  deactivateSubservice,
  deleteSubservice,
  getAllSubservice,
  getSubservice,
  getSubserviceFullDetails,
  getSubservicesByService,
  updateSubservice,
} from "../controllers/subserviceController.js";
import { serviceUpload } from "../middleware/multer.js";
import { isAdmin } from "../middleware/auth.js";

const subserviceRouter = express.Router();

subserviceRouter.post("/create", isAdmin, serviceUpload, createSubservice);
subserviceRouter.get("/all", getAllSubservice);
subserviceRouter.get("/all/:mainserviceId", getSubservicesByService);
subserviceRouter.patch(
  "/deactivate/:subserviceId",
  isAdmin,
  deactivateSubservice
);
subserviceRouter.patch("/activate/:subserviceId", isAdmin, activateSubservice);
subserviceRouter.get("/slug/:slug", getSubserviceFullDetails);
subserviceRouter.get("/:subserviceId", getSubservice);
subserviceRouter.put(
  "/:subserviceId",
  isAdmin,
  serviceUpload,
  updateSubservice
);
subserviceRouter.delete("/:subserviceId", isAdmin, deleteSubservice);

export default subserviceRouter;
