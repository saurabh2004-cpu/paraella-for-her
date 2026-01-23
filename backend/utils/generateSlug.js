import blogModel from "../models/blogModel.js";
import podcastModel from "../models/podcastModel.js";
import recipeModel from "../models/receipeModel.js";
import serviceModel from "../models/serviceModel.js";
import subserviceModel from "../models/subserviceModel.js";

export const generateSlug = async (name) => {
  const baseSlug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove special chars
    .replace(/\s+/g, "-") // spaces to hyphen
    .replace(/-+/g, "-"); // remove multiple hyphens

  let slug = baseSlug;
  let count = 1;

  // ensure uniqueness
  while (await serviceModel.exists({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

export const generateSubSlug = async (name) => {
  const baseSlug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove special chars
    .replace(/\s+/g, "-") // spaces to hyphen
    .replace(/-+/g, "-"); // remove multiple hyphens

  let slug = baseSlug;
  let count = 1;

  // ensure uniqueness
  while (await subserviceModel.exists({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

export const generateBlogSlug = async (name) => {
  const baseSlug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove special chars
    .replace(/\s+/g, "-") // spaces to hyphen
    .replace(/-+/g, "-"); // remove multiple hyphens

  let slug = baseSlug;
  let count = 1;

  // ensure uniqueness
  while (await blogModel.exists({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

export const generatePodcastSlug = async (name) => {
  const baseSlug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove special chars
    .replace(/\s+/g, "-") // spaces to hyphen
    .replace(/-+/g, "-"); // remove multiple hyphens

  let slug = baseSlug;
  let count = 1;

  // ensure uniqueness
  while (await podcastModel.exists({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};

export const generateReceipeSlug = async (name) => {
  const baseSlug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove special chars
    .replace(/\s+/g, "-") // spaces to hyphen
    .replace(/-+/g, "-"); // remove multiple hyphens

  let slug = baseSlug;
  let count = 1;

  // ensure uniqueness
  while (await recipeModel.exists({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  return slug;
};
