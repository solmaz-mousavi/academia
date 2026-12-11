import Score from "@/components/modules/score/Score";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import SmTitle from "@/components/modules/titles/smTitle";
import { CoursesType } from "@/types/course/course.type";
import Badge from "@/components/modules/badge/badge";
import TeacherSmThumb from "../../../modules/user/userSmThumb";
import CourseLectures from "../modules/courseLectures";
import Price from "../modules/price";
import { getUserInfo } from "@/services/user/user.service";
import Info from "@/components/modules/info/Info";
import ImageWrapper from "@/components/modules/image/ImageWrapper";

export default async function CourseList({
  _id,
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
  studentsCount = 0,
}: CoursesType) {
  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-full xl:w-[calc(50%-20px)] h-40 flex">
      {discountPercent > 0 && <Badge title={`${discountPercent}%`} />}

      <ImageWrapper image={image} className="h-40 w-60 rounded-l-sm">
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
        <TeacherSmThumb {...teacherID} />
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
        className="absolute bottom-4 right-4 text-primary"
      />
    </div>
  );
}
