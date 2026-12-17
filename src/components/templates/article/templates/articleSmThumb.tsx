import { Badge } from "@/components/ui/badge";
import { ImageWrapper } from "@/components/ui/image";
import { Info } from "@/components/ui/info";
import { LinkToDetails } from "@/components/ui/links";
import { Score } from "@/components/modules/score";
import { SmTitle } from "@/components/modules/titles";
import { ArticlesType } from "@/types";

export default function ArticleSmThumb({ article }: { article: ArticlesType }) {
  const {
    _id,
    title,
    image,
    categoryID,
    authorID,
    score = 0,
    reaction,
    commentsCount = 0,
    createdAt,
  } = article;
  return (
    <div className="card-solid relative w-80 pb-3 h-75">
      <Badge color="#1eb2a6">{categoryID.title}</Badge>

      <ImageWrapper
        src={image}
        sizes="320px"
        className="h-35 w-full rounded-b-none!"
        objectPosition="top"
        filter="gradient"
      />

      <div className="flex items-center gap-3 absolute left-2 top-29 z-20">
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

      <div className="p-2">
        <Info value={authorID.username} infoType="user" />
        <SmTitle title={title} className="text-[16px] py-2 max-h-16 overflow-hidden" />
        <Score score={score} />
        <Info value={createdAt.toString().slice(0, 10)} infoType="date" />
      </div>

      <LinkToDetails
        title="Read More"
        route={`/journal/${_id}`}
        className="absolute bottom-4 right-4"
      />
    </div>
  );
}
