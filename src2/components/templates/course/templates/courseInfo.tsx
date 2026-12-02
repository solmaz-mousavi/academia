import Badge from "@/components/modules/badge/badge";
import SmTitle from "@/components/modules/titles/smTitle";
import UserSmThumb from "@/components/modules/user/userSmThumb";
import CourseLectures from "../modules/courseLectures";
import Price from "../modules/price";
import { CourseDataType } from "@/types/course.type";
import { getUserInfo } from "@/utils/getUserInfo";
import ThumbImage from "../../../modules/image/thumbImage";
import Info from "@/components/modules/info/Info";
import Score from "@/components/modules/score/Score";

export default async function CourseInfo({
  course,
  className,
}: {
  course: CourseDataType;
  className?: string;
}) {
  const {
    _id,
    title,
    image,
    price,
    discountPercent,
    score,
    desc,
    categoryID,
    teacherID,
    topicIDs,
    commentIDs,
  } = course;

  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  return (
    <>
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="w-full md:w-3/5 lg:w-1/2">
          <ThumbImage image={image} sizes="500px" className="h-60 rounded-sm" />
          <div className="flex items-center gap-5 flex-wrap pt-2">
            <Info
              infoType="comment"
              value={`${commentIDs?.length || "no"} comments`}
            />
            <Score score={score} />
          </div>
        </div>
        <div className="w-full md:w-2/5 lg:w-1/2">
          <div className={`relative h-full pb-25 ${className}`}>
            {discountPercent > 0 && !purchased && (
              <Badge title={`${discountPercent}%`} />
            )}

            <SmTitle title={title} />
            <p className="desc">{categoryID.title}</p>
            <UserSmThumb
              {...teacherID}
              route={`/courses/team/${teacherID._id}`}
              style="dark"
            />

            <CourseLectures topicIDs={topicIDs} />
            <Price
              purchased={purchased}
              price={price}
              discountPercent={discountPercent}
              className="absolute bottom-8 right-0 left-0 py-2.5 md:-bottom-2"
            />
          </div>
        </div>
      </div>

      {desc && <p className="desc py-10 text-justify">{desc}</p>}
    </>
  );
}
