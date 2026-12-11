import axios from "axios";
import {
  ResourceType,
  UploadFolder,
  UploadResult,
} from "@/types/shared/upload.type";

type UploadOptions = {
  file: File;
  folder: UploadFolder;
  resourceType: ResourceType;
  onProgress?: (progress: number) => void;
};

export const uploadFile = async ({
  file,
  folder,
  resourceType,
  onProgress,
}: UploadOptions): Promise<UploadResult> => {
  // Get upload signature
  const { data: signature } = await axios.post(
    "/api/upload/signature",
    { folder }
  );

  // Prepare upload data
  const formData = new FormData();

  formData.append("file", file);
  formData.append("api_key", signature.apiKey);
  formData.append("timestamp", signature.timestamp);
  formData.append("signature", signature.signature);
  formData.append("folder", signature.folder);

  // Upload directly to Cloudinary
  const { data } = await axios.post<UploadResult>(
    `https://api.cloudinary.com/v1_1/${signature.cloudName}/${resourceType}/upload`,
    formData,
    {
      onUploadProgress: (event) => {
        if (event.total) {
          const progress = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress?.(progress);
        }
      },
    }
  );

  return data;
};
