import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];

// export const uploadImage = async (file, folder) => {
//   if (!file) {
//     throw new Error("Image file missing!");
//   }

//   if (!allowedMimeTypes.includes(file.mimetype)) {
//     fs.existsSync(file.path) && fs.unlinkSync(file.path);
//     throw new Error("Only JPG, PNG, WEBP images are allowed!");
//   }

//   const result = await cloudinary.uploader.upload(file.path, {
//     folder,
//   });

//   fs.existsSync(file.path) && fs.unlinkSync(file.path);

//   return {
//     url: result.secure_url,
//     publicId: result.public_id,
//   };
// };
export const uploadImage = async (file, folder) => {
  try {
    if (!file) {
      throw new Error("Image file missing!");
    }

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new Error("Only JPG, PNG, WEBP images are allowed!");
    }

    const result = await cloudinary.uploader.upload(file.path, { folder });

    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  } finally {
    if (file?.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
  }
};

export const deleteImage = async (publicId) => {
  if (!publicId) return;
  await cloudinary.uploader.destroy(publicId);
};
