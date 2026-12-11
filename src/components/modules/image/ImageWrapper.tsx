import NoImage from "@/components/modules/image/noImage";
import Image from "next/image";

export default function ImageWrapper({
  image,
  sizes = "300px",
  position = "center",
  darkFilter = true,
  className,
  children,
}: {
  image: string | undefined;
  sizes?: string;
  position?: "top" | "center";
  darkFilter?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
    <div
      className={`flex justify-center items-start overflow-hidden relative bg-pureBackground ${className}`}
      >

      {image ? (
          <Image
          src={image}
          alt="academia online course"
          fill={true}
          sizes={sizes}
          className={`object-cover ${position === "top" ? "object-top" : ""}`}
          />
        ) : (
            <NoImage />
        )}
    </div>
        {darkFilter && (
            <div className={`absolute inset-0 bg-linear-to-b from-transparent via-black/20 to-black/40 ${className}`} />
        )}
        {children}
        </>
  );
}
