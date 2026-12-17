import { Badge } from "@/components/ui/badge";
import { Info } from "@/components/ui/info";
import { LinkToDetails } from "@/components/ui/links";
import { Score } from "@/components/modules/score";
import { SmTitle } from "@/components/modules/titles";
import { ArticlesType } from "@/types";
import { ImageWrapper } from "@/components/ui/image";

export default function ArticleThumb({
article
}: {article:ArticlesType}) {
  const {  _id,
  title,
  image,
  description,
  categoryID,
  authorID,
  score = 0,
  reaction,
  commentsCount = 0,
  createdAt,} = article;
  return (
    <div className="card-solid relative w-80 pb-3 h-105">
      <Badge color="#1eb2a6">{categoryID.title}</Badge>

      <ImageWrapper src={image} className="h-40 rounded-b-none" filter="gradient">
        <div className="absolute left-3 top-33 flex gap-4 flex-wrap">
          <Info
            value={commentsCount}
            infoType="comment"
            className="*:text-white"
          />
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
        </div>
      </ImageWrapper>

      <div className="mt-3 px-5">
        <Info value={authorID.username} infoType="user" />
        <Info value={createdAt.toString().slice(0, 10)} infoType="date" />
      </div>

      <div className="px-5">
        <SmTitle title={title} />
        <Score score={score} />
        <p className="description text-justify h-10 my-5 text-ellipsis overflow-hidden">
          {description}
        </p>
      </div>
      <LinkToDetails
        title="Read More"
        route={`/journal/${_id}`}
        className="absolute bottom-4 right-4 *:text-primary"
      />
    </div>
  );
}
