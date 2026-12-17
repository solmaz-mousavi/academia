export type ResourceType = "image" | "video";

export type UploadFolder =
  | `academia/users/profiles/${string}`
  | "academia/courses/thumbnails"
  | "academia/courses/lessons"
  | "academia/articles/images";

export type UploadResult = {
  public_id: string;
  secure_url: string;
  resource_type: ResourceType;
  format: string;
  bytes: number;
};

export type UploadValue = {
  public_id: string;
  secure_url: string;
  resource_type: ResourceType;
  format?: string;
  bytes?: number;
};

export type UploadFieldProps = {
  folder: UploadFolder;
  resourceType: ResourceType;
  value: UploadValue | null;
  onChange: (value: UploadResult | null) => void;
  maxSizeMB?: number;
  className?: string;
};
