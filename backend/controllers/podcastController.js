import mongoose from "mongoose";
import podcastModel from "../models/podcastModel.js";

// Add a podcast
// export const addPodcast = async (req, res) => {
//   try {
//     const { name, source } = req.body;

//     if (!name || !source) {
//       return res.status(400).json({
//         success: false,
//         message: "All required fields must be provided!",
//       });
//     }

//     const exists = await podcastModel.findOne({ name });
//     if (exists) {
//       return res.status(409).json({
//         success: false,
//         message: `${name} podcast already exists!`,
//       });
//     }

//     const podcast = await podcastModel.create({
//       name,
//       source,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Podcast added successfully",
//       podcast,
//     });
//   } catch (error) {
//     console.error("Add podcast error:", error.message);
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// Add a podcast
export const addPodcast = async (req, res) => {
  try {
    let { name, source } = req.body;

    name = name?.trim();
    source = source?.trim();

    if (!name || !source) {
      return res.status(400).json({
        success: false,
        message: "Name and source are required",
      });
    }

    const exists = await podcastModel.findOne({ name });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Podcast already exists",
      });
    }

    const podcast = await podcastModel.create({ name, source });

    return res.status(201).json({
      success: true,
      message: "Podcast added successfully",
      podcast,
    });
  } catch (error) {
    console.error("Add podcast error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all podcast
export const getAllPodcast = async (req, res) => {
  try {
    const podcast = await podcastModel.find();

    res.status(200).json({
      success: true,
      count: podcast.length,
      podcast,
    });
  } catch (error) {
    console.error("Get all podcast error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get a single podcast
export const getPodcast = async (req, res) => {
  try {
    const { podcastId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(podcastId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid podcast ID",
      });
    }

    const podcast = await podcastModel.findById(podcastId).lean();
    if (!podcast) {
      return res.status(404).json({
        success: false,
        message: "Podcast not found",
      });
    }

    res.status(200).json({
      success: true,
      podcast,
    });
  } catch (error) {
    console.error("Get single podcast error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update a podcast
// export const updatePodcast = async (req, res) => {
//   try {
//     const { podcastId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(podcastId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid podcast ID",
//       });
//     }

//     const podcast = await podcastModel.findById(podcastId);
//     if (!podcast) {
//       return res.status(404).json({
//         success: false,
//         message: "Podcast not found",
//       });
//     }

//     const { name, source } = req.body;

//     if (name && name !== podcast.name) {
//       const exists = await podcastModel.findOne({ name });
//       if (exists) {
//         return res.status(409).json({
//           success: false,
//           message: "Podcast name already exists",
//         });
//       }
//       podcast.name = name;
//     }

//     if (source !== undefined) podcast.source = source;

//     const updatedPodcast = await podcast.save();

//     return res.status(200).json({
//       success: true,
//       message: "Podcast updated successfully",
//       podcast: updatedPodcast,
//     });
//   } catch (error) {
//     console.error("Update podcast error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
// Update a podcast
export const updatePodcast = async (req, res) => {
  try {
    const { podcastId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(podcastId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid podcast ID",
      });
    }

    const podcast = await podcastModel.findById(podcastId);
    if (!podcast) {
      return res.status(404).json({
        success: false,
        message: "Podcast not found",
      });
    }

    let { name, source } = req.body;

    name = name?.trim();
    source = source?.trim();

    if (name && name !== podcast.name) {
      const exists = await podcastModel.findOne({ name });
      if (exists) {
        return res.status(409).json({
          success: false,
          message: "Podcast name already exists",
        });
      }
      podcast.name = name;
    }

    if (source !== undefined) {
      podcast.source = source;
    }

    const updatedPodcast = await podcast.save();

    return res.status(200).json({
      success: true,
      message: "Podcast updated successfully",
      podcast: updatedPodcast,
    });
  } catch (error) {
    console.error("Update podcast error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Deactivate a podcast
export const deactivatePodcast = async (req, res) => {
  try {
    const { podcastId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(podcastId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid podcast ID",
      });
    }

    const podcast = await podcastModel.findById(podcastId);
    if (!podcast) {
      return res.status(404).json({
        success: false,
        message: "Podcast not found",
      });
    }

    podcast.isActive = false;
    await podcast.save();

    res.status(200).json({
      success: true,
      message: "Podcast deactivated successfully",
    });
  } catch (error) {
    console.error("Deactivate podcast error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Activate a podcast
export const activatePodcast = async (req, res) => {
  try {
    const { podcastId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(podcastId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid podcast ID",
      });
    }

    const podcast = await podcastModel.findById(podcastId);
    if (!podcast) {
      return res.status(404).json({
        success: false,
        message: "Podcast not found",
      });
    }

    podcast.isActive = true;
    await podcast.save();

    res.status(200).json({
      success: true,
      message: "Podcast activated successfully",
    });
  } catch (error) {
    console.error("Activate podcast error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a single podcast
export const deletePodcast = async (req, res) => {
  try {
    const { podcastId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(podcastId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid podcast ID",
      });
    }

    const podcast = await podcastModel.findById(podcastId);
    if (!podcast) {
      return res.status(404).json({
        success: false,
        message: "Podcast not found",
      });
    }

    await podcast.deleteOne();

    res.status(200).json({
      success: true,
      message: "Podcast deleted successfully",
    });
  } catch (error) {
    console.error("Delete podcast error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
