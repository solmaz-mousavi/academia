import {Score} from "@/components/modules/score";
import {LinkToDetails} from "@/components/ui/links";
import {SmTitle} from "@/components/modules/titles";
import { CoursesType } from "@/types";
import {Badge} from "@/components/ui/badge";
import CourseLectures from "../modules/CourseLectures";
import Price from "../modules/Price";
import { getUserInfo } from "@/services/user/user.service";
import {Info} from "@/components/ui/info";
import {ImageWrapper} from "@/components/ui/image";
import { UserSmThumb } from "@/components/modules/user";

export default async function CourseThumb({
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
  studentsCount = 0,} = course
  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  return (
    <div className="card-solid relative w-75 max-w-75 h-110 min-w-40">
      {discountPercent > 0 && <Badge >{`${discountPercent}%`}</Badge>}

      <ImageWrapper src={image} className="h-30 rounded-b-none" filter="gradient">
        <div className="flex items-center gap-4 absolute top-24 z-20">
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

      <div className="px-4 py-3">
        <SmTitle title={title} />
        <p className="description">{categoryID.title}</p>
        <Score score={score} />
        <UserSmThumb {...teacherID} />
        <Info value={`${studentsCount} students`} infoType="user" className="mb-2"/>
        <CourseLectures topics={topics} />
      </div>

      <Price
        purchased={purchased}
        price={price}
        discountPercent={discountPercent}
        className="absolute bottom-12 right-6 left-6 py-2.5"
      />

      <LinkToDetails
        title="enroll now!"
        route={`/courses/${_id}`}
        className="absolute bottom-4 right-4 *:text-primary"
      />
    </div>
  );
}
