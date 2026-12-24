import { HeaderUserSmThumbProps } from "@/types/components/header.type";
import Image from "next/image";
import Link from "next/link";
import { FaUser } from "react-icons/fa";

export default async function HeaderUserSmThumb({
  image,
  username,
  route,
  className="",
}: HeaderUserSmThumbProps) {
  return (
    <Link
      href={route}
      className={`flex items-center gap-2.5 py-2 ${className}`}
      title="user panel"
    >
      <div
        className={`relative flex-center rounded-full h-8 w-8 border overflow-hidden bg-foreground/20 border-foreground text-foreground/70`}
      >
        {image ? (
          <Image
            src={image}
            alt={username}
            fill={true}
            sizes="32px"
            className="object-cover"
          />
        ) : (
          <FaUser className="w-7 h-7.5" />
        )}
      </div>

      <p
        className={`text-sm text-wrap font-light tracking-tight text-foreground/70 hover:text-foreground`}
      >
        {username}
      </p>
    </Link>
  );
}
