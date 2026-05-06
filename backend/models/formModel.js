import mongoose from "mongoose";

const formSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    service: {
      type: String,
      trim: true,
    },

    specialization: {
      type: String,
      trim: true,
    },

    hospitalName: {
      type: String,
      trim: true,
    },

    preferredCourse: {
      type: String,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    pageUrl: {
      type: String,
      required: true,
      trim: true,
    },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, minimize: false },
);

// Model
const formModel = mongoose.models.Form || mongoose.model("Form", formSchema);

export default formModel;
