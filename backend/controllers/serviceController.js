import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import serviceModel from "../models/serviceModel.js";
import { uploadImage } from "../utils/uploadImage.js";
import { safeJSON } from "../utils/safeJson.js";

// Create a service
// export const createService = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const {
//       name,
//       description,
//       overview,
//       whyNeeded,
//       whyDone,
//       isActive = true,
//     } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     if (!name || !description || !image || !bgImage) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields and images must be provided!",
//       });
//     }

//     const exists = await serviceModel.findOne({ name });
//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: `${name} service already exists!`,
//       });
//     }

//     // Upload images
//     const imageData = await uploadImage(image, "services");
//     uploadedCloudinaryIds.push(imageData.publicId);

//     const bgImageData = await uploadImage(bgImage, "services");
//     uploadedCloudinaryIds.push(bgImageData.publicId);

//     let needImageData = null;

//     if (needImage) {
//       needImageData = await uploadImage(needImage, "services");
//       uploadedCloudinaryIds.push(needImageData.publicId);
//     }

//     const service = await serviceModel.create({
//       name,
//       description,
//       overview: safeJSON(overview),
//       whyNeeded: safeJSON(whyNeeded),
//       whyDone: safeJSON(whyDone),
//       isActive,
//       image: imageData,
//       bgImage: bgImageData,
//       ...(needImageData && { needImage: needImageData }),
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Service created successfully",
//       service,
//     });
//   } catch (error) {
//     console.error("Create service error:", error.message);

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
export const createService = async (req, res) => {
  const uploadedCloudinaryIds = [];

  try {
    const { name, description, overview } = req.body;

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];

    if (!name || !description || !image || !bgImage || !overview) {
      return res.status(400).json({
        success: false,
        message: "All required fields and images must be provided!",
      });
    }

    const exists = await serviceModel.findOne({ name });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: `${name} service already exists!`,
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

    // CONVERT STRINGS → OBJECTS
    const formattedOverview = parsedOverview.map((item) => ({
      paragraph: item,
    }));

    const imageData = await uploadImage(image, "services");
    uploadedCloudinaryIds.push(imageData.publicId);

    const bgImageData = await uploadImage(bgImage, "services");
    uploadedCloudinaryIds.push(bgImageData.publicId);

    const service = await serviceModel.create({
      name,
      description,
      overview: formattedOverview,
      image: imageData,
      bgImage: bgImageData,
    });

    return res.status(201).json({
      success: true,
      message: "Service created successfully",
      service,
    });
  } catch (error) {
    console.error("Create service error:", error.message);

    // Rollback Cloudinary uploads
    for (const publicId of uploadedCloudinaryIds) {
      await cloudinary.uploader.destroy(publicId);
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all services
export const getAllService = async (req, res) => {
  try {
    // const { active } = req.query;

    // const filter = {};
    // if (active === "true") filter.isActive = true;
    // if (active === "false") filter.isActive = false;

    // const services = await serviceModel
    //   .find(filter)
    //   .sort({ createdAt: -1 })
    //   .lean();

    const services = await serviceModel.find();

    res.status(200).json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    console.error("Get all service error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// import mongoose from "mongoose";
// import serviceModel from "../models/serviceModel.js";
// import subserviceModel from "../models/subserviceModel.js";

export const getServicesWithSubservices = async (req, res) => {
  try {
    const services = await serviceModel.aggregate([
      {
        $lookup: {
          from: "subservices",
          localField: "_id",
          foreignField: "mainService",
          as: "subservices",
        },
      },
      {
        $sort: { createdAt: -1 },
      },
    ]);

    res.status(200).json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    console.error("Get all service error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get a single service
export const getService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const service = await serviceModel.findById(serviceId).lean();
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    // if (!service.isActive) {
    //   return res.status(403).json({
    //     success: false,
    //     message: "Service is inactive",
    //   });
    // }

    res.status(200).json({
      success: true,
      service,
    });
  } catch (error) {
    console.error("Get single service error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Fetch a single service + its subservices
export const getSingleServiceWithSubservices = async (req, res) => {
  try {
    const { serviceId } = req.params;

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    // Aggregate service + its subservices
    const services = await serviceModel.aggregate([
      {
        $match: { _id: new mongoose.Types.ObjectId(serviceId) },
      },
      {
        $lookup: {
          from: "subservices", // subservice collection
          localField: "_id", // service _id
          foreignField: "mainService", // reference in subservice
          as: "subservices",
        },
      },
    ]);

    if (!services.length) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      service: services[0], // return single service with subservices
    });
  } catch (error) {
    console.error("Get single service error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update a service
export const updateService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const service = await serviceModel.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const { name, description, overview } = req.body;

    if (name && name !== service.name) {
      const exists = await serviceModel.findOne({ name });
      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Service name already exists",
        });
      }
      service.name = name;
    }

    if (description !== undefined) service.description = description;
    // if (overview !== undefined) service.overview = safeJSON(overview);
    if (overview !== undefined) {
      const parsedOverview = safeJSON(overview)
        .map((item) => item.trim())
        .filter(Boolean);

      if (parsedOverview.length > 4) {
        return res.status(400).json({
          success: false,
          message: "Maximum 4 overview paragraphs allowed",
        });
      }

      service.overview = parsedOverview.map((item) => ({
        paragraph: item,
      }));
    }

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];

    if (image) {
      await cloudinary.uploader.destroy(service.image.publicId);
      service.image = await uploadImage(image, "services");
    }

    if (bgImage) {
      await cloudinary.uploader.destroy(service.bgImage.publicId);
      service.bgImage = await uploadImage(bgImage, "services");
    }

    const updatedService = await service.save();

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      service: updatedService,
    });
  } catch (error) {
    console.error("Update service error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Deactivate a service
export const deactivateService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const service = await serviceModel.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    service.isActive = false;
    await service.save();

    res.status(200).json({
      success: true,
      message: "Service deactivated successfully",
    });
  } catch (error) {
    console.error("Deactivate service error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Activate a service
export const activateService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const service = await serviceModel.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    service.isActive = true;
    await service.save();

    res.status(200).json({
      success: true,
      message: "Service activated successfully",
    });
  } catch (error) {
    console.error("Activate service error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a single service
export const deleteService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const service = await serviceModel.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    // Delete images from Cloudinary
    await cloudinary.uploader.destroy(service.image.publicId);
    await cloudinary.uploader.destroy(service.bgImage.publicId);
    // await cloudinary.uploader.destroy(service.needImage.publicId);
    if (service.needImage?.publicId) {
      await cloudinary.uploader.destroy(service.needImage.publicId);
    }

    await service.deleteOne();

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.error("Delete service error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
