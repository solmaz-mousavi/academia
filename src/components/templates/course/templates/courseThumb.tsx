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

export default async function CourseThumb({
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
    <div className="relative rounded-sm bg-pureBackground shadow w-75 max-w-75 h-110 min-w-40">
      {discountPercent > 0 && <Badge title={`${discountPercent}%`} />}

      <ImageWrapper image={image} className="h-30 rounded-t-sm">
        <div className="px-3 flex items-center gap-4 absolute top-24 z-20">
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

      <div className="px-6 py-3">
        <SmTitle title={title} />
        <p className="description">{categoryID.title}</p>
        <Score score={score} />
        <TeacherSmThumb {...teacherID} />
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
        className="absolute bottom-4 right-4 text-primary"
      />
    </div>
  );
}
