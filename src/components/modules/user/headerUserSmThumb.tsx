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
        className={`relative flex-center rounded-full h-8 w-8 border overflow-hidden bg-white/20 border-white text-white/70`}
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
        className={`text-sm text-wrap font-light tracking-tight text-white/70 hover:text-white`}
      >
        {username}
      </p>
    </Link>
  );
}
