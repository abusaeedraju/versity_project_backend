import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
  api_key: process.env.CLOUDINARY_API_KEY || "",
  api_secret: process.env.CLOUDINARY_API_SECRET || "",
});

// Custom image filter
const imageFilter = (req: any, file: any, cb: any) => {
  const allowedMimes = ["image/png", "image/jpeg", "image/jpg"];
  if (!allowedMimes.includes(file.mimetype)) {
    return cb(
      new Error("Invalid file type. Only PNG, JPG, and JPEG are allowed."),
      false
    );
  }
  cb(null, true);
};

// Cloudinary Storage
const cloudinaryStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req: any, file: any) => {
    return {
      folder: "products", // your Cloudinary folder
      public_id: `${Date.now()}-${file.originalname}`,
      resource_type: "image",
      limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
    };
  },
});

// Multer uploader
const upload = multer({
  storage: cloudinaryStorage,
  fileFilter: imageFilter,
});

// Generate image URL(s)
export const getImageUrl = async (file: any) => {
  return file?.path; // Cloudinary returns secure URL in "path"
};

export const getImageUrls = async (files: any[]) => {
  return files.map((file) => file?.path);
};

// Single uploads
const uploadProfileImage = upload.single("profileImage");
const serviceImage = upload.single("serviceImage");
const specImage = upload.single("specImage");

// Multiple uploads
const uploadImages = upload.fields([
  { name: "productImages", maxCount: 30 },
  { name: "coverImage", maxCount: 1 },
  { name: "blogPartImage", maxCount: 10 },
]);

// Upload ANY (blogs)
const uploadBlogImages = upload.any();

export const fileUploader = {
  upload,
  uploadProfileImage,
  uploadBlogImages,
  serviceImage,
  uploadImages,
  specImage,
};
