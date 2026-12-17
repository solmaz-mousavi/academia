import { Info } from "@/components/ui/info";
import { ImageWrapper } from "@/components/ui/image";
import { ArticleSmallThumbProps } from "../../../../types/article/articleProps.type";

export default function ArticleSmallThumb({
  image,
  title,
  createdAt,
}: ArticleSmallThumbProps) {
  return (
    <div className="flex gap-2 items-center mb-4 min-w-80">
      <ImageWrapper
        src={image}
        alt={title}
        className="w-15 h-15 shrink-0"
        sizes="60px"
      />

      <div className="flex flex-col items-start flex-1">
        <Info infoType="date" value={createdAt.toString().slice(0, 10)} />
        <h3 className="description text-foreground font-semibold">{title}</h3>
      </div>
    </div>
  );
}
