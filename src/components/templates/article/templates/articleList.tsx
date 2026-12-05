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
  desc,
  categoryID,
  authorID,
  score,
  commentIDs,
  createdAt,
}: ArticleDataType) {
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-full xl:w-[calc(50%-20px)] h-40 flex">
      <Badge title={categoryID.title} color="primary" />

      <ThumbImage image={image} sizes="160px" className="h-40 w-40 rounded-l-sm" />
      <div className="p-3 flex-1">

        <div className="flex gap-3 flex-wrap mb-2">
            <Info value={authorID.username} infoType="user" />
            <Info value={createdAt.toString().slice(0, 10)} infoType="date" />
            <Info value={commentIDs.length} infoType="comment" />
        </div>
        <SmTitle title={title} />
        <Score score={score} />
        <p className="description text-justify h-10 pr-40 mt-2 text-ellipsis overflow-hidden">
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
