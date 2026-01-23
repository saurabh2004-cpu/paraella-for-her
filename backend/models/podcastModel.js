import mongoose from "mongoose";

const podcastSchema = new mongoose.Schema(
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

    source: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, minimize: false },
);

// Model
const podcastModel =
  mongoose.models.Podcast || mongoose.model("Podcast", podcastSchema);

export default podcastModel;
