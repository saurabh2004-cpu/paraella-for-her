import mongoose from "mongoose";
import serviceModel from "../models/serviceModel.js";
import subserviceModel from "../models/subserviceModel.js";

// Add Why Done
export const addWhyDone = async (req, res) => {
  try {
    const { text, serviceId } = req.body || {};

    if (!text || !serviceId) {
      return res.status(400).json({
        success: false,
        message: "Text and serviceId are required!",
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

    service.whyDone = service.whyDone || [];

    const exists = service.whyDone.some(
      (w) => w.text.toLowerCase() === text.toLowerCase()
    );

    if (exists) {
      return res.status(409).json({
        success: false,
        message: "This point already exists",
      });
    }

    if (service.whyDone.length >= 10) {
      return res.status(400).json({
        success: false,
        message: "Maximum 10 Why Done points are allowed",
      });
    }

    service.whyDone.push({
      text: text.trim(),
    });

    await service.save({ validateBeforeSave: false });

    return res.status(201).json({
      success: true,
      message: `Why Done added successfully to ${modelType}`,
      whyDone: service.whyDone,
    });
  } catch (error) {
    console.error("Add Why Done error:", error);
    return res.status(500).json({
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
