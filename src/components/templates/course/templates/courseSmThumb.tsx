import Score from "@/components/modules/score/Score";
import { TeachingCourseDataType } from "@/types/teacher.type";
import Badge from "@/components/modules/badge/badge";
import ThumbImage from "@/components/modules/image/thumbImage";
import Price from "../modules/price";
import LinkToDetails from "@/components/modules/links/linkToDetails";

export default async function CourseSmThumb({
  _id,
  title,
  image,
  price,
  score = 0,
  discountPercent,
  categoryID,
}: TeachingCourseDataType) {
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-60 max-w-60 h-75 min-w-40">
      {discountPercent > 0 && <Badge title={`${discountPercent}%`} />}

      <ThumbImage image={image} sizes="300px" className="h-20 rounded-t-sm" />

      <div className="p-3">
        <p className="text-foreground font-semibold">{title}</p>
        <p className="description">{categoryID.title}</p>
        <Score score={score} />
      </div>

      <Price
        price={price}
        discountPercent={discountPercent}
        className="absolute bottom-12 right-3 left-3 py-2.5"
      />

      <LinkToDetails
        title="enroll now!"
        route={`/courses/${_id}`}
        className="absolute bottom-4 right-4 text-primary"
      />
    </div>
  );
}
