import Image from "next/image";
import Link from "next/link";
import { FaUser } from "react-icons/fa";

export default async function UserSmThumb({
  image,
  username,
  route,
  className,
}: {
  image?: string;
  username: string;
  route: string;
  className?: string;
}) {
  // let imgStyle = "";
  // let txtStyle = "";
  // switch (style) {
  //   case "light":
  //     imgStyle = "bg-white/20 border border-white text-white/70";
  //     txtStyle = "text-white/70 hover:text-white";
  //     break;
  //   case "dark":
  //     imgStyle = "bg-black/20 border border-gray/50 text-[#555]/70";
  //     txtStyle = "text-gray-dark hover:text-[#777]";
  //     break;
  //   default:
  //     break;
  // }

  return (
    <Link
      href={route}
      className={`flex items-center gap-2.5 py-2 ${className}`}
    >
      <div
        className={`relative flex-center rounded-full h-8 w-8 border overflow-hidden bg-background/20 border-background text-background/70`}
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

      <p className={`text-sm text-wrap font-light tracking-tight text-background/70 hover:text-background`}>
        {username}
      </p>
    </Link>
  );
}
