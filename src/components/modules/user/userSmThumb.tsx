import ImageWrapper from "@/components/ui/image/Image-wrapper/ImageWrapper";
import { UserSmThumbProps } from "@/types/user/user.type";
import { FaUser } from "react-icons/fa";

export default function UserSmThumb({
  image,
  username,
  className = "",
}: UserSmThumbProps) {
  return (
    <div className={`flex items-center gap-2.5 py-2 ${className}`}>
      <ImageWrapper
        src={image}
        alt={username}
        sizes="60px"
        className="rounded-full! w-8 h-8"
        fallback={<FaUser className="size-8"/>}
      />

      <p className="text-foreground/80 text-sm text-wrap font-light tracking-tight">
        {username}
      </p>
    </div>
  );
}
