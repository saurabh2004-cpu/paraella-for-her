import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import subserviceModel from "../models/subserviceModel.js";
import { uploadImage } from "../utils/uploadImage.js";
import { safeJSON } from "../utils/safeJson.js";

// Create a subservice
export const createSubservice = async (req, res) => {
  const uploadedCloudinaryIds = [];

  try {
    const {
      name,
      description,
      overview,
      whyNeeded,
      whyDone,
      isSurgical,
      mainService,
      isActive = true,
    } = req.body;

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];
    const needImage = req.files?.needImage?.[0];

    if (
      !name ||
      !description ||
      !image ||
      !bgImage ||
      !mainService ||
      !isSurgical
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
        message: `${name} service already exists!`,
      });
    }

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(mainService)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    // Upload images
    const imageData = await uploadImage(image, "subservices");
    uploadedCloudinaryIds.push(imageData.publicId);

    const bgImageData = await uploadImage(bgImage, "subservices");
    uploadedCloudinaryIds.push(bgImageData.publicId);

    let needImageData = null;

    if (needImage) {
      needImageData = await uploadImage(needImage, "subservices");
      uploadedCloudinaryIds.push(needImageData.publicId);
    }

    const subservice = await subserviceModel.create({
      name,
      description,
      overview: safeJSON(overview),
      whyNeeded: safeJSON(whyNeeded),
      whyDone: safeJSON(whyDone),
      isActive,
      isSurgical,
      mainService,
      image: imageData,
      bgImage: bgImageData,
      ...(needImageData && { needImage: needImageData }),
    });

    return res.status(201).json({
      success: true,
      message: "Subservice created successfully",
      subservice,
    });
  } catch (error) {
    console.error("Create subservice error:", error.message);

    // Rollback Cloudinary uploads
    for (const publicId of uploadedCloudinaryIds) {
      await cloudinary.uploader.destroy(publicId);
    }
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get all subservices
export const getAllSubService = async (req, res) => {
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

    // Validate MongoDB ObjectId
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
export const getSubService = async (req, res) => {
  try {
    const { subserviceId } = req.params;

    // Validate MongoDB ObjectId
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
