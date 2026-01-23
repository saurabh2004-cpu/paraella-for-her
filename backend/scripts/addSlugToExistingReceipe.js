import mongoose from "mongoose";
import slugify from "slugify";
import dotenv from "dotenv";
import recipeModel from "../models/receipeModel.js";

dotenv.config();

const addSlugToExistingDocs = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/Para-Ella`);

    const receipes = await recipeModel.find({ slug: { $exists: false } });

    for (const receipe of receipes) {
      receipe.slug = slugify(receipe.name, {
        lower: true,
        strict: true,
      });
      await receipe.save();
    }

    console.log("✅ Slug added to existing documents");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding slug:", error);
    process.exit(1);
  }
};

addSlugToExistingDocs();
