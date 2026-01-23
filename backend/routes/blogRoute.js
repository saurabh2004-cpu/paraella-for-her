import express from "express";
import { serviceUpload } from "../middleware/multer.js";
import { isAdmin } from "../middleware/auth.js";
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  getBlogDetails,
  getBlogDetails2,
  updateBlog,
} from "../controllers/blogsController.js";

const blogRouter = express.Router();

blogRouter.post("/create", isAdmin, serviceUpload, createBlog);
blogRouter.get("/all", getAllBlogs);
blogRouter.get("/slug/:slug", getBlogDetails2);
blogRouter.put("/update/:blogId", isAdmin, serviceUpload, updateBlog);
blogRouter.get("/:blogId", getBlogDetails);
blogRouter.delete("/:blogId", isAdmin, deleteBlog);

export default blogRouter;
