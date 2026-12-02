import ThumbImage from "@/components/modules/image/thumbImage";
import Info from "@/components/modules/info/Info";
import Score from "@/components/modules/score/Score";
import SmTitle from "@/components/modules/titles/smTitle";
import UserSmThumb from "@/components/modules/user/userSmThumb";
import { ArticleDataType } from "@/types/article.type";

export default function ArticleInfo({
  article,
  className,
}: {
  article: ArticleDataType;
  className?: string;
}) {
  const {
    title,
    image,
    score,
    desc,
    categoryID,
    authorID,
    createdAt,
    commentIDs,
  } = article;
  return (
    <>
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="w-full md:w-3/5 lg:w-1/2">
          <ThumbImage image={image} sizes="500px" className="h-80 rounded-sm" />

          <div className="flex items-center gap-5 flex-wrap pt-2">
            <Info
              infoType="comment"
              value={`${commentIDs?.length || "no"} comments`}
            />
            <Score score={score} />
          </div>
        </div>
        <div className="w-full md:w-2/5 lg:w-1/2">
          <div className={`h-full ${className}`}>
            <SmTitle title={title} />
            <p className="desc">{categoryID.title}</p>
            <UserSmThumb
              {...authorID}
              route={`/courses/team/${authorID._id}`}
              style="dark"
            />
            <Info infoType="date" value={createdAt.toString().slice(0, 10)} />
          </div>
        </div>
      </div>

      {desc && <p className="desc py-10 text-justify">{desc}</p>}
    </>
  );
}
