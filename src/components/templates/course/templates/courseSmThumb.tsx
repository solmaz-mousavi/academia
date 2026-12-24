import { Score } from "@/components/modules/score";
import { Badge } from "@/components/ui/badge";
import Price from "../modules/Price";
import { LinkToDetails } from "@/components/ui/links";
import { CoursesType } from "@/types";
import ImageWrapper from "@/components/ui/image/Image-wrapper/ImageWrapper";

export default async function CourseSmThumb({
course
}: {course:CoursesType}) {
  const {  _id,
  title,
  image,
  price,
  score = 0,
  discountPercent,
  categoryID,} = course
  console.log(course)
  return (
    <div className="card-solid relative w-60 max-w-60 h-75 min-w-40">
      {discountPercent > 0 && <Badge>{`${discountPercent}%`}</Badge>}

      <ImageWrapper src={image} sizes="300px" className="h-20 rounded-b-none"/>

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
        className="absolute bottom-4 right-4 *:text-primary"
      />
    </div>
  );
}
