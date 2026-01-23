import mongoose from "mongoose";
import { contentSchema, imageSchema } from "../utils/commonSchema.js";

export const BLOG_CATEGORIES = [
  "ivf",
  "nutrition",
  "fertility",
  "womens-health",
  "mens-health",
];

const blogSchema = new mongoose.Schema(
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
      type: [contentSchema],
      default: [],
      validate: [(arr) => arr.length <= 4, "Max 4 content paragraphs allowed"],
    },

    category: {
      type: String,
      enum: BLOG_CATEGORIES,
      required: true,
    },

    isMain: { type: Boolean, default: false },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, minimize: false },
);

// Model
const blogModel = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default blogModel;
