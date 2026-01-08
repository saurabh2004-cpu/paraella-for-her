import mongoose from "mongoose";
import serviceModel from "../models/serviceModel.js";
import subserviceModel from "../models/subserviceModel.js";

// Add FAQs
export const addFaqs = async (req, res) => {
  try {
    const { faqs, serviceId } = req.body;

    if (!faqs || !serviceId) {
      return res.status(400).json({
        success: false,
        message: "faqs array and serviceId are required",
      });
    }

    if (!Array.isArray(faqs)) {
      return res.status(400).json({
        success: false,
        message: "faqs must be an array",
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
        message: "Service not found",
      });
    }

    service.faqs = service.faqs || [];

    // Existing questions
    const existingQuestions = service.faqs.map((f) =>
      f.question.trim().toLowerCase()
    );

    // Filter valid + unique FAQs
    const newFaqs = faqs.filter((f) => {
      if (!f.question || !f.answer) return false;
      return !existingQuestions.includes(f.question.trim().toLowerCase());
    });

    if (!newFaqs.length) {
      return res.status(409).json({
        success: false,
        message: "All provided FAQs already exist",
      });
    }

    if (service.faqs.length + newFaqs.length > 10) {
      return res.status(400).json({
        success: false,
        message: "Maximum 10 FAQs allowed",
      });
    }

    newFaqs.forEach((f) => {
      service.faqs.push({
        question: f.question.trim(),
        answer: f.answer.trim(),
      });
    });

    await service.save({ validateBeforeSave: false });

    res.status(201).json({
      success: true,
      message: `FAQs added successfully to ${modelType}`,
      faqs: service.faqs,
    });
  } catch (error) {
    console.error("Add FAQs error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all FAQs of a service
export const getFaqs = async (req, res) => {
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

    let service = await serviceModel.findById(serviceId).select("faqs");
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId).select("faqs");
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
      faqs: service.faqs || [],
    });
  } catch (error) {
    console.error("Get FAQs error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single FAQ
export const getSingleFaq = async (req, res) => {
  try {
    const { serviceId, faqId } = req.params;

    if (!serviceId || !faqId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and faqId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(faqId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or faqId",
      });
    }

    let service = await serviceModel.findById(serviceId).select("faqs");
    let modelType = "service";

    if (!service) {
      service = await subserviceModel.findById(serviceId).select("faqs");
      modelType = "subservice";
    }

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service or Subservice not available!",
      });
    }

    const faq = service.faqs.id(faqId);

    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not available!",
      });
    }

    return res.status(200).json({
      success: true,
      type: modelType,
      faq,
    });
  } catch (error) {
    console.error("Get single FAQ error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update FAQ
export const updateFaq = async (req, res) => {
  try {
    const { serviceId, faqId } = req.params;
    const { question, answer } = req.body;

    if (!serviceId || !faqId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and faqId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(faqId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or faqId",
      });
    }

    if (!question && !answer) {
      return res.status(400).json({
        success: false,
        message: "At least one field (question or answer) is required",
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

    const faq = service.faqs.id(faqId);
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not available!",
      });
    }

    if (question) {
      const duplicate = service.faqs.some(
        (f) =>
          f._id.toString() !== faqId &&
          f.question.toLowerCase() === question.toLowerCase()
      );

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: "This question already exists",
        });
      }

      faq.question = question.trim();
    }

    if (answer) {
      faq.answer = answer.trim();
    }

    await service.save();

    return res.status(200).json({
      success: true,
      message: `FAQ updated successfully in ${modelType}`,
      faq,
    });
  } catch (error) {
    console.error("Update FAQ error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const bulkUpdateFaqs = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { faqs = [], deletedIds = [] } = req.body;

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

    service.faqs = service.faqs || [];

    if (deletedIds.length) {
      service.faqs = service.faqs.filter(
        (f) => !deletedIds.includes(f._id.toString())
      );
    }

    const questionSet = new Set(
      service.faqs.map((f) => f.question.trim().toLowerCase())
    );

    for (const f of faqs) {
      if (!f.question || !f.answer) continue;

      const questionKey = f.question.trim().toLowerCase();

      if (f._id) {
        const existing = service.faqs.id(f._id);
        if (existing) {
          existing.question = f.question.trim();
          existing.answer = f.answer.trim();
        }
      } else {
        if (questionSet.has(questionKey)) {
          return res.status(409).json({
            success: false,
            message: `Duplicate FAQ: ${f.question}`,
          });
        }

        service.faqs.push({
          question: f.question.trim(),
          answer: f.answer.trim(),
        });

        questionSet.add(questionKey);
      }
    }

    if (service.faqs.length > 4) {
      return res.status(400).json({
        success: false,
        message: "Maximum 4 FAQs allowed",
      });
    }

    await service.save();

    res.status(200).json({
      success: true,
      message: `FAQs updated successfully for ${modelType}`,
      faqs: service.faqs,
    });
  } catch (error) {
    console.error("Bulk FAQ Update Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete FAQ
export const deleteFaq = async (req, res) => {
  try {
    const { serviceId, faqId } = req.params;

    if (!serviceId || !faqId) {
      return res.status(400).json({
        success: false,
        message: "serviceId and faqId are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(serviceId) ||
      !mongoose.Types.ObjectId.isValid(faqId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid serviceId or faqId",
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

    const faq = service.faqs.id(faqId);
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not available!",
      });
    }

    faq.deleteOne();
    await service.save();

    return res.status(200).json({
      success: true,
      message: `FAQ deleted successfully from ${modelType}`,
      faqs: service.faqs,
    });
  } catch (error) {
    console.error("Delete FAQ error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
