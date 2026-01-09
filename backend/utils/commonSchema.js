import mongoose from "mongoose";

export const textSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const overviewSchema = new mongoose.Schema(
  {
    paragraph: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false }
);

export const faqsSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const contentSchema = new mongoose.Schema(
  {
    paragraph: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export const recipeContentSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true, trim: true },
    list: {
      type: [String],
      required: true,
      validate: [(arr) => arr.length > 0, "List cannot be empty"],
    },
  },
  { _id: false }
);
