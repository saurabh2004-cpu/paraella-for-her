import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import serviceModel from "../models/serviceModel.js";
import { uploadImage } from "../utils/uploadImage.js";
import { safeJSON } from "../utils/safeJson.js";
import subserviceModel from "../models/subserviceModel.js";
import { generateSlug } from "../utils/generateSlug.js";

// Create a service
// export const createService = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { name, description, overview } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];

//     if (!name || !description || !image || !bgImage || !overview) {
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

//     const parsedOverview = safeJSON(overview);

//     if (!Array.isArray(parsedOverview)) {
//       throw new Error("Overview must be an array");
//     }

//     if (parsedOverview.length > 4) {
//       return res.status(400).json({
//         success: false,
//         message: "Maximum 4 overview paragraphs allowed",
//       });
//     }

//     // CONVERT STRINGS → OBJECTS
//     const formattedOverview = parsedOverview.map((item) => ({
//       paragraph: item,
//     }));

//     const imageData = await uploadImage(image, "services");
//     uploadedCloudinaryIds.push(imageData.publicId);

//     const bgImageData = await uploadImage(bgImage, "services");
//     uploadedCloudinaryIds.push(bgImageData.publicId);

//     const service = await serviceModel.create({
//       name,
//       description,
//       overview: formattedOverview,
//       image: imageData,
//       bgImage: bgImageData,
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
// export const createService = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { name, description, overview, whyNeeded } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     // ---------- REQUIRED ----------
//     if (!name || !description || !overview || !image || !bgImage) {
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

//     // ---------- OVERVIEW ----------
//     const parsedOverview = safeJSON(overview);

//     if (!Array.isArray(parsedOverview)) {
//       return res.status(400).json({
//         success: false,
//         message: "Overview must be an array",
//       });
//     }

//     if (parsedOverview.length === 0 || parsedOverview.length > 4) {
//       return res.status(400).json({
//         success: false,
//         message: "Overview must have 1–4 paragraphs",
//       });
//     }

//     const formattedOverview = parsedOverview.map((p) => ({
//       paragraph: p.trim(),
//     }));

//     // ---------- IMAGES ----------
//     const imageData = await uploadImage(image, "services");
//     uploadedCloudinaryIds.push(imageData.publicId);

//     const bgImageData = await uploadImage(bgImage, "services");
//     uploadedCloudinaryIds.push(bgImageData.publicId);

//     // ---------- OPTIONAL WHY NEEDED ----------
//     let formattedWhyNeeded = [];
//     let needImageData = null;

//     if (whyNeeded) {
//       const parsedWhyNeeded = JSON.parse(whyNeeded);

//       if (!Array.isArray(parsedWhyNeeded)) {
//         return res.status(400).json({
//           success: false,
//           message: "Why Needed must be an array",
//         });
//       }

//       if (parsedWhyNeeded.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Needed points allowed",
//         });
//       }

//       const seenTexts = new Set();

//       formattedWhyNeeded = parsedWhyNeeded.map((text) => {
//         const trimmed = text.trim();
//         const normalized = trimmed.toLowerCase();

//         if (seenTexts.has(normalized)) {
//           throw new Error(`Duplicate Why Needed: ${trimmed}`);
//         }

//         seenTexts.add(normalized);

//         return { text: trimmed };
//       });
//     }

//     if (needImage) {
//       needImageData = await uploadImage(needImage, "services");
//       uploadedCloudinaryIds.push(needImageData.publicId);
//     }

//     // ---------- CREATE ----------
//     const service = await serviceModel.create({
//       name,
//       description,
//       overview: formattedOverview,
//       image: imageData,
//       bgImage: bgImageData,
//       ...(formattedWhyNeeded.length && { whyNeeded: formattedWhyNeeded }),
//       ...(needImageData && { needImage: needImageData }),
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Service created successfully",
//       service,
//     });
//   } catch (error) {
//     console.error("Create service error:", error.message);

//     // rollback cloudinary uploads
//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// export const createService = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { name, description, overview, whyNeeded, whyDone } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     // ---------- REQUIRED ----------
//     if (!name || !description || !overview || !image || !bgImage) {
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

//     // ---------- OVERVIEW ----------
//     const parsedOverview = safeJSON(overview);

//     if (
//       !Array.isArray(parsedOverview) ||
//       parsedOverview.length === 0 ||
//       parsedOverview.length > 4
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Overview must be an array with 1–4 paragraphs",
//       });
//     }

//     const formattedOverview = parsedOverview.map((p) => ({
//       paragraph: p.trim(),
//     }));

//     // ---------- IMAGES ----------
//     const imageData = await uploadImage(image, "services");
//     uploadedCloudinaryIds.push(imageData.publicId);

//     const bgImageData = await uploadImage(bgImage, "services");
//     uploadedCloudinaryIds.push(bgImageData.publicId);

//     // ---------- OPTIONAL WHY NEEDED ----------
//     const formatPoints = (rawArray, fieldName) => {
//       if (!Array.isArray(rawArray)) {
//         throw new Error(`${fieldName} must be an array`);
//       }

//       if (rawArray.length > 10) {
//         throw new Error(`Maximum 10 ${fieldName} points allowed`);
//       }

//       const seen = new Set();

//       return rawArray.map((text) => {
//         const trimmed = text.trim();
//         const normalized = trimmed.toLowerCase();

//         if (seen.has(normalized)) {
//           throw new Error(`Duplicate ${fieldName}: ${trimmed}`);
//         }

//         seen.add(normalized);
//         return { text: trimmed };
//       });
//     };

//     let formattedWhyNeeded = [];
//     let formattedWhyDone = [];

//     if (whyNeeded) {
//       const parsedWhyNeeded = safeJSON(whyNeeded);
//       formattedWhyNeeded = formatPoints(parsedWhyNeeded, "Why Needed");
//     }

//     if (whyDone) {
//       const parsedWhyDone = safeJSON(whyDone);
//       formattedWhyDone = formatPoints(parsedWhyDone, "Why Done");
//     }

//     // ---------- OPTIONAL NEED IMAGE ----------
//     let needImageData = null;
//     if (needImage) {
//       needImageData = await uploadImage(needImage, "services");
//       uploadedCloudinaryIds.push(needImageData.publicId);
//     }

//     // ---------- CREATE ----------
//     const service = await serviceModel.create({
//       name,
//       description,
//       overview: formattedOverview,
//       image: imageData,
//       bgImage: bgImageData,
//       ...(formattedWhyNeeded.length && { whyNeeded: formattedWhyNeeded }),
//       ...(formattedWhyDone.length && { whyDone: formattedWhyDone }),
//       ...(needImageData && { needImage: needImageData }),
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Service created successfully",
//       service,
//     });
//   } catch (error) {
//     console.error("Create service error:", error.message);

//     // rollback cloudinary uploads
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
    const { name, description, overview, whyNeeded, whyDone, faqs } = req.body;

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];
    const needImage = req.files?.needImage?.[0];

    // ---------- REQUIRED ----------
    if (!name || !description || !overview || !image || !bgImage) {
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
    //  AUTO-GENERATE SLUG
    const slug = await generateSlug(name);

    // ---------- OVERVIEW ----------
    const parsedOverview = safeJSON(overview);

    if (
      !Array.isArray(parsedOverview) ||
      parsedOverview.length === 0 ||
      parsedOverview.length > 4
    ) {
      return res.status(400).json({
        success: false,
        message: "Overview must be an array with 1–4 paragraphs",
      });
    }

    const formattedOverview = parsedOverview.map((p) => ({
      paragraph: p.trim(),
    }));

    // ---------- IMAGES ----------
    const imageData = await uploadImage(image, "services");
    uploadedCloudinaryIds.push(imageData.publicId);

    const bgImageData = await uploadImage(bgImage, "services");
    uploadedCloudinaryIds.push(bgImageData.publicId);

    // ---------- WHY NEEDED / WHY DONE ----------
    const formatPoints = (rawArray, fieldName) => {
      if (!Array.isArray(rawArray)) {
        throw new Error(`${fieldName} must be an array`);
      }

      if (rawArray.length > 10) {
        throw new Error(`Maximum 10 ${fieldName} points allowed`);
      }

      const seen = new Set();

      return rawArray.map((text) => {
        const trimmed = text.trim();
        const normalized = trimmed.toLowerCase();

        if (seen.has(normalized)) {
          throw new Error(`Duplicate ${fieldName}: ${trimmed}`);
        }

        seen.add(normalized);
        return { text: trimmed };
      });
    };

    let formattedWhyNeeded = [];
    let formattedWhyDone = [];

    if (whyNeeded) {
      const parsedWhyNeeded = safeJSON(whyNeeded);
      formattedWhyNeeded = formatPoints(parsedWhyNeeded, "Why Needed");
    }

    if (whyDone) {
      const parsedWhyDone = safeJSON(whyDone);
      formattedWhyDone = formatPoints(parsedWhyDone, "Why Done");
    }

    // ---------- FAQs (OPTIONAL – MERGED LOGIC) ----------
    let formattedFaqs = [];

    if (faqs) {
      const parsedFaqs = safeJSON(faqs);

      if (!Array.isArray(parsedFaqs)) {
        throw new Error("FAQs must be an array");
      }

      if (parsedFaqs.length > 10) {
        throw new Error("Maximum 10 FAQs allowed");
      }

      const questionSet = new Set();

      formattedFaqs = parsedFaqs.map((f) => {
        if (!f.question || !f.answer) {
          throw new Error("Each FAQ must have a question and answer");
        }

        const q = f.question.trim();
        const a = f.answer.trim();
        const normalizedQ = q.toLowerCase();

        if (questionSet.has(normalizedQ)) {
          throw new Error(`Duplicate FAQ question: ${q}`);
        }

        questionSet.add(normalizedQ);

        return {
          question: q,
          answer: a,
        };
      });
    }

    // ---------- OPTIONAL NEED IMAGE ----------
    let needImageData = null;
    if (needImage) {
      needImageData = await uploadImage(needImage, "services");
      uploadedCloudinaryIds.push(needImageData.publicId);
    }

    // ---------- CREATE ----------
    const service = await serviceModel.create({
      name,
      slug,
      description,
      overview: formattedOverview,
      image: imageData,
      bgImage: bgImageData,
      ...(formattedWhyNeeded.length && { whyNeeded: formattedWhyNeeded }),
      ...(formattedWhyDone.length && { whyDone: formattedWhyDone }),
      ...(formattedFaqs.length && { faqs: formattedFaqs }), // ✅ merged
      ...(needImageData && { needImage: needImageData }),
    });

    return res.status(201).json({
      success: true,
      message: "Service created successfully",
      service,
    });
  } catch (error) {
    console.error("Create service error:", error.message);

    // rollback cloudinary uploads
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

// Get services with subservices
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

// Get a single service with its subservices
export const getSingleServiceWithSubservices = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const services = await serviceModel.aggregate([
      {
        $match: { _id: new mongoose.Types.ObjectId(serviceId) },
      },
      {
        $lookup: {
          from: "subservices",
          localField: "_id",
          foreignField: "mainService",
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
      service: services[0],
    });
  } catch (error) {
    console.error("Get single service error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getServiceFullDetails = async (req, res) => {
  try {
    const { slug } = req.params;

    const service = await serviceModel.aggregate([
      {
        $match: { slug }, // only match SERVICE by slug
      },
      {
        $lookup: {
          from: "subservices",
          localField: "_id",
          foreignField: "mainService", // link by service _id
          as: "subservices",
        },
      },
    ]);

    if (!service || service.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.status(200).json({
      success: true,
      service: service[0], // includes subservices array
    });
  } catch (error) {
    console.error("Get service error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get a single service either from serviceModel or from subserviceModel
export const getServiceOrSubservice = async (req, res) => {
  try {
    const { serviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID",
      });
    }

    const objectId = new mongoose.Types.ObjectId(serviceId);

    const service = await serviceModel.aggregate([
      { $match: { _id: objectId } },
      {
        $lookup: {
          from: "subservices",
          localField: "_id",
          foreignField: "mainService",
          as: "subservices",
        },
      },
    ]);

    if (service.length > 0) {
      return res.status(200).json({
        success: true,
        type: "service",
        service: service[0],
      });
    }

    const subservice = await subserviceModel
      .findById(objectId)
      .populate("mainService", "title slug")
      .lean();

    if (subservice) {
      return res.status(200).json({
        success: true,
        type: "subservice",
        service: subservice,
      });
    }

    return res.status(404).json({
      success: false,
      message: "Service not found",
    });
  } catch (error) {
    console.error("Get service error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update a service
// export const updateService = async (req, res) => {
//   try {
//     const { serviceId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(serviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid service ID",
//       });
//     }

//     const service = await serviceModel.findById(serviceId);
//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     const { name, description, overview } = req.body;

//     if (name && name !== service.name) {
//       const exists = await serviceModel.findOne({ name });
//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Service name already exists",
//         });
//       }
//       service.name = name;
//     }

//     if (description !== undefined) service.description = description;
//     if (overview !== undefined) {
//       const parsedOverview = safeJSON(overview)
//         .map((item) => item.trim())
//         .filter(Boolean);

//       if (parsedOverview.length === 0) {
//         return res.status(400).json({
//           success: false,
//           message: "At least one overview paragraph is required",
//         });
//       }

//       if (parsedOverview.length > 4) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 4 overview paragraphs allowed",
//         });
//       }

//       service.overview = parsedOverview.map((item) => ({
//         paragraph: item,
//       }));
//     }

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];

//     if (image) {
//       await cloudinary.uploader.destroy(service.image.publicId);
//       service.image = await uploadImage(image, "services");
//     }

//     if (bgImage) {
//       await cloudinary.uploader.destroy(service.bgImage.publicId);
//       service.bgImage = await uploadImage(bgImage, "services");
//     }

//     const updatedService = await service.save();

//     return res.status(200).json({
//       success: true,
//       message: "Service updated successfully",
//       service: updatedService,
//     });
//   } catch (error) {
//     console.error("Update service error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// export const updateService = async (req, res) => {
//   try {
//     const { serviceId } = req.params;
//     const {
//       name,
//       description,
//       overview,
//       whyNeeded,
//       whyDeletedIds,
//       whyDone,
//       whyDoneDeletedIds,
//     } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(serviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid service ID",
//       });
//     }

//     const service = await serviceModel.findById(serviceId);
//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     // ---------- BASIC UPDATE ----------
//     if (name && name !== service.name) {
//       const exists = await serviceModel.findOne({ name });
//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Service name already exists",
//         });
//       }
//       service.name = name;
//     }

//     if (description !== undefined) service.description = description;

//     if (overview !== undefined) {
//       const parsedOverview = safeJSON(overview)
//         .map((item) => item.trim())
//         .filter(Boolean);

//       if (parsedOverview.length === 0 || parsedOverview.length > 4) {
//         return res.status(400).json({
//           success: false,
//           message: "Overview must have 1–4 paragraphs",
//         });
//       }

//       service.overview = parsedOverview.map((p) => ({
//         paragraph: p,
//       }));
//     }

//     // ---------- OPTIONAL WHY NEEDED ----------
//     if (whyDeletedIds) {
//       const deletedIds = JSON.parse(whyDeletedIds);
//       service.whyNeeded = service.whyNeeded.filter(
//         (w) => !deletedIds.includes(w._id.toString())
//       );
//     }

//     if (whyNeeded) {
//       const parsedWhyNeeded = JSON.parse(whyNeeded);

//       if (!Array.isArray(parsedWhyNeeded)) {
//         return res.status(400).json({
//           success: false,
//           message: "Why Needed must be an array",
//         });
//       }

//       // create a dynamic set from current DB values
//       const textSet = new Set(
//         service.whyNeeded.map((w) => w.text.trim().toLowerCase())
//       );

//       for (const item of parsedWhyNeeded) {
//         const normalized = item.text.trim().toLowerCase();

//         // ---------- UPDATE EXISTING ----------
//         if (item._id) {
//           const existing = service.whyNeeded.id(item._id);
//           if (!existing) continue;

//           const oldNormalized = existing.text.trim().toLowerCase();

//           // remove old value before updating
//           textSet.delete(oldNormalized);

//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Needed: ${item.text}`,
//             });
//           }

//           existing.text = item.text.trim();
//           textSet.add(normalized);
//         }

//         // ---------- ADD NEW ----------
//         else {
//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Needed: ${item.text}`,
//             });
//           }

//           service.whyNeeded.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (service.whyNeeded.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Needed points allowed",
//         });
//       }
//     }

//     // ---------- OPTIONAL WHY DONE ----------
//     if (whyDoneDeletedIds) {
//       const deletedIds = JSON.parse(whyDoneDeletedIds);
//       service.whyDone = service.whyDone?.filter(
//         (w) => !deletedIds.includes(w._id.toString())
//       );
//     }

//     if (whyDone) {
//       const parsedWhyDone = JSON.parse(whyDone);

//       if (!Array.isArray(parsedWhyDone)) {
//         return res.status(400).json({
//           success: false,
//           message: "Why Done must be an array",
//         });
//       }

//       service.whyDone = service.whyDone || [];

//       const textSet = new Set(
//         service.whyDone.map((w) => w.text.trim().toLowerCase())
//       );

//       for (const item of parsedWhyDone) {
//         const normalized = item.text.trim().toLowerCase();

//         // ---------- UPDATE EXISTING ----------
//         if (item._id) {
//           const existing = service.whyDone.id(item._id);
//           if (!existing) continue;

//           const oldNormalized = existing.text.trim().toLowerCase();
//           textSet.delete(oldNormalized);

//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Done: ${item.text}`,
//             });
//           }

//           existing.text = item.text.trim();
//           textSet.add(normalized);
//         }

//         // ---------- ADD NEW ----------
//         else {
//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Done: ${item.text}`,
//             });
//           }

//           service.whyDone.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (service.whyDone.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Done points allowed",
//         });
//       }
//     }

//     // ---------- IMAGES ----------
//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     if (image) {
//       await cloudinary.uploader.destroy(service.image.publicId);
//       service.image = await uploadImage(image, "services");
//     }

//     if (bgImage) {
//       await cloudinary.uploader.destroy(service.bgImage.publicId);
//       service.bgImage = await uploadImage(bgImage, "services");
//     }

//     if (needImage) {
//       if (service.needImage?.publicId) {
//         await cloudinary.uploader.destroy(service.needImage.publicId);
//       }
//       service.needImage = await uploadImage(needImage, "services");
//     }

//     const updatedService = await service.save();

//     return res.status(200).json({
//       success: true,
//       message: "Service updated successfully",
//       service: updatedService,
//     });
//   } catch (error) {
//     console.error("Update service error:", error.message);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const updateService = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const {
      name,
      description,
      overview,
      whyNeeded, // array of strings
      whyDone, // array of strings
      faqs,
    } = req.body;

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

    /* ================= BASIC ================= */
    if (name && name !== service.name) {
      const exists = await serviceModel.findOne({
        name,
        _id: { $ne: service._id },
      });

      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Service name already exists",
        });
      }

      service.name = name;
      service.slug = await generateSlug(name, service._id);
    }

    if (description !== undefined) {
      service.description = description;
    }

    if (overview !== undefined) {
      const parsed = safeJSON(overview)
        .map((p) => p.trim())
        .filter(Boolean);

      if (parsed.length < 1 || parsed.length > 4) {
        return res.status(400).json({
          success: false,
          message: "Overview must have 1–4 paragraphs",
        });
      }

      service.overview = parsed.map((p) => ({ paragraph: p }));
    }

    /* ================= WHY NEEDED ================= */
    if (whyNeeded !== undefined) {
      const parsed = safeJSON(whyNeeded);

      if (!Array.isArray(parsed)) {
        return res.status(400).json({
          success: false,
          message: "Why Needed must be an array",
        });
      }

      if (parsed.length > 10) {
        return res.status(400).json({
          success: false,
          message: "Maximum 10 Why Needed points allowed",
        });
      }

      const seen = new Set();
      service.whyNeeded = [];

      for (const text of parsed) {
        const trimmed = text.trim();
        if (!trimmed) continue;

        const key = trimmed.toLowerCase();
        if (seen.has(key)) {
          return res.status(409).json({
            success: false,
            message: `Duplicate Why Needed: ${trimmed}`,
          });
        }

        seen.add(key);
        service.whyNeeded.push({ text: trimmed });
      }
    }

    /* ================= WHY DONE ================= */
    if (whyDone !== undefined) {
      const parsed = safeJSON(whyDone);

      if (!Array.isArray(parsed)) {
        return res.status(400).json({
          success: false,
          message: "Why Done must be an array",
        });
      }

      if (parsed.length > 10) {
        return res.status(400).json({
          success: false,
          message: "Maximum 10 Why Done points allowed",
        });
      }

      const seen = new Set();
      service.whyDone = [];

      for (const text of parsed) {
        const trimmed = text.trim();
        if (!trimmed) continue;

        const key = trimmed.toLowerCase();
        if (seen.has(key)) {
          return res.status(409).json({
            success: false,
            message: `Duplicate Why Done: ${trimmed}`,
          });
        }

        seen.add(key);
        service.whyDone.push({ text: trimmed });
      }
    }

    /* ================= FAQs ================= */
    if (faqs !== undefined) {
      const parsed = safeJSON(faqs);

      if (!Array.isArray(parsed)) {
        return res.status(400).json({
          success: false,
          message: "FAQs must be an array",
        });
      }

      if (parsed.length > 4) {
        return res.status(400).json({
          success: false,
          message: "Maximum 4 FAQs allowed",
        });
      }

      const seen = new Set();
      service.faqs = [];

      for (const f of parsed) {
        const q = f.question.trim();
        const a = f.answer.trim();
        const key = q.toLowerCase();

        if (seen.has(key)) {
          return res.status(409).json({
            success: false,
            message: `Duplicate FAQ: ${q}`,
          });
        }

        seen.add(key);
        service.faqs.push({ question: q, answer: a });
      }
    }

    /* ================= IMAGES ================= */
    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];
    const needImage = req.files?.needImage?.[0];

    if (image) {
      await cloudinary.uploader.destroy(service.image.publicId);
      service.image = await uploadImage(image, "services");
    }

    if (bgImage) {
      await cloudinary.uploader.destroy(service.bgImage.publicId);
      service.bgImage = await uploadImage(bgImage, "services");
    }

    if (needImage) {
      if (service.needImage?.publicId) {
        await cloudinary.uploader.destroy(service.needImage.publicId);
      }
      service.needImage = await uploadImage(needImage, "services");
    }

    await service.save();

    return res.status(200).json({
      success: true,
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    console.error("Update service error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// export const updateService = async (req, res) => {
//   try {
//     const { serviceId } = req.params;
//     const {
//       name,
//       description,
//       overview,
//       whyNeeded,
//       whyDeletedIds,
//       whyDone,
//       whyDoneDeletedIds,
//       faqs,
//       faqDeletedIds,
//     } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(serviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid service ID",
//       });
//     }

//     const service = await serviceModel.findById(serviceId);
//     if (!service) {
//       return res.status(404).json({
//         success: false,
//         message: "Service not found",
//       });
//     }

//     /* ================= BASIC UPDATE ================= */
//     if (name && name !== service.name) {
//       const exists = await serviceModel.findOne({
//         name,
//         _id: { $ne: service._id },
//       });

//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Service name already exists",
//         });
//       }

//       service.name = name;

//       // AUTO-REGENERATE SLUG (SAFE)
//       service.slug = await generateSlug(name, service._id);
//     }

//     if (description !== undefined) {
//       service.description = description;
//     }

//     if (overview !== undefined) {
//       const parsedOverview = safeJSON(overview)
//         .map((p) => p.trim())
//         .filter(Boolean);

//       if (parsedOverview.length === 0 || parsedOverview.length > 4) {
//         return res.status(400).json({
//           success: false,
//           message: "Overview must have 1–4 paragraphs",
//         });
//       }

//       service.overview = parsedOverview.map((p) => ({ paragraph: p }));
//     }

//     /* ================= WHY NEEDED ================= */

//     if (whyDeletedIds) {
//       const deletedIds = JSON.parse(whyDeletedIds);
//       service.whyNeeded = service.whyNeeded.filter(
//         (w) => !deletedIds.includes(w._id.toString()),
//       );
//     }

//     if (whyNeeded) {
//       const parsedWhyNeeded = JSON.parse(whyNeeded);
//       if (!Array.isArray(parsedWhyNeeded)) {
//         return res.status(400).json({
//           success: false,
//           message: "Why Needed must be an array",
//         });
//       }

//       const textSet = new Set(
//         service.whyNeeded.map((w) => w.text.trim().toLowerCase()),
//       );

//       for (const item of parsedWhyNeeded) {
//         const normalized = item.text.trim().toLowerCase();

//         if (item._id) {
//           const existing = service.whyNeeded.id(item._id);
//           if (!existing) continue;

//           textSet.delete(existing.text.trim().toLowerCase());

//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Needed: ${item.text}`,
//             });
//           }

//           existing.text = item.text.trim();
//           textSet.add(normalized);
//         } else {
//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Needed: ${item.text}`,
//             });
//           }

//           service.whyNeeded.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (service.whyNeeded.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Needed points allowed",
//         });
//       }
//     }

//     /* ================= WHY DONE ================= */

//     if (whyDoneDeletedIds) {
//       const deletedIds = JSON.parse(whyDoneDeletedIds);
//       service.whyDone = service.whyDone?.filter(
//         (w) => !deletedIds.includes(w._id.toString()),
//       );
//     }

//     if (whyDone) {
//       const parsedWhyDone = JSON.parse(whyDone);
//       if (!Array.isArray(parsedWhyDone)) {
//         return res.status(400).json({
//           success: false,
//           message: "Why Done must be an array",
//         });
//       }

//       service.whyDone = service.whyDone || [];

//       const textSet = new Set(
//         service.whyDone.map((w) => w.text.trim().toLowerCase()),
//       );

//       for (const item of parsedWhyDone) {
//         const normalized = item.text.trim().toLowerCase();

//         if (item._id) {
//           const existing = service.whyDone.id(item._id);
//           if (!existing) continue;

//           textSet.delete(existing.text.trim().toLowerCase());

//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Done: ${item.text}`,
//             });
//           }

//           existing.text = item.text.trim();
//           textSet.add(normalized);
//         } else {
//           if (textSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate Why Done: ${item.text}`,
//             });
//           }

//           service.whyDone.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (service.whyDone.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Done points allowed",
//         });
//       }
//     }

//     /* ================= FAQs (MERGED UPDATE LOGIC) ================= */

//     service.faqs = service.faqs || [];

//     if (faqDeletedIds) {
//       const deletedIds = JSON.parse(faqDeletedIds);
//       service.faqs = service.faqs.filter(
//         (f) => !deletedIds.includes(f._id.toString()),
//       );
//     }

//     if (faqs) {
//       const parsedFaqs = safeJSON(faqs);
//       if (!Array.isArray(parsedFaqs)) {
//         return res.status(400).json({
//           success: false,
//           message: "FAQs must be an array",
//         });
//       }

//       const questionSet = new Set(
//         service.faqs.map((f) => f.question.trim().toLowerCase()),
//       );

//       for (const f of parsedFaqs) {
//         if (!f.question || !f.answer) continue;

//         const normalized = f.question.trim().toLowerCase();

//         if (f._id) {
//           const existing = service.faqs.id(f._id);
//           if (!existing) continue;

//           questionSet.delete(existing.question.trim().toLowerCase());

//           if (questionSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate FAQ: ${f.question}`,
//             });
//           }

//           existing.question = f.question.trim();
//           existing.answer = f.answer.trim();
//           questionSet.add(normalized);
//         } else {
//           if (questionSet.has(normalized)) {
//             return res.status(409).json({
//               success: false,
//               message: `Duplicate FAQ: ${f.question}`,
//             });
//           }

//           service.faqs.push({
//             question: f.question.trim(),
//             answer: f.answer.trim(),
//           });

//           questionSet.add(normalized);
//         }
//       }

//       if (service.faqs.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 FAQs allowed",
//         });
//       }
//     }

//     /* ================= IMAGES ================= */

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     if (image) {
//       await cloudinary.uploader.destroy(service.image.publicId);
//       service.image = await uploadImage(image, "services");
//     }

//     if (bgImage) {
//       await cloudinary.uploader.destroy(service.bgImage.publicId);
//       service.bgImage = await uploadImage(bgImage, "services");
//     }

//     if (needImage) {
//       if (service.needImage?.publicId) {
//         await cloudinary.uploader.destroy(service.needImage.publicId);
//       }
//       service.needImage = await uploadImage(needImage, "services");
//     }

//     const updatedService = await service.save();

//     return res.status(200).json({
//       success: true,
//       message: "Service updated successfully",
//       service: updatedService,
//     });
//   } catch (error) {
//     console.error("Update service error:", error.message);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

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
