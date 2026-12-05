import Badge from "@/components/modules/badge/badge";
import Info from "@/components/modules/info/Info";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import Score from "@/components/modules/score/Score";
import SmTitle from "@/components/modules/titles/smTitle";
import { ArticleDataType } from "@/types/article.type";
import ThumbImage from "@/components/modules/image/thumbImage";

export default function ArticleSmThumb({
  _id,
  title,
  image,
  categoryID,
  authorID,
  score = 0,
  likeCount = 0,
  dislikeCount = 0,
  commentsCount = 0,
  createdAt,
}: ArticleDataType) {
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-50 pb-3 h-90">
      <Badge title={categoryID.title} color="primary" />

      <ThumbImage image={image} sizes="320px" className="h-35 rounded-t-sm" />
      <div className="absolute top-0 left-0 right-0 h-35 bg-linear-to-b from-transparent via-black/15 to-black/60" />

      <div className="flex items-center gap-3 absolute left-2 top-29 z-20">
        <Info value={likeCount} infoType="like" className="*:text-white" />
        <Info
          value={dislikeCount}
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
        <SmTitle title={title} className="text-[16px] py-2" />
        <Score score={score} />
        <Info value={createdAt.toString().slice(0, 10)} infoType="date" />
      </div>

      <LinkToDetails
        title="Read More"
        route={`/journal/${_id}`}
        className="absolute bottom-4 right-4 text-foreground/70"
      />
    </div>
  );
}
