import { Info } from "@/components/modules/info";
import { NoImage } from "@/components/modules/image";
import Image from "next/image";

export default function ArticleSmallThumb({
  image,
  title,
  createdAt,
}: {
  title: string;
  image: string;
  createdAt: string;
}) {
  return (
    <div className="flex gap-2 items-center mb-4 min-w-80">
      <div className="relative flex-center w-15 h-15 min-w-15 rounded-sm overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill={true}
            className="object-cover"
            sizes="60px"
          />
        ) : (
          <NoImage className="size-7" />
        )}
      </div>

      <div className="flex flex-col items-start">
        <Info infoType="date" value={createdAt.toString().slice(0, 10)} />
        <h3 className="description">{title}</h3>
      </div>
    </div>
  );
}
