import Badge from "@/components/modules/badge/badge";
import Info from "@/components/modules/info/Info";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import Score from "@/components/modules/score/Score";
import SmTitle from "@/components/modules/titles/smTitle";
import { ArticleDataType } from "@/types/article.type";
import ThumbImage from "@/components/modules/image/thumbImage";

export default function ArticleThumb({
  _id,
  title,
  image,
  description,
  categoryID,
  authorID,
  score = 0,
  likeCount = 0,
  dislikeCount = 0,
  commentsCount = 0,
  createdAt,
}: ArticleDataType) {
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-80 pb-3 h-105">
      <Badge title={categoryID.title} color="primary" />

      <ThumbImage image={image} sizes="320px" className="h-40 rounded-t-sm" />
      <div className="mt-3 px-5">
        <Info value={authorID.username} infoType="user" />
      </div>
      <div className="flex gap-4 flex-wrap mb-3 px-5">
        <Info value={createdAt.toString().slice(0, 10)} infoType="date" />
        <Info value={commentsCount} infoType="comment" />
        <Info value={likeCount} infoType="like" />
        <Info value={dislikeCount} infoType="dislike" />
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
        className="absolute bottom-4 right-4 text-foreground/70"
      />
    </div>
  );
}
