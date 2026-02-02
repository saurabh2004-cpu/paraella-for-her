import mongoose from "mongoose";
import blogModel, { BLOG_CATEGORIES } from "../models/blogModel.js";
import { uploadImage, deleteImage } from "../utils/uploadImage.js";
import { safeJSON } from "../utils/safeJson.js";
import { generateBlogSlug } from "../utils/generateSlug.js";

// CREATE BLOG
// export const createBlog = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { name, content, category, author, isMain } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];

//     if (
//       !name ||
//       !content ||
//       !author ||
//       !image ||
//       !bgImage ||
//       !category ||
//       isMain === undefined
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields and images must be provided!",
//       });
//     }

//     if (!BLOG_CATEGORIES.includes(category)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid blog category",
//       });
//     }

//     const exists = await blogModel.findOne({ name });
//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: `${name} blog already exists!`,
//       });
//     }

//     //  AUTO-GENERATE SLUG
//     const slug = await generateBlogSlug(name);

//     const parsedContent = safeJSON(content);

//     if (
//       !Array.isArray(parsedContent) ||
//       parsedContent.length === 0 ||
//       parsedContent.length > 4
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Content must have 1–4 paragraphs",
//       });
//     }

//     const formattedContent = parsedContent.map((p) => ({
//       paragraph: p.trim(),
//     }));

//     const imageData = await uploadImage(image, "blog");
//     uploadedCloudinaryIds.push(imageData.publicId);

//     const bgImageData = await uploadImage(bgImage, "blog");
//     uploadedCloudinaryIds.push(bgImageData.publicId);

//     const blog = await blogModel.create({
//       name: name.trim(),
//       slug,
//       content: formattedContent,
//       category,
//       isMain,
//       author,
//       image: imageData,
//       bgImage: bgImageData,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Blog created successfully",
//       blog,
//     });
//   } catch (error) {
//     console.error("Create blog error:", error.message);

//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const createBlog = async (req, res) => {
  const uploadedKeys = [];

  try {
    const { name, content, category, author, isMain } = req.body;

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];

    if (
      !name ||
      !content ||
      !author ||
      !image ||
      !bgImage ||
      !category ||
      isMain === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields and images must be provided!",
      });
    }

    if (!BLOG_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog category",
      });
    }

    const exists = await blogModel.findOne({ name });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: `${name} blog already exists!`,
      });
    }

    const slug = await generateBlogSlug(name);

    const parsedContent = safeJSON(content);
    if (
      !Array.isArray(parsedContent) ||
      parsedContent.length === 0 ||
      parsedContent.length > 4
    ) {
      return res.status(400).json({
        success: false,
        message: "Content must have 1–4 paragraphs",
      });
    }

    const formattedContent = parsedContent.map((p) => ({
      paragraph: p.trim(),
    }));

    /* ---------- IMAGES ---------- */
    const imageData = await uploadImage(image, "admin", "blogs");
    uploadedKeys.push(imageData.publicId);

    const bgImageData = await uploadImage(bgImage, "admin", "blogs");
    uploadedKeys.push(bgImageData.publicId);

    const blog = await blogModel.create({
      name: name.trim(),
      slug,
      content: formattedContent,
      category,
      isMain,
      author,
      image: imageData,
      bgImage: bgImageData,
    });

    return res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    console.error("Create blog error:", error.message);

    // ROLLBACK S3
    for (const key of uploadedKeys) {
      await deleteImage(key);
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL BLOGS
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await blogModel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET BLOG BY ID
export const getBlogDetails = async (req, res) => {
  try {
    const { blogId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
    }

    const blog = await blogModel.findById(blogId).lean();

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    return res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET BLOG BY SLUG
export const getBlogDetails2 = async (req, res) => {
  try {
    const { slug } = req.params;

    const blog = await blogModel.findOne({ slug }).lean();

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    return res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE BLOG
// export const updateBlog = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { blogId } = req.params;
//     const { name, content, category, isMain, author, isActive } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(blogId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid blog ID",
//       });
//     }

//     const blog = await blogModel.findById(blogId);
//     if (!blog) {
//       return res.status(404).json({
//         success: false,
//         message: "Blog not found",
//       });
//     }

//     if (category && !BLOG_CATEGORIES.includes(category)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid blog category",
//       });
//     }

//     if (name && name.trim() !== blog.name) {
//       const nameExists = await blogModel.findOne({
//         name: name.trim(),
//         _id: { $ne: blog._id },
//       });

//       if (nameExists) {
//         return res.status(409).json({
//           success: false,
//           message: "Blog with this name already exists",
//         });
//       }
//       blog.name = name;

//       // AUTO-REGENERATE SLUG (SAFE)
//       blog.slug = await generateBlogSlug(name, blog._id);
//     }

//     if (content) {
//       const parsedContent = safeJSON(content);

//       if (
//         !Array.isArray(parsedContent) ||
//         parsedContent.length === 0 ||
//         parsedContent.length > 4
//       ) {
//         return res.status(400).json({
//           success: false,
//           message: "Content must have 1–4 paragraphs",
//         });
//       }

//       blog.content = parsedContent.map((p) => ({
//         paragraph: p.trim(),
//       }));
//     }

//     if (req.files?.image?.[0]) {
//       const imageData = await uploadImage(req.files.image[0], "blog");
//       uploadedCloudinaryIds.push(imageData.publicId);

//       if (blog.image?.publicId) {
//         await cloudinary.uploader.destroy(blog.image.publicId);
//       }

//       blog.image = imageData;
//     }

//     if (req.files?.bgImage?.[0]) {
//       const bgImageData = await uploadImage(req.files.bgImage[0], "blog");
//       uploadedCloudinaryIds.push(bgImageData.publicId);

//       if (blog.bgImage?.publicId) {
//         await cloudinary.uploader.destroy(blog.bgImage.publicId);
//       }

//       blog.bgImage = bgImageData;
//     }

//     if (name) blog.name = name.trim();
//     if (category) blog.category = category;
//     if (author) blog.author = author;
//     if (isMain !== undefined) blog.isMain = isMain;
//     if (isActive !== undefined) blog.isActive = isActive;

//     await blog.save();

//     return res.status(200).json({
//       success: true,
//       message: "Blog updated successfully",
//       blog,
//     });
//   } catch (error) {
//     console.error("Update blog error:", error.message);

//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const updateBlog = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { name, content, category, isMain, author, isActive } = req.body;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
    }

    const blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    if (category && !BLOG_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog category",
      });
    }

    /* ---------- NAME ---------- */
    if (name && name.trim() !== blog.name) {
      const exists = await blogModel.findOne({
        name: name.trim(),
        _id: { $ne: blog._id },
      });

      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Blog with this name already exists",
        });
      }

      blog.name = name.trim();
      blog.slug = await generateBlogSlug(name, blog._id);
    }

    /* ---------- CONTENT ---------- */
    if (content) {
      const parsed = safeJSON(content);
      if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length > 4) {
        return res.status(400).json({
          success: false,
          message: "Content must have 1–4 paragraphs",
        });
      }

      blog.content = parsed.map((p) => ({
        paragraph: p.trim(),
      }));
    }

    /* ---------- IMAGES ---------- */
    if (req.files?.image?.[0]) {
      if (blog.image?.publicId) {
        await deleteImage(blog.image.publicId);
      }

      blog.image = await uploadImage(req.files.image[0], "admin", "blogs");
    }

    if (req.files?.bgImage?.[0]) {
      if (blog.bgImage?.publicId) {
        await deleteImage(blog.bgImage.publicId);
      }

      blog.bgImage = await uploadImage(req.files.bgImage[0], "admin", "blogs");
    }

    /* ---------- OTHER FIELDS ---------- */
    if (category) blog.category = category;
    if (author) blog.author = author;
    if (isMain !== undefined) blog.isMain = isMain;
    if (isActive !== undefined) blog.isActive = isActive;

    await blog.save();

    return res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog,
    });
  } catch (error) {
    console.error("Update blog error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE BLOG
// export const deleteBlog = async (req, res) => {
//   try {
//     const { blogId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(blogId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid blog ID",
//       });
//     }

//     const blog = await blogModel.findById(blogId);
//     if (!blog) {
//       return res.status(404).json({
//         success: false,
//         message: "Blog not found",
//       });
//     }

//     // Delete images from Cloudinary
//     await cloudinary.uploader.destroy(blog.image.publicId);
//     await cloudinary.uploader.destroy(blog.bgImage.publicId);

//     await blog.deleteOne();

//     return res.status(200).json({
//       success: true,
//       message: "Blog deleted successfully",
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const deleteBlog = async (req, res) => {
  try {
    const { blogId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid blog ID",
      });
    }

    const blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    /* ---------- DELETE IMAGES ---------- */
    await deleteImage(blog.image.publicId);
    await deleteImage(blog.bgImage.publicId);

    await blog.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
