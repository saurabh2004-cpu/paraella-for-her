import mongoose from "mongoose";
import { imageSchema, recipeContentSchema } from "../utils/commonSchema.js";

export const RECEIPE_CATEGORIES = [
  "ivf",
  "nutrition",
  "fertility",
  "womens-health",
  "mens-health",
];

const recipeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    slug: {
      type: String,
      trim: true,
      unique: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: imageSchema,
      default: null,
    },

    bgImage: {
      type: imageSchema,
      default: null,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: [recipeContentSchema],
      default: [],
      validate: [(arr) => arr.length <= 4, "Max 4 content sections allowed"],
    },

    category: {
      type: String,
      enum: RECEIPE_CATEGORIES,
      required: true,
    },

    // isMain: { type: Boolean, default: false },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, minimize: false },
);

// Model
const recipeModel =
  mongoose.models.Recipe || mongoose.model("Recipe", recipeSchema);

export default recipeModel;
