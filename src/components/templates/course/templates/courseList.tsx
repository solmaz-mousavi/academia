import { Score } from "@/components/modules/score";
import { LinkToDetails } from "@/components/ui/links";
import { SmTitle } from "@/components/modules/titles";
import { CoursesType } from "@/types";
import { Badge } from "@/components/ui/badge";
import CourseLectures from "../modules/CourseLectures";
import Price from "../modules/Price";
import { getUserInfo } from "@/services/user/user.service";
import { Info } from "@/components/ui/info";
import { ImageWrapper } from "@/components/ui/image";
import { UserSmThumb } from "@/components/modules/user";

export default async function CourseList({
course
}: {course:CoursesType}) {
  const {  _id,
  title,
  image,
  price,
  discountPercent,
  categoryID,
  teacherID,
  topics,
  score = 0,
  reaction,
  commentsCount = 0,
  studentsCount = 0,} = course;
  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  return (
    <div className="card-solid relative w-full xl:w-[calc(50%-20px)] h-40 flex">
      {discountPercent > 0 && <Badge>{`${discountPercent}%`}</Badge>}

      <ImageWrapper src={image} className="h-40 w-60 rounded-r-none" filter="gradient">
        <div className="flex items-center gap-4 absolute left-2 bottom-2 z-20">
          <Info
            value={reaction?.likeCount || 0}
            infoType="like"
            className="*:text-white"
          />
          <Info
            value={reaction?.dislikeCount || 0}
            infoType="dislike"
            className="*:text-white"
          />
          <Info
            value={commentsCount}
            infoType="comment"
            className="*:text-white"
          />
        </div>
      </ImageWrapper>

      <div className="p-3">
        <SmTitle title={title} />
        <div className="flex items-center gap-2">
          <p className="description">{categoryID.title}</p>
          {" - "}
          <Info
            value={`${studentsCount} students`}
            infoType="user"
            className="mb-2"
          />
        </div>
        <Score score={score} />
        <UserSmThumb {...teacherID} />
        <CourseLectures topics={topics} />
      </div>

      <Price
        purchased={purchased}
        price={price}
        discountPercent={discountPercent}
        className="absolute w-40 bottom-12 right-6 py-2.5"
      />

      <LinkToDetails
        title="enroll now!"
        route={`/courses/${_id}`}
        className="absolute bottom-4 right-4 *:text-primary"
      />
    </div>
  );
}
