import NoProfile from "@/components/modules/image/noProfile";
import Image from "next/image";

export default function TeacherSmThumb({
  image,
  username,
}: {
  image?: string;
  username: string;
}) {
  return (
    <div className="flex items-center gap-2.5 py-2">
      {image ? (
        <Image
          src={image}
          alt={username}
          width={60}
          height={60}
          className="rounded-full w-8 h-8"
        />
      ) : (
        <NoProfile width={8} />
      )}

      <p className="text-foreground/70 text-sm text-wrap font-light tracking-tight">
        {username}
      </p>
    </div>
  );
}
