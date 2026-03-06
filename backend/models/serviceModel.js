import mongoose from "mongoose";
import {
  faqsSchema,
  imageSchema,
  overviewSchema,
  textSchema,
} from "../utils/commonSchema.js";

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      // index: true,
    },

    slug: {
      type: String,
      trim: true,
      unique: true,
      // index: true,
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
      // minlength: 20,
    },

    overview: {
      type: [overviewSchema],
      default: [],
      validate: [(arr) => arr.length <= 4, "Max 4 overview paragraphs allowed"],
    },

    needImage: { type: imageSchema },

    whyNeeded: {
      type: [textSchema],
      default: [],
      validate: [(arr) => arr.length <= 10, "Max 10 points allowed"],
    },

    whyDone: {
      type: [textSchema],
      default: [],
      validate: [(arr) => arr.length <= 10, "Max 10 points allowed"],
    },

    faqs: {
      type: [faqsSchema],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: "Max 10 faqs allowed",
      },
    },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, minimize: false },
);

// Model
const serviceModel =
  mongoose.models.Service || mongoose.model("Service", serviceSchema);

export default serviceModel;
