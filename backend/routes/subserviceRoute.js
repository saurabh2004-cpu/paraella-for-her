import express from "express";
import {
  createSubservice,
  getAllSubService,
  getSubService,
  getSubservicesByService,
} from "../controllers/subserviceController.js";
import { serviceUpload } from "../middleware/multer.js";
import { isAdmin } from "../middleware/auth.js";

const subserviceRouter = express.Router();

subserviceRouter.post("/create", isAdmin, serviceUpload, createSubservice);
subserviceRouter.get("/all", getAllSubService);
subserviceRouter.get("/all/:mainserviceId", getSubservicesByService);
// serviceRouter.patch("/deactivate/:serviceId", isAdmin, deactivateService);
// serviceRouter.patch("/activate/:serviceId", isAdmin, activateService);
subserviceRouter.get("/:subserviceId", getSubService);
// serviceRouter.put("/:serviceId", isAdmin, serviceUpload, updateService);
// serviceRouter.delete("/:serviceId", isAdmin, deleteService);

export default subserviceRouter;
