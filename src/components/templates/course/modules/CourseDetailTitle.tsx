import { SmTitle } from "@/components/modules/titles";
import StatusBadge from "@/components/ui/badge/StatusBadge";
import { LinearProgress } from "@/components/ui/charts";
import Price from "./Price";
import { CourseType, ReactionType } from "@/types";
import { ImageWrapper } from "@/components/ui/image";
import { AddReactionForm } from "../../forms";
import { Info } from "@/components/ui/info";
import { Score } from "@/components/modules/score";
import CurveBackground from "@/components/modules/background/CurveBackground";

export default function CourseDetailTitle({
  course,
  purchased,
  initialLike,
}: {
  course: CourseType;
  purchased?: boolean;
  initialLike: ReactionType;
}) {
  const {
    _id,
    image,
    title,
    categoryID,
    totalLessons,
    completedLessons,
    price,
    reaction,
    comments,
    score,
    studentsCount,
    discountPercent,
  } = course;
  return (
    <div className="card-solid relative p-5 flex justify-between gap-5 ">
      <CurveBackground/>

      <div className="flex-1">
        <div className="flex items-center gap-3">
          <SmTitle
            title={title}
            className="text-foreground/80 text-2xl! *:font-extrabold!"
          />
          <StatusBadge>{categoryID.title}</StatusBadge>
        </div>
        <div className="flex items-center gap-4 flex-wrap pt-2">
          <Score score={score} />
          <AddReactionForm
            initialLike={initialLike}
            documentID={_id.toString()}
            documentName="ARTICLE"
            likeCount={reaction?.likeCount || 0}
            dislikeCount={reaction?.dislikeCount || 0}
            likeClassName="text-base text-primary"
            dislikeClassName="text-base text-error"
          />

          <Info
            infoType="comment"
            value={comments?.length}
            className="*:text-base"
          />

          <Info infoType="user" value={studentsCount} className="*:text-base" />
        </div>

        <div className="absolute bottom-5 left-5">
          {purchased ? (
            <LinearProgress
              total={totalLessons}
              completed={completedLessons}
              tag="lessons"
              className="w-100"
            />
          ) : (
            <div>
              <p className="text-foreground/80 font-semibold pb-2">
                Purchase this course and start to learn!
              </p>
              <Price
                purchased={purchased}
                price={price}
                discountPercent={discountPercent}
                className="w-fit px-6 py-2"
              />
            </div>
          )}
        </div>
      </div>
      <ImageWrapper
        src={image}
        sizes="500px"
        className="h-40 w-100 rounded-md shrink-0"
      />
    </div>
  );
}
