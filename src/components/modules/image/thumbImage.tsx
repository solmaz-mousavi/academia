import NoCourseImage from "@/components/modules/image/noCourseImage";
import Image from "next/image";

export default function ThumbImage({
  image,
  sizes,
  position = "center",
  className,
}: {
  image: string | undefined;
  sizes: string;
  position?: "top" | "center";
  className?: string;
}) {
  return (
    <div
      className={`flex justify-center items-start overflow-hidden relative bg-[#333] ${className}`}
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
        <NoCourseImage width={20} />
      )}
    </div>
  );
}
