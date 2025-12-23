import express from "express";
import {
  createService,
  deleteService,
  getAllService,
  getService,
  updateService,
} from "../controllers/serviceController.js";

const serviceRouter = express.Router();

serviceRouter.post("/create", createService);
serviceRouter.get("/all", getAllService);
serviceRouter.get("/:serviceId", getService);
serviceRouter.put("/:serviceId", updateService);
serviceRouter.delete("/:serviceId", deleteService);

export default serviceRouter;
