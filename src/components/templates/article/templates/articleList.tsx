import { Badge } from "@/components/modules/badge";
import { Info } from "@/components/modules/info";
import { LinkToDetails } from "@/components/modules/links";
import { Score } from "@/components/modules/score";
import { SmTitle } from "@/components/modules/titles";
import { ArticlesType } from "@/types";
import { ImageWrapper } from "@/components/modules/image";

export default function ArticleList({
  _id,
  title,
  image,
  description,
  categoryID,
  authorID,
  score = 0,
  reaction,
  commentsCount = 0,
  createdAt,
}: ArticlesType) {
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-full xl:w-[calc(50%-20px)] h-40 flex">
      <Badge color="primary" >{categoryID.title}</Badge>

      <ImageWrapper
        image={image}
        sizes="160px"
        className="h-40 w-40 rounded-l-sm"
      >
        <div className="flex items-center gap-4 absolute left-2 bottom-2 z-20">
          <Info
            value={reaction?.likeCount || 0}
            infoType="like"
            className="*:text-white"
          />
          <Info
            value={reaction?.dislikeCount || 0}
            infoType="dislike"
            className="*:text-white"
          />
          <Info
            value={commentsCount}
            infoType="comment"
            className="*:text-white"
          />
        </div>
      </ImageWrapper>

      <div className="p-3 flex-1">
        <div className="flex gap-3 flex-wrap mb-2">
          <Info value={authorID.username} infoType="user" />
          <Info value={createdAt.toString().slice(0, 10)} infoType="date" />
        </div>
        <SmTitle title={title} />
        <Score score={score} />
        <p className="description text-justify h-10 pr-40 mt-2 text-ellipsis overflow-hidden">
          {description}
        </p>
      </div>
      <LinkToDetails
        title="Read More"
        route={`/journal/${_id}`}
        className="absolute bottom-4 right-4 text-foreground/70"
      />
    </div>
  );
}
