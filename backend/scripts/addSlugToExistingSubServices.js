import mongoose from "mongoose";
import slugify from "slugify";
import dotenv from "dotenv";
import subserviceModel from "../models/subserviceModel.js";

dotenv.config();

const addSlugToExistingDocs = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/Para-Ella`);

    const services = await subserviceModel.find({ slug: { $exists: false } });

    for (const service of services) {
      service.slug = slugify(service.name, {
        lower: true,
        strict: true,
      });
      await service.save();
    }

    console.log("✅ Slug added to existing documents");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding slug:", error);
    process.exit(1);
  }
};

addSlugToExistingDocs();
