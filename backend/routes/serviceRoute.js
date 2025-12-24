import express from "express";
import {
  activateService,
  createService,
  deactivateService,
  deleteService,
  getAllService,
  getService,
  updateService,
} from "../controllers/serviceController.js";
import { serviceUpload } from "../middleware/multer.js";
import { isAdmin } from "../middleware/auth.js";

const serviceRouter = express.Router();

serviceRouter.post("/create", isAdmin, serviceUpload, createService);
serviceRouter.get("/all", getAllService);
serviceRouter.patch("/deactivate/:serviceId", isAdmin, deactivateService);
serviceRouter.patch("/activate/:serviceId", isAdmin, activateService);
serviceRouter.get("/:serviceId", getService);
serviceRouter.put("/:serviceId", isAdmin, serviceUpload, updateService);
serviceRouter.delete("/:serviceId", isAdmin, deleteService);

export default serviceRouter;
