import mongoose from "mongoose";
import recipeModel, { RECEIPE_CATEGORIES } from "../models/receipeModel.js";
import { uploadImage, deleteImage } from "../utils/uploadImage.js";
import { generateReceipeSlug } from "../utils/generateSlug.js";

// CREATE RECIPE
// export const createRecipe = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     let { name, description, author, content, category } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];

//     if (typeof content === "string") {
//       content = JSON.parse(content);
//     }

//     if (!name || !description || !author || !category || !image || !bgImage) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields must be provided",
//       });
//     }

//     const existingRecipe = await recipeModel.findOne({
//       name: name.trim(),
//     });

//     if (existingRecipe) {
//       return res.status(409).json({
//         success: false,
//         message: `${name} recipe already exists!`,
//       });
//     }

//     //  AUTO-GENERATE SLUG
//     const slug = await generateReceipeSlug(name);

//     if (!RECEIPE_CATEGORIES.includes(category)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid recipe category",
//       });
//     }

//     if (content && Array.isArray(content)) {
//       const headings = content.map((c) => c.heading?.trim().toLowerCase());
//       if (headings.length !== new Set(headings).size) {
//         return res.status(400).json({
//           success: false,
//           message: "Duplicate headings are not allowed in content",
//         });
//       }

//       for (const section of content) {
//         if (!section.heading || !Array.isArray(section.list)) {
//           return res.status(400).json({
//             success: false,
//             message: "Each content section must have heading and list",
//           });
//         }

//         const points = section.list.map((p) => p.trim().toLowerCase());
//         if (points.length !== new Set(points).size) {
//           return res.status(400).json({
//             success: false,
//             message: `Duplicate points found in heading: ${section.heading}`,
//           });
//         }
//       }
//     }

//     const imageData = await uploadImage(image, "receipe");
//     uploadedCloudinaryIds.push(imageData.publicId);

//     const bgImageData = await uploadImage(bgImage, "receipe");
//     uploadedCloudinaryIds.push(bgImageData.publicId);

//     const recipe = await recipeModel.create({
//       name: name.trim(),
//       slug,
//       description,
//       author,
//       content,
//       category,
//       image: imageData,
//       bgImage: bgImageData,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Recipe created successfully",
//       recipe,
//     });
//   } catch (error) {
//     console.error("Create recipe error:", error.message);

//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const createRecipe = async (req, res) => {
  const uploadedKeys = [];

  try {
    let { name, description, author, content, category } = req.body;

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];

    if (typeof content === "string") {
      content = JSON.parse(content);
    }

    if (!name || !description || !author || !category || !image || !bgImage) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    const existingRecipe = await recipeModel.findOne({
      name: name.trim(),
    });

    if (existingRecipe) {
      return res.status(409).json({
        success: false,
        message: `${name} recipe already exists!`,
      });
    }

    const slug = await generateReceipeSlug(name);

    if (!RECEIPE_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe category",
      });
    }

    // CONTENT VALIDATION
    if (content && Array.isArray(content)) {
      const headings = content.map((c) => c.heading?.trim().toLowerCase());
      if (headings.length !== new Set(headings).size) {
        return res.status(400).json({
          success: false,
          message: "Duplicate headings are not allowed in content",
        });
      }

      for (const section of content) {
        if (!section.heading || !Array.isArray(section.list)) {
          return res.status(400).json({
            success: false,
            message: "Each content section must have heading and list",
          });
        }

        const points = section.list.map((p) => p.trim().toLowerCase());
        if (points.length !== new Set(points).size) {
          return res.status(400).json({
            success: false,
            message: `Duplicate points found in heading: ${section.heading}`,
          });
        }
      }
    }

    // AWS UPLOAD
    const imageData = await uploadImage(image, "admin", "recipes");
    uploadedKeys.push(imageData.publicId);

    const bgImageData = await uploadImage(bgImage, "admin", "recipes");
    uploadedKeys.push(bgImageData.publicId);

    const recipe = await recipeModel.create({
      name: name.trim(),
      slug,
      description,
      author,
      content,
      category,
      image: imageData,
      bgImage: bgImageData,
    });

    return res.status(201).json({
      success: true,
      message: "Recipe created successfully",
      recipe,
    });
  } catch (error) {
    console.error("Create recipe error:", error.message);

    // ROLLBACK AWS UPLOADS
    for (const key of uploadedKeys) {
      await deleteImage(key);
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL RECIPES
export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await recipeModel.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: recipes.length,
      recipes,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET RECIPE BY ID
export const getRecipeDetails = async (req, res) => {
  try {
    const { recipeId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe ID",
      });
    }
    const recipe = await recipeModel.findById(recipeId).lean();

    if (!recipe) {
      return res
        .status(404)
        .json({ success: false, message: "Recipe not found" });
    }

    return res.status(200).json({ success: true, recipe });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET RECIPE BY SLUG
export const getRecipeDetails2 = async (req, res) => {
  try {
    const { slug } = req.params;

    const recipe = await recipeModel.findOne({ slug }).lean();

    if (!recipe) {
      return res
        .status(404)
        .json({ success: false, message: "Recipe not found" });
    }

    return res.status(200).json({ success: true, recipe });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE RECIPE
// export const updateRecipe = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { recipeId } = req.params;
//     const { name, description, author, content, category, isActive } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(recipeId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid recipe ID",
//       });
//     }

//     const recipe = await recipeModel.findById(recipeId);
//     if (!recipe) {
//       return res.status(404).json({
//         success: false,
//         message: "Recipe not found",
//       });
//     }

//     if (category && !RECEIPE_CATEGORIES.includes(category)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid recipe category",
//       });
//     }

//     if (name && name.trim() !== recipe.name) {
//       const duplicate = await recipeModel.findOne({
//         name: name.trim(),
//         _id: { $ne: recipe._id },
//       });

//       if (duplicate) {
//         return res.status(409).json({
//           success: false,
//           message: "Another recipe with this name already exists",
//         });
//       }
//       recipe.name = name;

//       // AUTO-REGENERATE SLUG (SAFE)
//       recipe.slug = await generateReceipeSlug(name, recipe._id);
//     }

//     if (content && Array.isArray(content)) {
//       const headings = content.map((c) => c.heading?.trim().toLowerCase());
//       const uniqueHeadings = new Set(headings);

//       if (headings.length !== uniqueHeadings.size) {
//         return res.status(400).json({
//           success: false,
//           message: "Duplicate headings are not allowed in content",
//         });
//       }

//       for (const section of content) {
//         if (!section.heading || !Array.isArray(section.list)) {
//           return res.status(400).json({
//             success: false,
//             message: "Each content section must have heading and list",
//           });
//         }

//         const points = section.list.map((p) => p.trim().toLowerCase());
//         const uniquePoints = new Set(points);

//         if (points.length !== uniquePoints.size) {
//           return res.status(400).json({
//             success: false,
//             message: `Duplicate points found in heading: ${section.heading}`,
//           });
//         }
//       }

//       recipe.content = content;
//     }

//     if (req.files?.image?.[0]) {
//       const imageData = await uploadImage(req.files.image[0], "receipe");
//       uploadedCloudinaryIds.push(imageData.publicId);
//       recipe.image = imageData;
//     }

//     if (req.files?.bgImage?.[0]) {
//       const bgImageData = await uploadImage(req.files.bgImage[0], "receipe");
//       uploadedCloudinaryIds.push(bgImageData.publicId);
//       recipe.bgImage = bgImageData;
//     }

//     if (name) recipe.name = name.trim();
//     if (description) recipe.description = description;
//     if (author) recipe.author = author;
//     if (category) recipe.category = category;
//     if (typeof isActive === "boolean") recipe.isActive = isActive;

//     await recipe.save();

//     return res.status(200).json({
//       success: true,
//       message: "Recipe updated successfully",
//       recipe,
//     });
//   } catch (error) {
//     console.error("Update recipe error:", error.message);

//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const updateRecipe = async (req, res) => {
  const uploadedKeys = [];

  try {
    const { recipeId } = req.params;
    let { name, description, author, content, category, isActive } = req.body;

    // PARSE CONTENT
    if (typeof content === "string") {
      try {
        content = JSON.parse(content);
      } catch (err) {
        return res.status(400).json({
          success: false,
          message: "Invalid content JSON format",
        });
      }
    }

    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe ID",
      });
    }

    const recipe = await recipeModel.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    if (category && !RECEIPE_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe category",
      });
    }

    if (name && name.trim() !== recipe.name) {
      const duplicate = await recipeModel.findOne({
        name: name.trim(),
        _id: { $ne: recipe._id },
      });

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: "Another recipe with this name already exists",
        });
      }

      recipe.name = name.trim();
      recipe.slug = await generateReceipeSlug(name, recipe._id);
    }

    // IMAGE UPDATE
    if (req.files?.image?.[0]) {
      if (recipe.image?.publicId) {
        await deleteImage(recipe.image.publicId);
      }
      recipe.image = await uploadImage(req.files.image[0], "admin", "recipes");
    }

    if (req.files?.bgImage?.[0]) {
      if (recipe.bgImage?.publicId) {
        await deleteImage(recipe.bgImage.publicId);
      }
      recipe.bgImage = await uploadImage(
        req.files.bgImage[0],
        "admin",
        "recipes",
      );
    }

    if (description) recipe.description = description;
    if (author) recipe.author = author;
    if (category) recipe.category = category;
    if (typeof isActive === "boolean") recipe.isActive = isActive;
    if (content) recipe.content = content;

    await recipe.save();

    return res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      recipe,
    });
  } catch (error) {
    console.error("Update recipe error:", error.message);

    for (const key of uploadedKeys) {
      await deleteImage(key);
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE RECIPE
// export const deleteRecipe = async (req, res) => {
//   try {
//     const { recipeId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(recipeId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid recipe ID",
//       });
//     }

//     const recipe = await recipeModel.findById(recipeId);
//     if (!recipe) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Recipe not found" });
//     }

//     // Delete images from Cloudinary
//     await cloudinary.uploader.destroy(recipe.image.publicId);
//     await cloudinary.uploader.destroy(recipe.bgImage.publicId);

//     await recipe.deleteOne();

//     return res.status(200).json({
//       success: true,
//       message: "Recipe deleted successfully",
//     });
//   } catch (error) {
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };
export const deleteRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(recipeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid recipe ID",
      });
    }

    const recipe = await recipeModel.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    await deleteImage(recipe.image.publicId);
    await deleteImage(recipe.bgImage.publicId);

    await recipe.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
