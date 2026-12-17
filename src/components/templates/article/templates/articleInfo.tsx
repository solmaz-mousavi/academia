import { Info } from "@/components/ui/info";
import { Score } from "@/components/modules/score";
import { SmTitle } from "@/components/modules/titles";
import { AddReactionForm } from "@/components/templates/forms";
import { UserSmThumb } from "@/components/modules/user";
import { ImageWrapper } from "@/components/ui/image";
import Link from "next/link";
import { ArticleInfoProps } from "../../../../types/article/articleProps.type";

export default function ArticleInfo({
  article,
  initialLike,
  className,
}:ArticleInfoProps) {
  const {
    _id,
    title,
    image,
    score,
    description,
    reaction,
    categoryID,
    authorID,
    createdAt,
    comments = [],
  } = article;
  return (
    <>
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="relative w-full md:w-3/5 lg:w-1/2">
          <ImageWrapper src={image} sizes="500px" className="h-80 rounded-sm">
            <div className="absolute left-2 bottom-2 flex items-center gap-4 flex-wrap pt-2">
              <AddReactionForm
                initialLike={initialLike}
                documentID={_id.toString()}
                documentName="ARTICLE"
                likeCount={reaction?.likeCount || 0}
                dislikeCount={reaction?.dislikeCount || 0}
                className="text-white text-base"
              />
              <Link href="#addComment">
                <Info
                  infoType="comment"
                  value={comments?.length}
                  className="*:text-white"
                />
              </Link>
              <Score score={score} className="*:text-white" />
            </div>
          </ImageWrapper>
        </div>
        <div className="w-full md:w-2/5 lg:w-1/2">
          <div className={`h-full ${className}`}>
            <SmTitle title={title} />
            <p className="desc">{categoryID.title}</p>

            <UserSmThumb {...authorID} />
            <Info infoType="date" value={createdAt.toString().slice(0, 10)} />
          </div>
        </div>
      </div>

      {description && <p className="desc py-10 text-justify">{description}</p>}
    </>
  );
}
