import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import subserviceModel from "../models/subserviceModel.js";
import { uploadImage } from "../utils/uploadImage.js";
import { safeJSON } from "../utils/safeJson.js";
import serviceModel from "../models/serviceModel.js";
import { generateSubSlug } from "../utils/generateSlug.js";

// Create a subservice
// export const createSubservice = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { name, description, overview, isSurgical, mainService } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];

//     if (
//       !name ||
//       !description ||
//       !image ||
//       !bgImage ||
//       !overview ||
//       isSurgical === undefined ||
//       !mainService
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields and images must be provided!",
//       });
//     }

//     const exists = await subserviceModel.findOne({ name });
//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: `${name} subservice already exists!`,
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(mainService)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid service ID",
//       });
//     }

//     const existsMain = await serviceModel.findById(mainService);
//     if (!existsMain) {
//       return res.status(404).json({
//         success: false,
//         message: "Main service not found!",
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

//     const formattedOverview = parsedOverview.map((item) => ({
//       paragraph: item,
//     }));

//     const imageData = await uploadImage(image, "services");
//     uploadedCloudinaryIds.push(imageData.publicId);

//     const bgImageData = await uploadImage(bgImage, "services");
//     uploadedCloudinaryIds.push(bgImageData.publicId);

//     const subservice = await subserviceModel.create({
//       name,
//       description,
//       overview: formattedOverview,
//       isSurgical,
//       mainService,
//       image: imageData,
//       bgImage: bgImageData,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Subservice created successfully",
//       subservice,
//     });
//   } catch (error) {
//     console.error("Create subservice error:", error.message);

//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };
// export const createSubservice = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const { name, description, overview, isSurgical, mainService, whyNeeded } =
//       req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     // ---------- REQUIRED ----------
//     if (
//       !name ||
//       !description ||
//       !image ||
//       !bgImage ||
//       !overview ||
//       isSurgical === undefined ||
//       !mainService
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields and images must be provided!",
//       });
//     }

//     const exists = await subserviceModel.findOne({ name });
//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: `${name} subservice already exists!`,
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(mainService)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid service ID",
//       });
//     }

//     const existsMain = await serviceModel.findById(mainService);
//     if (!existsMain) {
//       return res.status(404).json({
//         success: false,
//         message: "Main service not found!",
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
//         message: "Overview must have 1–4 paragraphs",
//       });
//     }

//     const formattedOverview = parsedOverview.map((item) => ({
//       paragraph: item.trim(),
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

//       const textSet = new Set();

//       formattedWhyNeeded = parsedWhyNeeded.map((text) => {
//         const trimmed = text.trim();
//         const normalized = trimmed.toLowerCase();

//         if (textSet.has(normalized)) {
//           throw new Error(`Duplicate Why Needed: ${trimmed}`);
//         }

//         textSet.add(normalized);
//         return { text: trimmed };
//       });
//     }

//     if (needImage) {
//       needImageData = await uploadImage(needImage, "services");
//       uploadedCloudinaryIds.push(needImageData.publicId);
//     }

//     // ---------- CREATE ----------
//     const subservice = await subserviceModel.create({
//       name: name.trim(),
//       description: description.trim(),
//       overview: formattedOverview,
//       isSurgical,
//       mainService,
//       image: imageData,
//       bgImage: bgImageData,
//       ...(formattedWhyNeeded.length && { whyNeeded: formattedWhyNeeded }),
//       ...(needImageData && { needImage: needImageData }),
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Subservice created successfully",
//       subservice,
//     });
//   } catch (error) {
//     console.error("Create subservice error:", error.message);

//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// export const createSubservice = async (req, res) => {
//   const uploadedCloudinaryIds = [];

//   try {
//     const {
//       name,
//       description,
//       overview,
//       isSurgical,
//       mainService,
//       whyNeeded,
//       whyDone, // ✅ added
//     } = req.body;

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     // ---------- REQUIRED ----------
//     if (
//       !name ||
//       !description ||
//       !overview ||
//       !image ||
//       !bgImage ||
//       isSurgical === undefined ||
//       !mainService
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields and images must be provided!",
//       });
//     }

//     const exists = await subserviceModel.findOne({ name });
//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: `${name} subservice already exists!`,
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(mainService)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid service ID",
//       });
//     }

//     const existsMain = await serviceModel.findById(mainService);
//     if (!existsMain) {
//       return res.status(404).json({
//         success: false,
//         message: "Main service not found!",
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

//     // ---------- OPTIONAL WHY HANDLER ----------
//     const formatPoints = (raw, label) => {
//       if (!Array.isArray(raw)) {
//         throw new Error(`${label} must be an array`);
//       }

//       if (raw.length > 10) {
//         throw new Error(`Maximum 10 ${label} points allowed`);
//       }

//       const set = new Set();

//       return raw.map((text) => {
//         const trimmed = text.trim();
//         const normalized = trimmed.toLowerCase();

//         if (set.has(normalized)) {
//           throw new Error(`Duplicate ${label}: ${trimmed}`);
//         }

//         set.add(normalized);
//         return { text: trimmed };
//       });
//     };

//     let formattedWhyNeeded = [];
//     let formattedWhyDone = [];

//     if (whyNeeded) {
//       formattedWhyNeeded = formatPoints(JSON.parse(whyNeeded), "Why Needed");
//     }

//     if (whyDone) {
//       formattedWhyDone = formatPoints(JSON.parse(whyDone), "Why Done");
//     }

//     // ---------- OPTIONAL NEED IMAGE ----------
//     let needImageData = null;
//     if (needImage) {
//       needImageData = await uploadImage(needImage, "services");
//       uploadedCloudinaryIds.push(needImageData.publicId);
//     }

//     // ---------- CREATE ----------
//     const subservice = await subserviceModel.create({
//       name: name.trim(),
//       description: description.trim(),
//       overview: formattedOverview,
//       isSurgical,
//       mainService,
//       image: imageData,
//       bgImage: bgImageData,
//       ...(formattedWhyNeeded.length && { whyNeeded: formattedWhyNeeded }),
//       ...(formattedWhyDone.length && { whyDone: formattedWhyDone }), // ✅ added
//       ...(needImageData && { needImage: needImageData }),
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Subservice created successfully",
//       subservice,
//     });
//   } catch (error) {
//     console.error("Create subservice error:", error.message);

//     for (const publicId of uploadedCloudinaryIds) {
//       await cloudinary.uploader.destroy(publicId);
//     }

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const createSubservice = async (req, res) => {
  const uploadedCloudinaryIds = [];

  try {
    const {
      name,
      description,
      overview,
      isSurgical,
      mainService,
      whyNeeded,
      whyDone,
      faqs,
    } = req.body;

    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];
    const needImage = req.files?.needImage?.[0];

    /* ---------- REQUIRED ---------- */
    if (
      !name ||
      !description ||
      !overview ||
      !image ||
      !bgImage ||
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

    //  AUTO-GENERATE SLUG
    const slug = await generateSubSlug(name);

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

    /* ---------- OVERVIEW ---------- */
    const parsedOverview = safeJSON(overview);

    if (
      !Array.isArray(parsedOverview) ||
      parsedOverview.length === 0 ||
      parsedOverview.length > 4
    ) {
      return res.status(400).json({
        success: false,
        message: "Overview must have 1–4 paragraphs",
      });
    }

    const formattedOverview = parsedOverview.map((p) => ({
      paragraph: p.trim(),
    }));

    /* ---------- IMAGES ---------- */
    const imageData = await uploadImage(image, "services");
    uploadedCloudinaryIds.push(imageData.publicId);

    const bgImageData = await uploadImage(bgImage, "services");
    uploadedCloudinaryIds.push(bgImageData.publicId);

    /* ---------- WHY HANDLER ---------- */
    const formatPoints = (raw, label) => {
      if (!Array.isArray(raw)) {
        throw new Error(`${label} must be an array`);
      }

      if (raw.length > 10) {
        throw new Error(`Maximum 10 ${label} points allowed`);
      }

      const set = new Set();

      return raw.map((text) => {
        const trimmed = text.trim();
        const normalized = trimmed.toLowerCase();

        if (set.has(normalized)) {
          throw new Error(`Duplicate ${label}: ${trimmed}`);
        }

        set.add(normalized);
        return { text: trimmed };
      });
    };

    let formattedWhyNeeded = [];
    let formattedWhyDone = [];

    if (whyNeeded) {
      formattedWhyNeeded = formatPoints(safeJSON(whyNeeded), "Why Needed");
    }

    if (whyDone) {
      formattedWhyDone = formatPoints(safeJSON(whyDone), "Why Done");
    }

    /* ---------- FAQs (MERGED) ---------- */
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
        const normalized = q.toLowerCase();

        if (questionSet.has(normalized)) {
          throw new Error(`Duplicate FAQ question: ${q}`);
        }

        questionSet.add(normalized);

        return { question: q, answer: a };
      });
    }

    /* ---------- OPTIONAL NEED IMAGE ---------- */
    let needImageData = null;
    if (needImage) {
      needImageData = await uploadImage(needImage, "services");
      uploadedCloudinaryIds.push(needImageData.publicId);
    }

    /* ---------- CREATE ---------- */
    const subservice = await subserviceModel.create({
      name: name.trim(),
      slug,
      description: description.trim(),
      overview: formattedOverview,
      isSurgical,
      mainService,
      image: imageData,
      bgImage: bgImageData,
      ...(formattedWhyNeeded.length && { whyNeeded: formattedWhyNeeded }),
      ...(formattedWhyDone.length && { whyDone: formattedWhyDone }),
      ...(formattedFaqs.length && { faqs: formattedFaqs }), // ✅ added
      ...(needImageData && { needImage: needImageData }),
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

    return res.status(500).json({
      success: false,
      message: error.message,
    });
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

export const getSubserviceFullDetails = async (req, res) => {
  try {
    const { slug } = req.params;

    const subservice = await subserviceModel
      .findOne({ slug })
      .populate("mainService", "name slug")
      .lean();

    if (!subservice) {
      return res.status(404).json({
        success: false,
        message: "Subservice not found",
      });
    }

    return res.status(200).json({
      success: true,
      service: subservice,
    });
  } catch (error) {
    console.error("Get subservice error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update a subservice
// export const updateSubservice = async (req, res) => {
//   try {
//     const { subserviceId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid subservice ID",
//       });
//     }

//     const subservice = await subserviceModel.findById(subserviceId);
//     if (!subservice) {
//       return res.status(404).json({
//         success: false,
//         message: "Subservice not found",
//       });
//     }

//     const { name, description, overview, isSurgical, mainService } = req.body;

//     if (name && name !== subservice.name) {
//       const exists = await subserviceModel.findOne({ name });
//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Subservice name already exists",
//         });
//       }
//       subservice.name = name.trim();
//     }

//     if (description !== undefined) {
//       subservice.description = description.trim();
//     }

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

//       subservice.overview = parsedOverview.map((item) => ({
//         paragraph: item,
//       }));
//     }

//     if (isSurgical !== undefined) {
//       subservice.isSurgical = isSurgical === "true" || isSurgical === true;
//     }

//     if (mainService !== undefined) {
//       if (!mongoose.Types.ObjectId.isValid(mainService)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid main service ID",
//         });
//       }

//       const existsMain = await serviceModel.findById(mainService);
//       if (!existsMain) {
//         return res.status(404).json({
//           success: false,
//           message: "Main service not found",
//         });
//       }

//       subservice.mainService = mainService;
//     }

//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];

//     if (image) {
//       await cloudinary.uploader.destroy(subservice.image.publicId);
//       subservice.image = await uploadImage(image, "services");
//     }

//     if (bgImage) {
//       await cloudinary.uploader.destroy(subservice.bgImage.publicId);
//       subservice.bgImage = await uploadImage(bgImage, "services");
//     }

//     const updatedSubservice = await subservice.save();

//     return res.status(200).json({
//       success: true,
//       message: "Subservice updated successfully",
//       subservice: updatedSubservice,
//     });
//   } catch (error) {
//     console.error("Update subservice error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// export const updateSubservice = async (req, res) => {
//   try {
//     const { subserviceId } = req.params;
//     const {
//       name,
//       description,
//       overview,
//       isSurgical,
//       mainService,
//       whyNeeded,
//       whyDeletedIds,
//     } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid subservice ID",
//       });
//     }

//     const subservice = await subserviceModel.findById(subserviceId);
//     if (!subservice) {
//       return res.status(404).json({
//         success: false,
//         message: "Subservice not found",
//       });
//     }

//     // ---------- BASIC UPDATE ----------
//     if (name && name !== subservice.name) {
//       const exists = await subserviceModel.findOne({ name });
//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Subservice name already exists",
//         });
//       }
//       subservice.name = name.trim();
//     }

//     if (description !== undefined) {
//       subservice.description = description.trim();
//     }

//     if (overview !== undefined) {
//       const parsedOverview = safeJSON(overview)
//         .map((o) => o.trim())
//         .filter(Boolean);

//       if (parsedOverview.length === 0 || parsedOverview.length > 4) {
//         return res.status(400).json({
//           success: false,
//           message: "Overview must have 1–4 paragraphs",
//         });
//       }

//       subservice.overview = parsedOverview.map((p) => ({
//         paragraph: p,
//       }));
//     }

//     if (isSurgical !== undefined) {
//       subservice.isSurgical = isSurgical === "true" || isSurgical === true;
//     }

//     if (mainService !== undefined) {
//       if (!mongoose.Types.ObjectId.isValid(mainService)) {
//         return res.status(400).json({
//           success: false,
//           message: "Invalid main service ID",
//         });
//       }

//       const existsMain = await serviceModel.findById(mainService);
//       if (!existsMain) {
//         return res.status(404).json({
//           success: false,
//           message: "Main service not found",
//         });
//       }

//       subservice.mainService = mainService;
//     }

//     // ---------- OPTIONAL WHY NEEDED ----------
//     if (whyDeletedIds) {
//       const deletedIds = JSON.parse(whyDeletedIds);
//       subservice.whyNeeded = subservice.whyNeeded.filter(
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

//       const textSet = new Set(
//         subservice.whyNeeded.map((w) => w.text.trim().toLowerCase())
//       );

//       for (const item of parsedWhyNeeded) {
//         const normalized = item.text.trim().toLowerCase();

//         if (item._id) {
//           const existing = subservice.whyNeeded.id(item._id);
//           if (!existing) continue;

//           const oldNormalized = existing.text.trim().toLowerCase();
//           textSet.delete(oldNormalized);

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

//           subservice.whyNeeded.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (subservice.whyNeeded.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Needed points allowed",
//         });
//       }
//     }

//     // ---------- IMAGES ----------
//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     if (image) {
//       await cloudinary.uploader.destroy(subservice.image.publicId);
//       subservice.image = await uploadImage(image, "services");
//     }

//     if (bgImage) {
//       await cloudinary.uploader.destroy(subservice.bgImage.publicId);
//       subservice.bgImage = await uploadImage(bgImage, "services");
//     }

//     if (needImage) {
//       if (subservice.needImage?.publicId) {
//         await cloudinary.uploader.destroy(subservice.needImage.publicId);
//       }
//       subservice.needImage = await uploadImage(needImage, "services");
//     }

//     const updatedSubservice = await subservice.save();

//     return res.status(200).json({
//       success: true,
//       message: "Subservice updated successfully",
//       subservice: updatedSubservice,
//     });
//   } catch (error) {
//     console.error("Update subservice error:", error.message);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// export const updateSubservice = async (req, res) => {
//   try {
//     const { subserviceId } = req.params;
//     const {
//       name,
//       description,
//       overview,
//       isSurgical,
//       mainService,
//       whyNeeded,
//       whyDeletedIds,
//       whyDone, // ✅ added
//       whyDoneDeletedIds, // ✅ added
//     } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid subservice ID",
//       });
//     }

//     const subservice = await subserviceModel.findById(subserviceId);
//     if (!subservice) {
//       return res.status(404).json({
//         success: false,
//         message: "Subservice not found",
//       });
//     }

//     // ---------- BASIC UPDATE ----------
//     if (name && name !== subservice.name) {
//       const exists = await subserviceModel.findOne({ name });
//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Subservice name already exists",
//         });
//       }
//       subservice.name = name.trim();
//     }

//     if (description !== undefined) subservice.description = description.trim();

//     if (overview !== undefined) {
//       const parsedOverview = safeJSON(overview)
//         .map((o) => o.trim())
//         .filter(Boolean);

//       if (parsedOverview.length === 0 || parsedOverview.length > 4) {
//         return res.status(400).json({
//           success: false,
//           message: "Overview must have 1–4 paragraphs",
//         });
//       }

//       subservice.overview = parsedOverview.map((p) => ({ paragraph: p }));
//     }

//     if (isSurgical !== undefined) {
//       subservice.isSurgical = isSurgical === "true" || isSurgical === true;
//     }

//     // ---------- WHY NEEDED ----------
//     if (whyDeletedIds) {
//       const deletedIds = JSON.parse(whyDeletedIds);
//       subservice.whyNeeded = subservice.whyNeeded.filter(
//         (w) => !deletedIds.includes(w._id.toString())
//       );
//     }

//     if (whyNeeded) {
//       const parsed = JSON.parse(whyNeeded);
//       const textSet = new Set(
//         subservice.whyNeeded.map((w) => w.text.toLowerCase())
//       );

//       for (const item of parsed) {
//         const normalized = item.text.trim().toLowerCase();

//         if (item._id) {
//           const existing = subservice.whyNeeded.id(item._id);
//           if (!existing) continue;

//           textSet.delete(existing.text.toLowerCase());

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
//           subservice.whyNeeded.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (subservice.whyNeeded.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Needed points allowed",
//         });
//       }
//     }

//     // ---------- WHY DONE (NEW) ----------
//     if (whyDoneDeletedIds) {
//       const deletedIds = JSON.parse(whyDoneDeletedIds);
//       subservice.whyDone = subservice.whyDone?.filter(
//         (w) => !deletedIds.includes(w._id.toString())
//       );
//     }

//     if (whyDone) {
//       subservice.whyDone = subservice.whyDone || [];
//       const parsed = JSON.parse(whyDone);

//       const textSet = new Set(
//         subservice.whyDone.map((w) => w.text.toLowerCase())
//       );

//       for (const item of parsed) {
//         const normalized = item.text.trim().toLowerCase();

//         if (item._id) {
//           const existing = subservice.whyDone.id(item._id);
//           if (!existing) continue;

//           textSet.delete(existing.text.toLowerCase());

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

//           subservice.whyDone.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (subservice.whyDone.length > 10) {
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
//       await cloudinary.uploader.destroy(subservice.image.publicId);
//       subservice.image = await uploadImage(image, "services");
//     }

//     if (bgImage) {
//       await cloudinary.uploader.destroy(subservice.bgImage.publicId);
//       subservice.bgImage = await uploadImage(bgImage, "services");
//     }

//     if (needImage) {
//       if (subservice.needImage?.publicId) {
//         await cloudinary.uploader.destroy(subservice.needImage.publicId);
//       }
//       subservice.needImage = await uploadImage(needImage, "services");
//     }

//     const updatedSubservice = await subservice.save();

//     return res.status(200).json({
//       success: true,
//       message: "Subservice updated successfully",
//       subservice: updatedSubservice,
//     });
//   } catch (error) {
//     console.error("Update subservice error:", error.message);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
export const updateSubservice = async (req, res) => {
  try {
    const { subserviceId } = req.params;
    const {
      name,
      description,
      overview,
      isSurgical,
      mainService,
      whyNeeded,
      whyDone,
      faqs,
    } = req.body;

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

    /* ---------- BASIC UPDATE ---------- */
    if (name && name !== subservice.name) {
      const exists = await subserviceModel.findOne({
        name,
        _id: { $ne: subservice._id },
      });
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
        .map((o) => o.trim())
        .filter(Boolean);

      if (parsedOverview.length === 0 || parsedOverview.length > 4) {
        return res.status(400).json({
          success: false,
          message: "Overview must have 1–4 paragraphs",
        });
      }

      subservice.overview = parsedOverview.map((p) => ({ paragraph: p }));
    }

    if (isSurgical !== undefined) {
      subservice.isSurgical = isSurgical === "true" || isSurgical === true;
    }

    /* ---------- WHY NEEDED ---------- */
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
      subservice.whyNeeded = [];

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
        subservice.whyNeeded.push({ text: trimmed });
      }
    }

    /* ---------- WHY DONE ---------- */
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
      subservice.whyDone = [];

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
        subservice.whyDone.push({ text: trimmed });
      }
    }

    /* ---------- FAQs ---------- */
    if (faqs !== undefined) {
      const parsedFaqs = safeJSON(faqs);

      if (!Array.isArray(parsedFaqs)) {
        return res.status(400).json({
          success: false,
          message: "FAQs must be an array",
        });
      }

      if (parsedFaqs.length > 10) {
        return res.status(400).json({
          success: false,
          message: "Maximum 10 FAQs allowed",
        });
      }

      const seen = new Set();
      subservice.faqs = [];

      for (const f of parsedFaqs) {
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
        subservice.faqs.push({ question: q, answer: a });
      }
    }

    /* ---------- IMAGES ---------- */
    const image = req.files?.image?.[0];
    const bgImage = req.files?.bgImage?.[0];
    const needImage = req.files?.needImage?.[0];

    if (image) {
      if (subservice.image?.publicId) {
        await cloudinary.uploader.destroy(subservice.image.publicId);
      }
      subservice.image = await uploadImage(image, "services");
    }

    if (bgImage) {
      if (subservice.bgImage?.publicId) {
        await cloudinary.uploader.destroy(subservice.bgImage.publicId);
      }
      subservice.bgImage = await uploadImage(bgImage, "services");
    }

    if (needImage) {
      if (subservice.needImage?.publicId) {
        await cloudinary.uploader.destroy(subservice.needImage.publicId);
      }
      subservice.needImage = await uploadImage(needImage, "services");
    }

    const updatedSubservice = await subservice.save();

    return res.status(200).json({
      success: true,
      message: "Subservice updated successfully",
      subservice: updatedSubservice,
    });
  } catch (error) {
    console.error("Update subservice error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// export const updateSubservice = async (req, res) => {
//   try {
//     const { subserviceId } = req.params;
//     const {
//       name,
//       description,
//       overview,
//       isSurgical,
//       mainService,
//       whyNeeded,
//       whyDeletedIds,
//       whyDone,
//       whyDoneDeletedIds,
//       faqs,
//       faqDeletedIds,
//     } = req.body;

//     if (!mongoose.Types.ObjectId.isValid(subserviceId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid subservice ID",
//       });
//     }

//     const subservice = await subserviceModel.findById(subserviceId);
//     if (!subservice) {
//       return res.status(404).json({
//         success: false,
//         message: "Subservice not found",
//       });
//     }

//     /* ---------- BASIC UPDATE ---------- */
//     if (name && name !== subservice.name) {
//       const exists = await subserviceModel.findOne({
//         name,
//         _id: { $ne: subservice._id },
//       });
//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Subservice name already exists",
//         });
//       }
//       subservice.name = name.trim();
//     }

//     if (description !== undefined) {
//       subservice.description = description.trim();
//     }

//     if (overview !== undefined) {
//       const parsedOverview = safeJSON(overview)
//         .map((o) => o.trim())
//         .filter(Boolean);

//       if (parsedOverview.length === 0 || parsedOverview.length > 4) {
//         return res.status(400).json({
//           success: false,
//           message: "Overview must have 1–4 paragraphs",
//         });
//       }

//       subservice.overview = parsedOverview.map((p) => ({
//         paragraph: p,
//       }));
//     }

//     if (isSurgical !== undefined) {
//       subservice.isSurgical = isSurgical === "true" || isSurgical === true;
//     }

//     /* ---------- WHY NEEDED ---------- */
//     if (whyDeletedIds) {
//       const deletedIds = JSON.parse(whyDeletedIds);
//       subservice.whyNeeded = subservice.whyNeeded.filter(
//         (w) => !deletedIds.includes(w._id.toString()),
//       );
//     }

//     if (whyNeeded) {
//       const parsed = JSON.parse(whyNeeded);

//       const textSet = new Set(
//         subservice.whyNeeded.map((w) => w.text.toLowerCase()),
//       );

//       for (const item of parsed) {
//         const normalized = item.text.trim().toLowerCase();

//         if (item._id) {
//           const existing = subservice.whyNeeded.id(item._id);
//           if (!existing) continue;

//           textSet.delete(existing.text.toLowerCase());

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

//           subservice.whyNeeded.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (subservice.whyNeeded.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Needed points allowed",
//         });
//       }
//     }

//     /* ---------- WHY DONE ---------- */
//     if (whyDoneDeletedIds) {
//       const deletedIds = JSON.parse(whyDoneDeletedIds);
//       subservice.whyDone = subservice.whyDone?.filter(
//         (w) => !deletedIds.includes(w._id.toString()),
//       );
//     }

//     if (whyDone) {
//       subservice.whyDone = subservice.whyDone || [];
//       const parsed = JSON.parse(whyDone);

//       const textSet = new Set(
//         subservice.whyDone.map((w) => w.text.toLowerCase()),
//       );

//       for (const item of parsed) {
//         const normalized = item.text.trim().toLowerCase();

//         if (item._id) {
//           const existing = subservice.whyDone.id(item._id);
//           if (!existing) continue;

//           textSet.delete(existing.text.toLowerCase());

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

//           subservice.whyDone.push({ text: item.text.trim() });
//           textSet.add(normalized);
//         }
//       }

//       if (subservice.whyDone.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 Why Done points allowed",
//         });
//       }
//     }

//     /* ---------- FAQs (MERGED) ---------- */
//     subservice.faqs = subservice.faqs || [];

//     if (faqDeletedIds) {
//       const deletedIds = JSON.parse(faqDeletedIds);
//       subservice.faqs = subservice.faqs.filter(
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
//         subservice.faqs.map((f) => f.question.toLowerCase()),
//       );

//       for (const f of parsedFaqs) {
//         if (!f.question || !f.answer) continue;

//         const normalized = f.question.trim().toLowerCase();

//         if (f._id) {
//           const existing = subservice.faqs.id(f._id);
//           if (!existing) continue;

//           questionSet.delete(existing.question.toLowerCase());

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

//           subservice.faqs.push({
//             question: f.question.trim(),
//             answer: f.answer.trim(),
//           });

//           questionSet.add(normalized);
//         }
//       }

//       if (subservice.faqs.length > 10) {
//         return res.status(400).json({
//           success: false,
//           message: "Maximum 10 FAQs allowed",
//         });
//       }
//     }

//     /* ---------- IMAGES ---------- */
//     const image = req.files?.image?.[0];
//     const bgImage = req.files?.bgImage?.[0];
//     const needImage = req.files?.needImage?.[0];

//     if (image) {
//       await cloudinary.uploader.destroy(subservice.image.publicId);
//       subservice.image = await uploadImage(image, "services");
//     }

//     if (bgImage) {
//       await cloudinary.uploader.destroy(subservice.bgImage.publicId);
//       subservice.bgImage = await uploadImage(bgImage, "services");
//     }

//     if (needImage) {
//       if (subservice.needImage?.publicId) {
//         await cloudinary.uploader.destroy(subservice.needImage.publicId);
//       }
//       subservice.needImage = await uploadImage(needImage, "services");
//     }

//     const updatedSubservice = await subservice.save();

//     return res.status(200).json({
//       success: true,
//       message: "Subservice updated successfully",
//       subservice: updatedSubservice,
//     });
//   } catch (error) {
//     console.error("Update subservice error:", error.message);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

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
