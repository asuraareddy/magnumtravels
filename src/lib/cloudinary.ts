import { v2 as cloudinary } from "cloudinary";
import fs from "fs/promises";
import path from "path";

// Configure Cloudinary only if env variables are available
const isCloudinaryConfigured = !!(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Uploads an image either to Cloudinary or falls back to the local public directory.
 * @param fileBuffer The binary buffer of the file.
 * @param fileName Original file name.
 * @returns The public URL of the uploaded image.
 */
export async function uploadImage(
  fileBuffer: Buffer,
  fileName: string
): Promise<string> {
  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "magnum_travel",
          resource_type: "auto",
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary upload failed, falling back to local:", error);
            // Attempt local fallback on Cloudinary API failure
            saveLocally(fileBuffer, fileName)
              .then(resolve)
              .catch(reject);
          } else {
            resolve(result?.secure_url || "");
          }
        }
      );
      uploadStream.end(fileBuffer);
    });
  } else {
    return saveLocally(fileBuffer, fileName);
  }
}

async function saveLocally(fileBuffer: Buffer, fileName: string): Promise<string> {
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadDir, { recursive: true });

  const ext = path.extname(fileName);
  const base = path.basename(fileName, ext).replace(/[^a-zA-Z0-9]/g, "_");
  const uniqueName = `${base}_${Date.now()}${ext}`;
  const filePath = path.join(uploadDir, uniqueName);

  await fs.writeFile(filePath, fileBuffer);
  console.log(`[Upload Local Fallback] Saved file to /uploads/${uniqueName}`);
  return `/uploads/${uniqueName}`;
}
export { isCloudinaryConfigured };
