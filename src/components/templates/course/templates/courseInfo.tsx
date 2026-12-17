import { Badge } from "@/components/ui/badge";
import { SmTitle } from "@/components/modules/titles";
import { Info } from "@/components/ui/info";
import { Score } from "@/components/modules/score";
import { ImageWrapper } from "@/components/ui/image";
import { UserSmThumb } from "@/components/modules/user";
import { AddReactionForm } from "@/components/templates/forms";
import CourseLectures from "../modules/CourseLectures";
import Price from "../modules/Price";
import Link from "next/link";
import { CourseInfoProps } from "@/types/course/courseProps.type";

export default async function CourseInfo({
  course,
  purchased = false,
  initialLike,
  className,
}: CourseInfoProps) {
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
    studentsCount = 0,
  } = course;

  return (
    <div className="container">
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="relative w-full md:w-3/5 lg:w-1/2">
          <ImageWrapper src={image} sizes="500px" className="h-60 rounded-sm" filter="gradient">
            <div className="absolute left-2 bottom-2 flex items-center gap-4 flex-wrap pt-2">
              <AddReactionForm
                initialLike={initialLike}
                documentID={_id.toString()}
                documentName="COURSE"
                likeCount={reaction?.likeCount || 0}
                dislikeCount={reaction?.dislikeCount || 0}
                likeClassName="text-white text-base"
                dislikeClassName="text-white text-base"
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
          <div className={`relative h-full pb-25 ${className}`}>
            {discountPercent > 0 && !purchased && (
              <Badge>{`${discountPercent}%`}</Badge>
            )}

            <SmTitle title={title} />
            <p className="description">{categoryID.title}</p>
            <Link href={`/courses/team/${teacherID._id}`}>
              <UserSmThumb {...teacherID} />
            </Link>
            <Info value={`${studentsCount} students`} infoType="user" />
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
