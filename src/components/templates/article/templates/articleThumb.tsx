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
  desc,
  categoryID,
  authorID,
  score,
  commentIDs,
  createdAt,
}: ArticleDataType) {
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-80 pb-3 h-108">
      <Badge title={categoryID.title} color="primary" />

      <ThumbImage image={image} sizes="320px" className="min-h-40 h-40 rounded-t-sm" />
      <div className="mt-3 px-5">
        <Info value={authorID.username} infoType="user" />
      </div>
      <div className="flex gap-3 flex-wrap mb-3 px-5">
        <Info value={createdAt.toString().slice(0, 10)} infoType="date" />
        <Info value={commentIDs.length} infoType="comment" />
      </div>

      <div className="px-5">
        <SmTitle title={title} />
        <Score score={score} />
        <p className="description text-justify h-10 my-5 text-ellipsis overflow-hidden">
          {desc}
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
