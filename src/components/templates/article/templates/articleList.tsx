import Badge from "@/components/modules/badge/badge";
import Info from "@/components/modules/info/Info";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import Score from "@/components/modules/score/Score";
import SmTitle from "@/components/modules/titles/smTitle";
import { ArticleDataType } from "@/types/article.type";
import ThumbImage from "@/components/modules/image/thumbImage";

export default function ArticleList({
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
    <div className="relative rounded-sm bg-pureBackground shadow w-full xl:w-[calc(50%-20px)] h-40 flex">
      <Badge title={categoryID.title} color="primary" />

      <ThumbImage
        image={image}
        sizes="160px"
        className="h-40 w-40 rounded-l-sm"
      />
      <div className="absolute top-0 left-0 bottom-0 w-40 bg-linear-to-b from-transparent via-black/20 to-black/40" />

      <div className="flex items-center gap-4 absolute left-2 bottom-2 z-20">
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
