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

export default async function CourseInfo({
  course,
  purchased = false,
  className,
}: {
  course: DetailedCourseDataType;
  purchased?: boolean;
  className?: string;
}) {
  const {
    title,
    image,
    price,
    discountPercent,
    score = 0,
    likeCount = 0,
    dislikeCount = 0,
    description,
    categoryID,
    teacherID,
    topics,
    comments = [],
  } = course;
  return (
    <div className="container">
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="w-full md:w-3/5 lg:w-1/2">
          <ThumbImage image={image} sizes="500px" className="h-60 rounded-sm" />
          <div className="flex items-center gap-4 flex-wrap pt-2">
            <Info infoType="like" value={likeCount} />
            <Info infoType="dislike" value={dislikeCount} />
            <Link href="#addComment">
              <Info infoType="comment" value={comments?.length} />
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
