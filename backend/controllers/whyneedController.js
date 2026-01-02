import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import serviceModel from "../models/serviceModel.js";
import subserviceModel from "../models/subserviceModel.js";
import { uploadImage } from "../utils/uploadImage.js";

// Add Why Needed
// export const addWhyNeeded = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { text, serviceId } = req.body || {};
//     const needImage = req.files?.needImage?.[0];

//     if (!text || !serviceId) {
//       return res.status(400).json({
//         success: false,
//         message: "Text and serviceId are required!",
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(serviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid serviceId",
//       });
//     }

//     let service = await serviceModel.findById(serviceId);
//     let modelType = "service";

//     if (!service) {
//       service = await subserviceModel.findById(serviceId);
//       modelType = "subservice";
//     }

//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not available!",
//       });
//     }

//     service.whyNeeded = service.whyNeeded || [];

//     const exists = service.whyNeeded.some(
//       (w) => w.text.toLowerCase() === text.toLowerCase()
//     );

//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: "This point already exists",
//       });
//     }

//     if (service.whyNeeded.length >= 10) {
//       return res.status(400).json({
//         success: false,
//         message: "Maximum 10 Why Needed points are allowed",
//       });
//     }

//     service.whyNeeded.push({
//       text: text.trim(),
//     });

//     if (needImage) {
//       const needImageData = await uploadImage(needImage, "services");
//       uploadedCloudinaryIds.push(needImageData.publicId);

//       // delete old image if exists
//       if (service.needImage?.publicId) {
//         await cloudinary.uploader.destroy(service.needImage.publicId);
//       }

//       service.needImage = needImageData;
//     }

//     await service.save({ validateBeforeSave: false });

//     return res.status(201).json({
//       success: true,
//       message: `Why Needed added successfully to ${modelType}`,
//       whyNeeded: service.whyNeeded,
//       needImage: service.needImage,
//     });
//   } catch (error) {
//     console.error("Add Why Needed error:", error);
//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const addWhyNeeded = async (req, res) => {
  const uploadedCloudinaryIds = [];

  try {
    const { whyNeeded, serviceId } = req.body;
    const needImage = req.files?.needImage?.[0];

    if (!whyNeeded || !serviceId) {
      return res.status(400).json({
        success: false,
        message: "whyNeeded array and serviceId are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId",
      });
    }

    let service = await serviceModel.findById(serviceId);
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId);
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not available!",
      });
    }

    const parsedWhyNeeded = JSON.parse(whyNeeded);

    if (!Array.isArray(parsedWhyNeeded)) {
      return res.status(400).json({
        success: false,
        message: "whyNeeded must be an array",
      });
    }

    service.whyNeeded = service.whyNeeded || [];

    const existingTexts = service.whyNeeded.map((w) =>
      w.text.trim().toLowerCase()
    );

    const incomingTexts = parsedWhyNeeded.map((t) => t.trim().toLowerCase());

    const newUniqueTexts = incomingTexts.filter(
      (text) => !existingTexts.includes(text)
    );

    if (newUniqueTexts.length === 0) {
      return res.status(409).json({
        success: false,
        message: "All provided points already exist",
      });
    }

    const totalAfterAdd = service.whyNeeded.length + newUniqueTexts.length;

    if (totalAfterAdd > 10) {
      return res.status(400).json({
        success: false,
        message: "Maximum 10 Why Needed points allowed",
      });
    }

    newUniqueTexts.forEach((text) => {
      service.whyNeeded.push({ text });
    });

    if (needImage) {
      const imageData = await uploadImage(needImage, "services");
      uploadedCloudinaryIds.push(imageData.publicId);

      if (service.needImage?.publicId) {
        await cloudinary.uploader.destroy(service.needImage.publicId);
      }

      service.needImage = imageData;
    }

    await service.save({ validateBeforeSave: false });

    return res.status(201).json({
      success: true,
      message: `Why Needed points added successfully to ${modelType}`,
      whyNeeded: service.whyNeeded,
      needImage: service.needImage,
    });
  } catch (error) {
    console.error("Add Why Needed error:", error.message);

    for (const publicId of uploadedCloudinaryIds) {
      await cloudinary.uploader.destroy(publicId);
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllServicesWithSubservices = async (req, res) => {
  try {
    // Fetch both services and subservices in parallel
    const [services, subservices] = await Promise.all([
      serviceModel.find(),
      subserviceModel.find(),
    ]);

    res.status(200).json({
      success: true,
      servicesCount: services.length,
      subservicesCount: subservices.length,
      services,
      subservices,
    });
  } catch (error) {
    console.error("Get all services and subservices error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all Why Needed of a service
export const getWhyNeeded = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!serviceId) {
      return res.status(400).json({
        success: false,
        message: "serviceId is required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId",
      });
    }

    let service = await serviceModel
      .findById(serviceId)
      .select("whyNeeded needImage");
    let modelType = "service";

    if (!service) {
      service = await subserviceModel
        .findById(serviceId)
        .select("whyNeeded needImage");
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not available!",
      });
    }

    return res.status(200).json({
      success: true,
      type: modelType,
      whyNeeded: service.whyNeeded || [],
      needImage: service.needImage || null,
    });
  } catch (error) {
    console.error("Get Why Needed error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single Why Needed
export const getSingleWhyNeeded = async (req, res) => {
  try {
    const { serviceId, whyneedId } = req.params;

    if (!serviceId || !whyneedId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and faqId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(whyneedId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or whyneedId",
      });
    }

    let service = await serviceModel.findById(serviceId).select("whyNeeded");
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId).select("whyNeeded");
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service or Subservice not available!",
      });
    }

    const whyneed = service.whyNeeded.id(whyneedId);

    if (!whyneed) {
      return res.status(404).json({
        success: false,
        message: "Why Needed not available!",
      });
    }

    return res.status(200).json({
      success: true,
      type: modelType,
      whyneed,
    });
  } catch (error) {
    console.error("Get single Why Needed error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Why Needed
// export const updateWhyNeeded = async (req, res) => {
//   try {
//     const { serviceId, whyneedId } = req.params;
//     const { text } = req.body;

//     if (!serviceId || !whyneedId) {
//       return res.status(400).json({
//         success: false,
//         message: "serviceId and whyneedId are required",
//       });
//     }

//     if (
//       !mongoose.Types.ObjectId.isValid(serviceId) ||
//       !mongoose.Types.ObjectId.isValid(whyneedId)
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid serviceId or whyneedId",
//       });
//     }

//     if (!text) {
//       return res.status(400).json({
//         success: false,
//         message: "At least one field text is required",
//       });
//     }

//     let service = await serviceModel.findById(serviceId);
//     let modelType = "service";

//     if (!service) {
//       service = await subserviceModel.findById(serviceId);
//       modelType = "subservice";
//     }

//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service or Subservice not available!",
//       });
//     }

//     const whyneed = service.whyNeeded.id(whyneedId);
//     if (!whyneed) {
//       return res.status(404).json({
//         success: false,
//         message: "Why Needed not available!",
//       });
//     }

//     if (text) {
//       const duplicate = service.whyNeeded.some(
//         (w) =>
//           w._id.toString() !== whyneedId &&
//           w.text.toLowerCase() === text.toLowerCase()
//       );

//       if (duplicate) {
//         return res.status(409).json({
//           success: false,
//           message: "This point already exists",
//         });
//       }

//       whyneed.text = text.trim();
//     }

//     await service.save();

//     return res.status(200).json({
//       success: true,
//       message: `Why Needed updated successfully in ${modelType}`,
//       whyneed,
//     });
//   } catch (error) {
//     console.error("Update Why Needed error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const updateWhyNeeded = async (req, res) => {
  try {
    const { serviceId, whyneedId } = req.params;
    const { text } = req.body;

    if (!serviceId || !whyneedId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and whyneedId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(whyneedId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or whyneedId",
      });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Text is required",
      });
    }

    let service = await serviceModel.findById(serviceId);
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId);
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service or Subservice not available!",
      });
    }

    const whyneed = service.whyNeeded.id(whyneedId);
    if (!whyneed) {
      return res.status(404).json({
        success: false,
        message: "Why Needed not available!",
      });
    }

    const duplicate = service.whyNeeded.some(
      (w) =>
        w._id.toString() !== whyneedId &&
        w.text.trim().toLowerCase() === text.trim().toLowerCase()
    );

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "This point already exists",
      });
    }

    whyneed.text = text.trim();
    await service.save();

    return res.status(200).json({
      success: true,
      message: `Why Needed updated successfully in ${modelType}`,
      whyneed,
    });
  } catch (error) {
    console.error("Update Why Needed error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update only Why Needed image
export const updateWhyNeedImage = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const image = req.files?.needImage?.[0];

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId",
      });
    }

    if (!image) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    let service = await serviceModel.findById(serviceId);
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId);
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service or Subservice not available!",
      });
    }

    if (service.needImage?.public_id) {
      await cloudinary.uploader.destroy(service.needImage.public_id);
    }

    const upload = await cloudinary.uploader.upload(image.path, {
      folder: "why-need",
    });

    service.needImage = {
      url: upload.secure_url,
      publicId: upload.public_id,
    };

    await service.save();

    return res.status(200).json({
      success: true,
      message: `Why Need image updated successfully in ${modelType}`,
      needImage: service.needImage,
    });
  } catch (error) {
    console.error("Update Why Need Image error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const bulkUpdateWhyNeeded = async (req, res) => {
  const uploadedPublicIds = [];

  try {
    const { serviceId } = req.params;
    const { points, deletedIds } = req.body;
    const image = req.files?.needImage?.[0];

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId",
      });
    }

    let service = await serviceModel.findById(serviceId);
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId);
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service or Subservice not available",
      });
    }

    const parsedPoints = points ? JSON.parse(points) : [];
    const parsedDeletedIds = deletedIds ? JSON.parse(deletedIds) : [];

    if (parsedDeletedIds.length > 0) {
      service.whyNeeded = service.whyNeeded.filter(
        (w) => !parsedDeletedIds.includes(w._id.toString())
      );
    }

    const existingTexts = service.whyNeeded.map((w) =>
      w.text.trim().toLowerCase()
    );

    for (const p of parsedPoints) {
      if (p._id) {
        const existing = service.whyNeeded.id(p._id);
        if (existing) existing.text = p.text.trim();
      } else {
        if (existingTexts.includes(p.text.trim().toLowerCase())) {
          return res.status(409).json({
            success: false,
            message: `Duplicate point: "${p.text}"`,
          });
        }

        service.whyNeeded.push({ text: p.text.trim() });
      }
    }

    if (service.whyNeeded.length > 10) {
      return res.status(400).json({
        success: false,
        message: "Maximum 10 Why Needed points allowed",
      });
    }

    if (image) {
      if (service.needImage?.publicId) {
        await cloudinary.uploader.destroy(service.needImage.publicId);
      }

      const upload = await uploadImage(image, "why-need");
      uploadedPublicIds.push(upload.publicId);

      service.needImage = {
        url: upload.url,
        publicId: upload.publicId,
      };
    }

    await service.save();

    return res.status(200).json({
      success: true,
      message: `Why Needed updated successfully for ${modelType}`,
      whyNeeded: service.whyNeeded,
      needImage: service.needImage,
    });
  } catch (error) {
    console.error("Bulk update error:", error);

    for (const id of uploadedPublicIds) {
      await cloudinary.uploader.destroy(id);
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Why Needed
export const deleteWhyNeeded = async (req, res) => {
  try {
    const { serviceId, whyneedId } = req.params;

    if (!serviceId || !whyneedId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and faqId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(whyneedId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or whyneedId",
      });
    }

    let service = await serviceModel.findById(serviceId);
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId);
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service or Subservice not available!",
      });
    }

    const whyneed = service.whyNeeded.id(whyneedId);
    if (!whyneed) {
      return res.status(404).json({
        success: false,
        message: "Why Needed not available!",
      });
    }

    whyneed.deleteOne();
    await service.save();

    return res.status(200).json({
      success: true,
      message: `Why Needed deleted successfully from ${modelType}`,
      whyneed: service.whyneed,
    });
  } catch (error) {
    console.error("Delete Why Needed error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
