import { Score } from "@/components/modules/score";
import { Badge } from "@/components/modules/badge";
import { ThumbImage } from "@/components/modules/image";
import Price from "../modules/price";
import { LinkToDetails } from "@/components/modules/links";
import { CoursesType } from "@/types";

export default async function CourseSmThumb({
  _id,
  title,
  image,
  price,
  score = 0,
  discountPercent,
  categoryID,
}: CoursesType) {
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-60 max-w-60 h-75 min-w-40">
      {discountPercent > 0 && <Badge>{`${discountPercent}%`}</Badge>}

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
