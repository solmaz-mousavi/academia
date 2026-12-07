import Badge from "@/components/modules/badge/badge";
import SmTitle from "@/components/modules/titles/smTitle";
import CourseLectures from "../modules/courseLectures";
import Price from "../modules/price";
import { DetailedCourseDataType } from "@/types/course.type";
import ThumbImage from "../../../modules/image/thumbImage";
import Info from "@/components/modules/info/Info";
import Score from "@/components/modules/score/Score";
import Link from "next/link";
import TeacherSmThumb from "../../teacher/teacherSmThumb";
import AddReactionForm from "../../forms/addReactionForm";

export default async function CourseInfo({
  course,
  purchased = false,
  initialLike,
  className,
}: {
  course: DetailedCourseDataType;
  purchased?: boolean;
  initialLike?: "LIKE" | "DISLIKE";
  className?: string;
}) {
  const {
    _id,
    title,
    image,
    price,
    discountPercent,
    score = 0,
    reaction,
    description,
    categoryID,
    teacherID,
    topics,
    comments = [],
  } = course;

  return (
    <div className="container">
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="relative w-full md:w-3/5 lg:w-1/2">
          <ThumbImage image={image} sizes="500px" className="h-60 rounded-sm" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/20 to-black/40" />
          <div className="absolute left-2 bottom-2 flex items-center gap-4 flex-wrap pt-2">
            <AddReactionForm
              initialLike={initialLike}
              documentID={_id.toString()}
              documentName="COURSE"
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
            <Score score={score} />
          </div>
        </div>

        <div className="w-full md:w-2/5 lg:w-1/2">
          <div className={`relative h-full pb-25 ${className}`}>
            {discountPercent > 0 && !purchased && (
              <Badge title={`${discountPercent}%`} />
            )}

            <SmTitle title={title} />
            <p className="description">{categoryID.title}</p>
            <Link href={`/courses/team/${teacherID._id}`}>
              <TeacherSmThumb {...teacherID} />
            </Link>

            <CourseLectures topics={topics} />
            <Price
              purchased={purchased}
              price={price}
              discountPercent={discountPercent}
              className="absolute bottom-8 right-0 left-0 py-2.5 md:-bottom-2"
            />
          </div>
        </div>
      </div>

      {description && (
        <p className="description py-10 text-justify">{description}</p>
      )}
    </div>
  );
}
