import mongoose from "mongoose";
import slugify from "slugify";
import dotenv from "dotenv";
import podcastModel from "../models/podcastModel.js";

dotenv.config();

const addSlugToExistingDocs = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/Para-Ella`);

    const podcasts = await podcastModel.find({ slug: { $exists: false } });

    for (const podcast of podcasts) {
      podcast.slug = slugify(podcast.name, {
        lower: true,
        strict: true,
      });
      await podcast.save();
    }

    console.log("✅ Slug added to existing documents");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding slug:", error);
    process.exit(1);
  }
};

addSlugToExistingDocs();
