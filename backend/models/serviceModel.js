import mongoose from "mongoose";

// Sub-schema for overview
const overviewSchema = new mongoose.Schema(
  {
    paragraph: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

// Sub-schema for reasons
const reasonSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

// Sub-schema for why it is needed
const whySchema = new mongoose.Schema(
  {
    reasons: {
      type: [reasonSchema],
      required: true,
      validate: {
        validator: function (arr) {
          return arr.length <= 10;
        },
      },
    },
  },
  { timestamps: true }
);

// Sub-schema for treatment
const treatmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    isSurgical: { type: Boolean, required: true },
  },
  { timestamps: true }
);

// Main service schema
const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    // tag: {
    //   type: [tagsSchema],
    //   default: [],
    //   validate: {
    //     validator: function (arr) {
    //       return arr.length <= 10;
    //     },
    //     message: "Max 10 service tags allowed",
    //   },
    // },
    bgimage: { type: String, required: true, trim: true },
    overview: {
      type: [overviewSchema],
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 4;
        },
        message: "Max 4 overview paragraphs allowed",
      },
    },
    needimage: { type: String, required: true, trim: true },
    whyNeeded: {
      type: [whySchema],
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 10;
        },
        message: "Max 10 why-needed allowed",
      },
    },
    whyDone: {
      type: [whySchema],
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 10;
        },
        message: "Max 10 why-done allowed",
      },
    },
    treatment: {
      type: [treatmentSchema],
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 20;
        },
        message: "Max 20 allowed",
      },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, minimize: false }
);

// Model
const serviceModel =
  mongoose.models.service || mongoose.model("service", serviceSchema);

export default serviceModel;
