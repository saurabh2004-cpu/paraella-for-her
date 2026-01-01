import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import subserviceModel from "../models/subserviceModel.js";
import { uploadImage } from "../utils/uploadImage.js";
import { safeJSON } from "../utils/safeJson.js";
import serviceModel from "../models/serviceModel.js";

// Create a subservice
export const createSubservice = async (req, res) => {
  const uploadedCloudinaryIds = [];

  try {
    const { name, description, overview, isSurgical, mainService } = req.body;

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];

    if (
      !name ||
      !description ||
      !image ||
      !bgImage ||
      !overview ||
      isSurgical === undefined ||
      !mainService
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields and images must be provided!",
      });
    }

    const exists = await subserviceModel.findOne({ name });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: `${name} subservice already exists!`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(mainService)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const existsMain = await serviceModel.findById(mainService);
    if (!existsMain) {
      return res.status(404).json({
        success: false,
        message: "Main service not found!",
      });
    }

    const parsedOverview = safeJSON(overview);

    if (!Array.isArray(parsedOverview)) {
      throw new Error("Overview must be an array");
    }

    if (parsedOverview.length > 4) {
      return res.status(400).json({
        success: false,
        message: "Maximum 4 overview paragraphs allowed",
      });
    }

    const formattedOverview = parsedOverview.map((item) => ({
      paragraph: item,
    }));

    const imageData = await uploadImage(image, "services");
    uploadedCloudinaryIds.push(imageData.publicId);

    const bgImageData = await uploadImage(bgImage, "services");
    uploadedCloudinaryIds.push(bgImageData.publicId);

    const subservice = await subserviceModel.create({
      name,
      description,
      overview: formattedOverview,
      isSurgical,
      mainService,
      image: imageData,
      bgImage: bgImageData,
    });

    return res.status(201).json({
      success: true,
      message: "Subservice created successfully",
      subservice,
    });
  } catch (error) {
    console.error("Create subservice error:", error.message);

    for (const publicId of uploadedCloudinaryIds) {
      await cloudinary.uploader.destroy(publicId);
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get all subservices
export const getAllSubservice = async (req, res) => {
  try {
    const subservices = await subserviceModel.find();

    res.status(200).json({
      success: true,
      count: subservices.length,
      subservices,
    });
  } catch (error) {
    console.error("Get all subservice error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all subservices of perticuler main service
export const getSubservicesByService = async (req, res) => {
  try {
    const { mainserviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(mainserviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const subservices = await subserviceModel.find({
      mainService: mainserviceId,
    });

    res.status(200).json({
      success: true,
      count: subservices.length,
      subservices,
    });
  } catch (error) {
    console.error("Get all subservice error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get a single subservice
export const getSubservice = async (req, res) => {
  try {
    const { subserviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subservice ID",
      });
    }

    const subservice = await subserviceModel.findById(subserviceId).lean();

    if (!subservice) {
      return res.status(404).json({
        success: false,
        message: "Subservice not found",
      });
    }

    res.status(200).json({
      success: true,
      subservice,
    });
  } catch (error) {
    console.error("Get single subservice error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update a subservice
export const updateSubservice = async (req, res) => {
  try {
    const { subserviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subservice ID",
      });
    }

    const subservice = await subserviceModel.findById(subserviceId);
    if (!subservice) {
      return res.status(404).json({
        success: false,
        message: "Subservice not found",
      });
    }

    const { name, description, overview, isSurgical, mainService } = req.body;

    if (name && name !== subservice.name) {
      const exists = await subserviceModel.findOne({ name });
      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Subservice name already exists",
        });
      }
      subservice.name = name.trim();
    }

    if (description !== undefined) {
      subservice.description = description.trim();
    }

    if (overview !== undefined) {
      const parsedOverview = safeJSON(overview)
        .map((item) => item.trim())
        .filter(Boolean);

      if (parsedOverview.length === 0) {
        return res.status(400).json({
          success: false,
          message: "At least one overview paragraph is required",
        });
      }

      if (parsedOverview.length > 4) {
        return res.status(400).json({
          success: false,
          message: "Maximum 4 overview paragraphs allowed",
        });
      }

      subservice.overview = parsedOverview.map((item) => ({
        paragraph: item,
      }));
    }

    if (isSurgical !== undefined) {
      subservice.isSurgical = isSurgical === "true" || isSurgical === true;
    }

    if (mainService !== undefined) {
      if (!mongoose.Types.ObjectId.isValid(mainService)) {
        return res.status(400).json({
          success: false,
          message: "Invalid main service ID",
        });
      }

      const existsMain = await serviceModel.findById(mainService);
      if (!existsMain) {
        return res.status(404).json({
          success: false,
          message: "Main service not found",
        });
      }

      subservice.mainService = mainService;
    }

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];

    if (image) {
      await cloudinary.uploader.destroy(subservice.image.publicId);
      subservice.image = await uploadImage(image, "services");
    }

    if (bgImage) {
      await cloudinary.uploader.destroy(subservice.bgImage.publicId);
      subservice.bgImage = await uploadImage(bgImage, "services");
    }

    const updatedSubservice = await subservice.save();

    return res.status(200).json({
      success: true,
      message: "Subservice updated successfully",
      subservice: updatedSubservice,
    });
  } catch (error) {
    console.error("Update subservice error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Deactivate a subservice
export const deactivateSubservice = async (req, res) => {
  try {
    const { subserviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subservice ID",
      });
    }

    const subservice = await subserviceModel.findById(subserviceId);
    if (!subservice) {
      return res.status(404).json({
        success: false,
        message: "Subservice not found",
      });
    }

    subservice.isActive = false;
    await subservice.save();

    res.status(200).json({
      success: true,
      message: "Subservice deactivated successfully",
    });
  } catch (error) {
    console.error("Deactivate subservice error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Activate a subservice
export const activateSubservice = async (req, res) => {
  try {
    const { subserviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subservice ID",
      });
    }

    const subservice = await subserviceModel.findById(subserviceId);
    if (!subservice) {
      return res.status(404).json({
        success: false,
        message: "Subservice not found",
      });
    }

    subservice.isActive = true;
    await subservice.save();

    res.status(200).json({
      success: true,
      message: "Subservice activated successfully",
    });
  } catch (error) {
    console.error("Activate subservice error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a single subservice
export const deleteSubservice = async (req, res) => {
  try {
    const { subserviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid subservice ID",
      });
    }

    const subservice = await subserviceModel.findById(subserviceId);
    if (!subservice) {
      return res.status(404).json({
        success: false,
        message: "Subservice not found",
      });
    }

    // Delete images from Cloudinary
    await cloudinary.uploader.destroy(subservice.image.publicId);
    await cloudinary.uploader.destroy(subservice.bgImage.publicId);
    // needImage is optional
    if (subservice.needImage?.publicId) {
      await cloudinary.uploader.destroy(subservice.needImage.publicId);
    }

    await subservice.deleteOne();

    res.status(200).json({
      success: true,
      message: "Subservice deleted successfully",
    });
  } catch (error) {
    console.error("Delete subservice error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
