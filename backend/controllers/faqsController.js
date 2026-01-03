import mongoose from "mongoose";
import serviceModel from "../models/serviceModel.js";
import subserviceModel from "../models/subserviceModel.js";

// Add FAQs
// export const addFaqs = async (req, res) => {
//   try {
//     const { question, answer, serviceId } = req.body;

//     if (!question || !answer || !serviceId) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required!",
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

//     const exists = service.faqs.some(
//       (f) => f.question.toLowerCase() === question.toLowerCase()
//     );

//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: "This question already exists",
//       });
//     }

//     if (service.faqs.length >= 4) {
//       return res.status(400).json({
//         success: false,
//         message: "Maximum 4 FAQs are allowed",
//       });
//     }

//     service.faqs.push({
//       question: question.trim(),
//       answer: answer.trim(),
//     });

//     await service.save({ validateBeforeSave: false });

//     return res.status(201).json({
//       success: true,
//       message: `FAQ added successfully to ${modelType}`,
//       faqs: service.faqs,
//     });
//   } catch (error) {
//     console.error("Add FAQs error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// export const addFaqs = async (req, res) => {
//   try {
//     const { serviceId, faqs } = req.body || {};

//     if (!serviceId || !Array.isArray(faqs) || faqs.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "serviceId and faqs array are required!",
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

//     service.faqs = service.faqs || [];

//     if (service.faqs.length + faqs.length > 4) {
//       return res.status(400).json({
//         success: false,
//         message: "Maximum 4 FAQs are allowed",
//       });
//     }

//     const newFaqs = [];

//     for (const faq of faqs) {
//       const { question, answer } = faq || {};

//       if (!question || !answer) {
//         return res.status(400).json({
//           success: false,
//           message: "Each FAQ must have question and answer",
//         });
//       }

//       const exists = service.faqs.some(
//         (f) => f.question.toLowerCase() === question.toLowerCase()
//       );

//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: `Duplicate question found: "${question}"`,
//         });
//       }

//       newFaqs.push({
//         question: question.trim(),
//         answer: answer.trim(),
//       });
//     }

//     service.faqs.push(...newFaqs);

//     await service.save({ validateBeforeSave: false });

//     return res.status(201).json({
//       success: true,
//       message: `FAQs added successfully to ${modelType}`,
//       faqs: service.faqs,
//     });
//   } catch (error) {
//     console.error("Add FAQs error:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const addFaqs = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { whyDone, deletedIds } = req.body;

    if (!Array.isArray(whyDone)) {
      return res.status(400).json({
        success: false,
        message: "whyDone must be an array",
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

    service.whyDone = service.whyDone || [];

    // delete
    if (Array.isArray(deletedIds)) {
      service.whyDone = service.whyDone.filter(
        (w) => !deletedIds.includes(w._id.toString())
      );
    }

    const existingTexts = service.whyDone.map((w) => w.text.toLowerCase());

    for (const w of whyDone) {
      if (!w.text) continue;

      if (w._id) {
        const existing = service.whyDone.id(w._id);
        if (existing) existing.text = w.text.trim();
      } else {
        if (existingTexts.includes(w.text.toLowerCase())) {
          return res.status(409).json({
            success: false,
            message: `Duplicate WhyDone: ${w.text}`,
          });
        }
        service.whyDone.push({ text: w.text.trim() });
      }
    }

    if (service.whyDone.length > 10) {
      return res.status(400).json({
        success: false,
        message: "Maximum 10 points allowed",
      });
    }

    await service.save();

    res.status(200).json({
      success: true,
      message: `WhyDone updated for ${modelType}`,
      whyDone: service.whyDone,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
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

export const bulkUpdateFaqs = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { faqs, deletedIds } = req.body;

    if (!Array.isArray(faqs)) {
      return res.status(400).json({
        success: false,
        message: "faqs must be an array",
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

    // delete
    if (Array.isArray(deletedIds)) {
      service.faqs = service.faqs.filter(
        (f) => !deletedIds.includes(f._id.toString())
      );
    }

    const existingQuestions = service.faqs.map((f) => f.question.toLowerCase());

    for (const f of faqs) {
      if (!f.question || !f.answer) continue;

      if (f._id) {
        const existing = service.faqs.id(f._id);
        if (existing) {
          existing.question = f.question.trim();
          existing.answer = f.answer.trim();
        }
      } else {
        if (existingQuestions.includes(f.question.toLowerCase())) {
          return res.status(409).json({
            success: false,
            message: `Duplicate FAQ: ${f.question}`,
          });
        }
        service.faqs.push({
          question: f.question.trim(),
          answer: f.answer.trim(),
        });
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
      message: `FAQs updated for ${modelType}`,
      faqs: service.faqs,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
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
