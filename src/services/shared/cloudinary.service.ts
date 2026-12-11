import { ResourceType, UploadFolder } from "@/types/shared/upload.type";
import cloudinary from "@/utils/cloudinary";

export const generateUploadSignature = (folder: UploadFolder) => {
  const timestamp = Math.round(Date.now() / 1000);

  const params = {
    timestamp,
    folder,
  };

  const signature = cloudinary.utils.api_sign_request(
    params,
    process.env.CLOUDINARY_API_SECRET!
  );

  return {
    timestamp,
    signature,
    folder,
    apiKey: process.env.CLOUDINARY_API_KEY!,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
  };
};

export const deleteFile = async (
  publicID: string,
  resourceType: ResourceType
) => {
  return cloudinary.uploader.destroy(publicID, {
    resource_type: resourceType,
    invalidate: true,
  });
};
