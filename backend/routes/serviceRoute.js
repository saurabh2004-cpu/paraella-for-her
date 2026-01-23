import express from "express";
import {
  activateService,
  createService,
  deactivateService,
  deleteService,
  getAllService,
  getService,
  getServiceFullDetails,
  getServiceOrSubservice,
  getServicesWithSubservices,
  getSingleServiceWithSubservices,
  updateService,
} from "../controllers/serviceController.js";
import { serviceUpload } from "../middleware/multer.js";
import { isAdmin } from "../middleware/auth.js";

const serviceRouter = express.Router();

serviceRouter.post("/create", isAdmin, serviceUpload, createService);
serviceRouter.get("/all", getAllService);
serviceRouter.get("/allwithsubservice", getServicesWithSubservices);
serviceRouter.get("/fromboth/:serviceId", getServiceOrSubservice);
serviceRouter.get(
  "/singlewithsubservice/:serviceId",
  getSingleServiceWithSubservices,
);
serviceRouter.patch("/deactivate/:serviceId", isAdmin, deactivateService);
serviceRouter.patch("/activate/:serviceId", isAdmin, activateService);
serviceRouter.get("/slug/:slug", getServiceFullDetails);
serviceRouter.get("/:serviceId", getService);
serviceRouter.put("/:serviceId", isAdmin, serviceUpload, updateService);
serviceRouter.delete("/:serviceId", isAdmin, deleteService);

export default serviceRouter;
