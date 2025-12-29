import mongoose from "mongoose";
import { imageSchema } from "../utils/commonSchema.js";

const testimonialSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: imageSchema,
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, minimize: false }
);

// Model
const testimonialModel =
  mongoose.models.Testimonial ||
  mongoose.model("Testimonial", testimonialSchema);

export default testimonialModel;
