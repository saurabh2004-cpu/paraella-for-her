import express from "express";
import { serviceUpload } from "../middleware/multer.js";
import { isAdmin } from "../middleware/auth.js";
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  updateBlog,
} from "../controllers/blogCOntroller.js";
// import { createBlog } from "../controllers/blogController.js";

const blogRouter = express.Router();

blogRouter.post("/create", isAdmin, serviceUpload, createBlog);
blogRouter.get("/all", getAllBlogs);
blogRouter.get("/:blogId", getBlogDetails);
blogRouter.put("/update/:blogId", isAdmin, serviceUpload, updateBlog);
blogRouter.delete("/:blogId", isAdmin, deleteBlog);

export default blogRouter;
