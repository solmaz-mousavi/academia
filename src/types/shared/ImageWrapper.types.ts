
export type ImageWrapperProps = {
  objectFit?: "cover" | "contain" | "fill";
  objectPosition?: string;
  loading?: "eager" | "lazy";
  filter?: ImageFilterType;
  filterIntensity?: number;
  sizes?: string;
  src?: string;
  alt?: string;
  fallback?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

export type ImageFilterType =
  | "none"
  | "dark"
  | "light"
  | "blur"
  | "grayscale"
  | "gradient"
  | "sepia";
