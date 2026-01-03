import mongoose from "mongoose";
import serviceModel from "../models/serviceModel.js";
import subserviceModel from "../models/subserviceModel.js";

// Add Why Done
// export const addWhyDone = async (req, res) => {
//   try {
//     const { text, serviceId } = req.body || {};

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

//     service.whyDone = service.whyDone || [];

//     const exists = service.whyDone.some(
//       (w) => w.text.toLowerCase() === text.toLowerCase()
//     );

//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: "This point already exists",
//       });
//     }

//     if (service.whyDone.length >= 10) {
//       return res.status(400).json({
//         success: false,
//         message: "Maximum 10 Why Done points are allowed",
//       });
//     }

//     service.whyDone.push({
//       text: text.trim(),
//     });

//     await service.save({ validateBeforeSave: false });

//     return res.status(201).json({
//       success: true,
//       message: `Why Done added successfully to ${modelType}`,
//       whyDone: service.whyDone,
//     });
//   } catch (error) {
//     console.error("Add Why Done error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const addWhyDone = async (req, res) => {
  try {
    const { whyDone, serviceId } = req.body;

    if (!whyDone || !serviceId) {
      return res.status(400).json({
        success: false,
        message: "whyDone array and serviceId are required",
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
        message: "Service not available",
      });
    }

    let parsedWhyDone;
    try {
      parsedWhyDone =
        typeof whyDone === "string" ? JSON.parse(whyDone) : whyDone;
    } catch (err) {
      return res.status(400).json({
        success: false,
        message: "Invalid whyDone format",
      });
    }

    if (!Array.isArray(parsedWhyDone)) {
      return res.status(400).json({
        success: false,
        message: "whyDone must be an array",
      });
    }

    service.whyDone = service.whyDone || [];

    const existingTexts = service.whyDone.map((w) =>
      w.text.trim().toLowerCase()
    );

    const uniqueTexts = parsedWhyDone
      .map((t) => t.trim())
      .filter((t) => !existingTexts.includes(t.toLowerCase()));

    if (!uniqueTexts.length) {
      return res.status(409).json({
        success: false,
        message: "All provided points already exist",
      });
    }

    if (service.whyDone.length + uniqueTexts.length > 10) {
      return res.status(400).json({
        success: false,
        message: "Maximum 10 Why Done points allowed",
      });
    }

    uniqueTexts.forEach((text) => {
      service.whyDone.push({ text });
    });

    await service.save({ validateBeforeSave: false });

    res.status(201).json({
      success: true,
      message: `Why Done points added successfully to ${modelType}`,
      whyDone: service.whyDone,
    });
  } catch (error) {
    console.error("Add Why Done error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all Why Done of a service
export const getWhyDone = async (req, res) => {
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

    let service = await serviceModel.findById(serviceId).select("whyDone");
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId).select("whyDone");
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
      whyDone: service.whyDone || [],
    });
  } catch (error) {
    console.error("Get Why Done error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single Why Done
export const getSingleWhyDone = async (req, res) => {
  try {
    const { serviceId, whydoneId } = req.params;

    if (!serviceId || !whydoneId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and whydoneId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(whydoneId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or whydoneId",
      });
    }

    let service = await serviceModel.findById(serviceId).select("whyDone");
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId).select("whyDone");
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service or Subservice not available!",
      });
    }

    const whydone = service.whyDone.id(whydoneId);

    if (!whydone) {
      return res.status(404).json({
        success: false,
        message: "Why Done not available!",
      });
    }

    return res.status(200).json({
      success: true,
      type: modelType,
      whydone,
    });
  } catch (error) {
    console.error("Get single Why Done error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Why Done
export const updateWhyDone = async (req, res) => {
  try {
    const { serviceId, whydoneId } = req.params;
    const { text } = req.body;

    if (!serviceId || !whydoneId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and whydoneId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(whydoneId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or whydoneId",
      });
    }

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "At least one field text is required",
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

    const whydone = service.whyDone.id(whydoneId);
    if (!whydone) {
      return res.status(404).json({
        success: false,
        message: "Why Done not available!",
      });
    }

    if (text) {
      const duplicate = service.whyDone.some(
        (w) =>
          w._id.toString() !== whydoneId &&
          w.text.toLowerCase() === text.toLowerCase()
      );

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: "This point already exists",
        });
      }

      whydone.text = text.trim();
    }

    await service.save();

    return res.status(200).json({
      success: true,
      message: `Why Done updated successfully in ${modelType}`,
      whydone,
    });
  } catch (error) {
    console.error("Update Why Done error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const bulkUpdateWhyDone = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { points, deletedIds } = req.body;

    let service = await serviceModel.findById(serviceId);
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId);
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not available",
      });
    }

    const parsedPoints = Array.isArray(points) ? points : [];
    const parsedDeletedIds = Array.isArray(deletedIds) ? deletedIds : [];

    if (parsedDeletedIds.length) {
      service.whyDone = service.whyDone.filter(
        (w) => !parsedDeletedIds.includes(w._id.toString())
      );
    }

    const existingTexts = service.whyDone.map((w) => w.text.toLowerCase());

    for (const p of parsedPoints) {
      if (p._id) {
        const existing = service.whyDone.id(p._id);
        if (existing) existing.text = p.text.trim();
      } else {
        if (existingTexts.includes(p.text.toLowerCase())) {
          return res.status(409).json({
            success: false,
            message: `Duplicate point: ${p.text}`,
          });
        }
        service.whyDone.push({ text: p.text.trim() });
      }
    }

    if (service.whyDone.length > 10) {
      return res.status(400).json({
        success: false,
        message: "Maximum 10 Why Done points allowed",
      });
    }

    await service.save();

    res.status(200).json({
      success: true,
      message: `Why Done updated successfully for ${modelType}`,
      whyDone: service.whyDone,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Why Done
export const deleteWhyDone = async (req, res) => {
  try {
    const { serviceId, whydoneId } = req.params;

    if (!serviceId || !whydoneId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and whydoneId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(whydoneId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or whydoneId",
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

    const whydone = service.whyDone.id(whydoneId);
    if (!whydone) {
      return res.status(404).json({
        success: false,
        message: "Why Done not available!",
      });
    }

    whydone.deleteOne();
    await service.save();

    return res.status(200).json({
      success: true,
      message: `Why Done deleted successfully from ${modelType}`,
      whydone: service.whydone,
    });
  } catch (error) {
    console.error("Delete Why Done error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
