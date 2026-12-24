import { Score } from "@/components/modules/score";
import { Badge } from "@/components/ui/badge";
import Price from "../modules/Price";
import { CoursesType } from "@/types";
import ImageWrapper from "@/components/ui/image/Image-wrapper/ImageWrapper";
import { UserSmThumb } from "@/components/modules/user";
import { Info } from "@/components/ui/info";
import Link from "next/link";

export default async function PopularCourseThumb({
  course,
}: {
  course: CoursesType & { id: string };
}) {
  const {
    id,
    title,
    image,
    score = 0,
    discountPercent,
    price,
    reaction,
    studentsCount,
    teacherID,
  } = course;

  return (
    <Link href={`/courses/${id}`}>
      <div className="border border-foreground/10 shadow-sm rounded-md relative w-60 max-w-60 pb-8 min-w-40">
        {discountPercent > 0 && <Badge>{`${discountPercent}%`}</Badge>}

        <ImageWrapper
          src={image}
          sizes="300px"
          loading="lazy"
          className="h-20 rounded-b-none"
        />

        <div className="px-3 py-1">
          <p className="text-foreground font-semibold">{title}</p>
          <UserSmThumb {...teacherID} />
          <Score score={score} />
          <div className="flex items-center gap-4">
            <Info value={studentsCount} infoType="user" className="" />
            <Info
              value={reaction?.likeCount || 0}
              infoType="like"
              className=""
            />
            <Info
              value={reaction?.dislikeCount || 0}
              infoType="dislike"
              className=""
            />
          </div>
        </div>

        <Price
          price={price}
          discountPercent={discountPercent}
          className="bg-transparent shadow-none *:text-primary w-fit absolute right-3"
        />
      </div>
    </Link>
  );
}
