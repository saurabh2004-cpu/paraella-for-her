import mongoose from "mongoose";

export const textSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
  },
  { _id: false }
);

export const overviewSchema = new mongoose.Schema(
  {
    paragraph: { type: String, required: true, trim: true },
  },
  { _id: false }
);

export const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { _id: false }
);
