import Score from "@/components/modules/score/Score";
import { TeachingCourseDataType } from "@/types/teacher.type";
import Badge from "@/components/modules/badge/badge";
import ThumbImage from "@/components/modules/image/thumbImage";
import CourseLectures from "../modules/courseLectures";
import Price from "../modules/price";
import { getUserInfo } from "@/utils/getUserInfo";
import LinkToDetails from "@/components/modules/links/linkToDetails";

export default async function CourseSmThumb({
  _id,
  title,
  image,
  price,
  discountPercent,
  categoryID,
  topicIDs,
  score,
}: TeachingCourseDataType) {
  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  return (
    <div className="relative rounded-sm bg-white shadow w-60 max-w-60 h-75 min-w-40">
      {discountPercent > 0 && <Badge title={`${discountPercent}%`} />}

      <ThumbImage image={image} sizes="300px" className="h-20 rounded-t-sm" />

      <div className="p-3">
        <p className="text-[#555] font-semibold">
          {title}{" "}
          <span className="desc font-light">
            {"("}
            {categoryID.title}
            {")"}
          </span>
        </p>
        <Score score={score} />
        <CourseLectures topicIDs={topicIDs} />
      </div>

      <Price
        purchased={purchased}
        price={price}
        discountPercent={discountPercent}
        className="absolute bottom-12 right-3 left-3 py-2.5"
      />

      <LinkToDetails
        title="enroll now!"
        route={`/courses/${_id}`}
        className="absolute bottom-4 right-4 text-turquoise"
      />
    </div>
  );
}
