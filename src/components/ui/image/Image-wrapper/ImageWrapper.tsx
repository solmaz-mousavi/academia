import Image from "next/image";
import { ImageWrapperProps } from "@/types/shared/ImageWrapper.types";
import { BsFillCameraFill } from "react-icons/bs";
import { filterMap } from "./ImageWrapper.helpers";

export default function ImageWrapper({
  src,
  alt = "",
  objectFit = "cover",
  objectPosition = "center",
  loading = "eager",
  filter = "none",
  filterIntensity = 50,
  sizes = "50vw",
  fallback = <BsFillCameraFill />,
  className = "",
  children,
}: ImageWrapperProps) {
  const intensity = Math.min(100, Math.max(0, filterIntensity));
  const filterStyle = filterMap[filter](intensity);
  const isOverlayFilter = filter === "dark" || filter === "light";

  return (
    <div className={`relative overflow-hidden rounded-md ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={loading}
          className={`object-${objectFit} hover:scale-110 transition duration-500`}
          style={{
            objectPosition,
            ...(filter === "grayscale" || filter === "sepia"
              ? filterStyle
              : {}),
          }}
        />
      ) : (
        <div
          className={`flex items-center justify-center bg-foreground/80 text-background text-4xl ${className}`}
        >
          {fallback}
        </div>
      )}

      {filter === "gradient" && (
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/50 to-transparent" />
      )}
      {isOverlayFilter && (
        <div className="absolute inset-0" style={filterStyle} />
      )}

      {filter === "blur" && (
        <div className="absolute inset-0" style={filterStyle} />
      )}
      {children && <div className="absolute inset-0 p-4 z-10">{children}</div>}
    </div>
  );
}
