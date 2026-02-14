import mongoose from "mongoose";
import testimonialModel from "../models/testimonialModel.js";
import { uploadImage, deleteImage } from "../utils/uploadImage.js";

// Create testimonial
{
  // export const createTestimonial = async (req, res) => {
  //   const uploadedCloudinaryIds = [];
  //   try {
  //     const { content, name, location } = req.body;
  //     const image = req.files?.image?.[0];
  //     if (!name || !content || !location) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "All required fields must be provided!",
  //       });
  //     }
  //     const exists = await testimonialModel.findOne({ content: content.trim() });
  //     if (exists) {
  //       return res.status(409).json({
  //         success: false,
  //         message: `This testimonial already exists!`,
  //       });
  //     }
  //     let imageData = null;
  //     if (image) {
  //       imageData = await uploadImage(image, "testimonial");
  //       uploadedCloudinaryIds.push(imageData.publicId);
  //     }
  //     const testimonial = await testimonialModel.create({
  //       content: content.trim(),
  //       name: name.trim(),
  //       location: location.trim(),
  //       image: imageData,
  //     });
  //     return res.status(201).json({
  //       success: true,
  //       message: "Testimonial created successfully",
  //       testimonial,
  //     });
  //   } catch (error) {
  //     console.error("Create testimonial error:", error.message);
  //     // Rollback Cloudinary uploads
  //     for (const publicId of uploadedCloudinaryIds) {
  //       await cloudinary.uploader.destroy(publicId);
  //     }
  //     return res.status(500).json({
  //       success: false,
  //       message: error.message,
  //     });
  //   }
  // };
}
export const createTestimonial = async (req, res) => {
  const uploadedKeys = [];

  try {
    const { content, name, location } = req.body;
    const image = req.files?.image?.[0];

    if (!name || !content || !location) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided!",
      });
    }

    const exists = await testimonialModel.findOne({
      content: content.trim(),
    });

    if (exists) {
      return res.status(409).json({
        success: false,
        message: `This testimonial already exists!`,
      });
    }

    let imageData = null;

    if (image) {
      imageData = await uploadImage(image, "admin", "testimonials");
      uploadedKeys.push(imageData.publicId); // S3 key
    }

    const testimonial = await testimonialModel.create({
      content: content.trim(),
      name: name.trim(),
      location: location.trim(),
      image: imageData,
    });

    return res.status(201).json({
      success: true,
      message: "Testimonial created successfully",
      testimonial,
    });
  } catch (error) {
    console.error("Create testimonial error:", error.message);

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

// Get all testimonial
export const getAllTestimonial = async (req, res) => {
  try {
    const testimonial = await testimonialModel.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: testimonial.length,
      testimonial,
    });
  } catch (error) {
    console.error("Get all testimonial error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get a single testimonial
export const getTestimonial = async (req, res) => {
  try {
    const { testimonialId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(testimonialId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid testimonial ID",
      });
    }

    const testimonial = await testimonialModel.findById(testimonialId).lean();
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    res.status(200).json({
      success: true,
      testimonial,
    });
  } catch (error) {
    console.error("Get single testimonial error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update a testimonial
{
  // export const updateTestimonial = async (req, res) => {
  //   try {
  //     const { testimonialId } = req.params;
  //     if (!mongoose.Types.ObjectId.isValid(testimonialId)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid testimonial ID",
  //       });
  //     }
  //     const testimonial = await testimonialModel.findById(testimonialId);
  //     if (!testimonial) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Testimonial not found",
  //       });
  //     }
  //     const { name, content, location } = req.body;
  //     if (content && content.trim() !== testimonial.content) {
  //       const exists = await testimonialModel.findOne({
  //         content: content.trim(),
  //         _id: { $ne: testimonialId },
  //       });
  //       if (exists) {
  //         return res.status(409).json({
  //           success: false,
  //           message: "Testimonial content already exists",
  //         });
  //       }
  //       testimonial.content = content.trim();
  //     }
  //     if (name !== undefined) testimonial.name = name.trim();
  //     if (location !== undefined) testimonial.location = location.trim();
  //     const image = req.files?.image?.[0];
  //     if (image) {
  //       if (testimonial.image?.publicId) {
  //         await cloudinary.uploader.destroy(testimonial.image.publicId);
  //       }
  //       const imageData = await uploadImage(image, "testimonial");
  //       testimonial.image = imageData;
  //     }
  //     const updatedTestimonial = await testimonial.save();
  //     return res.status(200).json({
  //       success: true,
  //       message: "Testimonial updated successfully",
  //       testimonial: updatedTestimonial,
  //     });
  //   } catch (error) {
  //     console.error("Update testimonial error:", error.message);
  //     return res.status(500).json({
  //       success: false,
  //       message: error.message,
  //     });
  //   }
  // };
}
export const updateTestimonial = async (req, res) => {
  try {
    const { testimonialId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(testimonialId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid testimonial ID",
      });
    }

    const testimonial = await testimonialModel.findById(testimonialId);
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    const { name, content, location } = req.body;

    /* ---- CONTENT DUPLICATE CHECK ---- */
    if (content && content.trim() !== testimonial.content) {
      const exists = await testimonialModel.findOne({
        content: content.trim(),
        _id: { $ne: testimonialId },
      });

      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Testimonial content already exists",
        });
      }

      testimonial.content = content.trim();
    }

    if (name !== undefined) testimonial.name = name.trim();
    if (location !== undefined) testimonial.location = location.trim();

    /* ---- IMAGE UPDATE ---- */
    const image = req.files?.image?.[0];

    if (image) {
      if (testimonial.image?.publicId) {
        await deleteImage(testimonial.image.publicId);
      }

      testimonial.image = await uploadImage(image, "admin", "testimonials");
    }

    const updatedTestimonial = await testimonial.save();

    return res.status(200).json({
      success: true,
      message: "Testimonial updated successfully",
      testimonial: updatedTestimonial,
    });
  } catch (error) {
    console.error("Update testimonial error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a single testimonial
{
  // export const deleteTestimonial = async (req, res) => {
  //   try {
  //     const { testimonialId } = req.params;
  //     if (!mongoose.Types.ObjectId.isValid(testimonialId)) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "Invalid testimonial ID",
  //       });
  //     }
  //     const testimonial = await testimonialModel.findById(testimonialId);
  //     if (!testimonial) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Testimonial not found",
  //       });
  //     }
  //     if (testimonial.image?.publicId) {
  //       await cloudinary.uploader.destroy(testimonial.image.publicId);
  //     }
  //     await testimonial.deleteOne();
  //     res.status(200).json({
  //       success: true,
  //       message: "Testimonial deleted successfully",
  //     });
  //   } catch (error) {
  //     console.error("Delete testimonial error:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: error.message,
  //     });
  //   }
  // };
}
export const deleteTestimonial = async (req, res) => {
  try {
    const { testimonialId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(testimonialId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid testimonial ID",
      });
    }

    const testimonial = await testimonialModel.findById(testimonialId);
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    /* ---- DELETE IMAGE ---- */
    if (testimonial.image?.publicId) {
      await deleteImage(testimonial.image.publicId);
    }

    await testimonial.deleteOne();

    res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    console.error("Delete testimonial error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
