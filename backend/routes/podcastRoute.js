import express from "express";
import {
  activatePodcast,
  addPodcast,
  deactivatePodcast,
  deletePodcast,
  getAllPodcast,
  getPodcast,
  updatePodcast,
} from "../controllers/podcastController.js";
import { isAdmin } from "../middleware/auth.js";

const podcastRouter = express.Router();

podcastRouter.post("/add", isAdmin, addPodcast);
podcastRouter.get("/all", getAllPodcast);
podcastRouter.patch("/deactive/:podcastId", isAdmin, deactivatePodcast);
podcastRouter.patch("/active/:podcastId", isAdmin, activatePodcast);
podcastRouter.get("/:podcastId", getPodcast);
podcastRouter.put("/:podcastId", isAdmin, updatePodcast);
podcastRouter.delete("/:podcastId", isAdmin, deletePodcast);

export default podcastRouter;
