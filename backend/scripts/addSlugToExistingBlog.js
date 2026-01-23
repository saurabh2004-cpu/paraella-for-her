import mongoose from "mongoose";
import slugify from "slugify";
import dotenv from "dotenv";
import blogModel from "../models/blogModel.js";

dotenv.config();

const addSlugToExistingDocs = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/Para-Ella`);

    const blogs = await blogModel.find({ slug: { $exists: false } });

    for (const blog of blogs) {
      blog.slug = slugify(blog.name, {
        lower: true,
        strict: true,
      });
      await blog.save();
    }

    console.log("✅ Slug added to existing documents");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding slug:", error);
    process.exit(1);
  }
};

addSlugToExistingDocs();
