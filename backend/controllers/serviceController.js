import serviceModel from "../models/serviceModel.js";

// Create service
export const createService = async (req, res) => {
  try {
    const {
      name,
      image,
      description,
      tag = [],
      overview = [],
      needimage,
      whyNeeded = [],
      whyDone = [],
      treatment = [],
      isActive = true,
    } = req.body;

    if (!name || !image || !description) {
      return res.status(400).json({
        success: false,
        message: "Name, image and description are required",
      });
    }

    const serviceExists = await serviceModel.findOne({ name });
    if (serviceExists) {
      return res.status(409).json({
        success: false,
        message: "Service already exists!",
      });
    }

    const service = await serviceModel.create({
      name,
      image,
      description,
      tag,
      overview,
      needimage,
      whyNeeded,
      whyDone,
      treatment,
      isActive,
    });

    return res.status(201).json({
      success: true,
      message: "Service created successfully!",
      service,
    });
  } catch (error) {
    console.error("Create service error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all service
export const getAllService = async (req, res) => {
  try {
    const services = await serviceModel.find();

    res.status(200).json({
      success: true,
      count: services.length,
      services,
    });
  } catch (error) {
    console.log("Get all service error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single service
export const getService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const service = await serviceModel.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not available!",
      });
    }

    res.status(200).json({
      success: true,
      service,
    });
  } catch (error) {
    console.log("Get single service error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update single service
export const updateService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const service = await serviceModel.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not available!",
      });
    }

    const {
      name,
      image,
      description,
      tag,
      overview,
      needimage,
      whyNeeded,
      whyDone,
      treatment,
      isActive,
    } = req.body;

    // Prevent duplicate name
    if (name && name !== service.name) {
      const nameExists = await serviceModel.findOne({ name });
      if (nameExists) {
        return res.status(409).json({
          success: false,
          message: "Service name already exists!",
        });
      }
      service.name = name;
    }

    if (image !== undefined) service.image = image;
    if (description !== undefined) service.description = description;
    if (tag !== undefined) service.tag = tag;
    if (overview !== undefined) service.overview = overview;
    if (needimage !== undefined) service.needimage = needimage;
    if (whyNeeded !== undefined) service.whyNeeded = whyNeeded;
    if (whyDone !== undefined) service.whyDone = whyDone;
    if (treatment !== undefined) service.treatment = treatment;
    if (isActive !== undefined) service.isActive = isActive;

    const updatedService = await service.save();

    return res.status(200).json({
      success: true,
      message: "Service updated successfully!",
      service: updatedService,
    });
  } catch (error) {
    console.log("Update service error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete single service
export const deleteService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const service = await serviceModel.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not available!",
      });
    }

    await service.deleteOne();

    res.status(200).json({
      success: true,
      message: "Service deleted successfully!",
    });
  } catch (error) {
    console.log("Delete service error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
