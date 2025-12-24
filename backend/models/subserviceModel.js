import mongoose from "mongoose";
import {
  imageSchema,
  overviewSchema,
  textSchema,
} from "../utils/commonSchema.js";

// Subservice schema
const subserviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    image: {
      type: imageSchema,
      required: true,
    },

    bgImage: {
      type: imageSchema,
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 20,
    },

    overview: {
      type: [overviewSchema],
      validate: [(arr) => arr.length <= 4],
    },

    needImage: { type: imageSchema },

    whyNeeded: {
      type: [textSchema],
      validate: [(arr) => arr.length <= 10],
    },

    whyDone: {
      type: [textSchema],
      validate: [(arr) => arr.length <= 10],
    },

    isSurgical: {
      type: Boolean,
      required: true,
    },

    mainService: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
      index: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, minimize: false }
);

// Model
const subserviceModel =
  mongoose.models.Subservice || mongoose.model("Subservice", subserviceSchema);

export default subserviceModel;
