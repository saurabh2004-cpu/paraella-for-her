import fs from "fs";
import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from "uuid";
import s3 from "../config/awsS3.js";

const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];

/* ================= UPLOAD IMAGE ================= */
export const uploadImage = async (file, parent, child) => {
  try {
    if (!file) throw new Error("Image file missing!");

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new Error("Only JPG, PNG, WEBP images allowed!");
    }

    const fileStream = fs.createReadStream(file.path);

    // BUILD S3 KEY
    // admin/services/uuid-image.png
    const key = `${parent}/${child}/${uuidv4()}-${file.originalname}`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET,
      Key: key,
      Body: fileStream,
      ContentType: file.mimetype,
    });

    await s3.send(command);

    const url = `${process.env.AWS_CLOUDFRONT_URL}/${key}`;

    return {
      url,
      publicId: key, // store key for delete
    };
  } finally {
    // DELETE LOCAL FILE AFTER UPLOAD
    if (file?.path && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }
  }
};

/* ================= DELETE IMAGE ================= */
export const deleteImage = async (key) => {
  if (!key) return;

  const command = new DeleteObjectCommand({
    Bucket: process.env.AWS_BUCKET,
    Key: key,
  });

  await s3.send(command);
};

{
  // import fs from "fs";
  // import { PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
  // import { v4 as uuidv4 } from "uuid";
  // import s3 from "../config/awsS3.js";
  // const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];
  // export const uploadImage = async (file, folder) => {
  //   try {
  //     if (!file) throw new Error("Image file missing!");
  //     if (!allowedMimeTypes.includes(file.mimetype)) {
  //       throw new Error("Only JPG, PNG, WEBP images allowed!");
  //     }
  //     const fileStream = fs.createReadStream(file.path);
  //     const key = `${folder}/${uuidv4()}-${file.originalname}`;
  //     const command = new PutObjectCommand({
  //       Bucket: process.env.AWS_BUCKET,
  //       Key: key,
  //       Body: fileStream,
  //       ContentType: file.mimetype,
  //     });
  //     await s3.send(command);
  //     const url = `${process.env.AWS_CLOUDFRONT_URL}/${key}`;
  //     return {
  //       url,
  //       publicId: key, // we now store key instead of cloudinary id
  //     };
  //   } finally {
  //     if (file?.path && fs.existsSync(file.path)) {
  //       fs.unlinkSync(file.path);
  //     }
  //   }
  // };
  // export const deleteImage = async (key) => {
  //   if (!key) return;
  //   const command = new DeleteObjectCommand({
  //     Bucket: process.env.AWS_BUCKET,
  //     Key: key,
  //   });
  //   await s3.send(command);
  // };
}

{
  // import { v2 as cloudinary } from "cloudinary";
  // import fs from "fs";
  // const allowedMimeTypes = ["image/jpeg", "image/png", "image/webp"];
  // // export const uploadImage = async (file, folder) => {
  // //   if (!file) {
  // //     throw new Error("Image file missing!");
  // //   }
  // //   if (!allowedMimeTypes.includes(file.mimetype)) {
  // //     fs.existsSync(file.path) && fs.unlinkSync(file.path);
  // //     throw new Error("Only JPG, PNG, WEBP images are allowed!");
  // //   }
  // //   const result = await cloudinary.uploader.upload(file.path, {
  // //     folder,
  // //   });
  // //   fs.existsSync(file.path) && fs.unlinkSync(file.path);
  // //   return {
  // //     url: result.secure_url,
  // //     publicId: result.public_id,
  // //   };
  // // };
  // export const uploadImage = async (file, folder) => {
  //   try {
  //     if (!file) {
  //       throw new Error("Image file missing!");
  //     }
  //     if (!allowedMimeTypes.includes(file.mimetype)) {
  //       throw new Error("Only JPG, PNG, WEBP images are allowed!");
  //     }
  //     const result = await cloudinary.uploader.upload(file.path, { folder });
  //     return {
  //       url: result.secure_url,
  //       publicId: result.public_id,
  //     };
  //   } finally {
  //     if (file?.path && fs.existsSync(file.path)) {
  //       fs.unlinkSync(file.path);
  //     }
  //   }
  // };
  // export const deleteImage = async (publicId) => {
  //   if (!publicId) return;
  //   await cloudinary.uploader.destroy(publicId);
  // };
}
