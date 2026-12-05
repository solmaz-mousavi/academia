import Image from "next/image";
import { CategoryDataType } from "@/types/category.type";
import NoCourseImage from "@/components/modules/image/noCourseImage";
import SmTitle from "@/components/modules/titles/smTitle";

export default function CategoryThumb({
  category,
}: {
  category: CategoryDataType;
}) {
  const { title, image, coursesCount } = category;

  return (
    <div className="flex-center flex-col rounded-sm bg-pureBackground shadow py-12 w-50">
      {image ? (
        <Image
          src={image}
          alt={title}
          width={120}
          height={120}
          className="w-15 h-15"
        />
      ) : (
        <NoCourseImage />
      )}
      <SmTitle title={title} />
      <p className="description text-base font-semibold">
        {coursesCount} courses
      </p>
    </div>
  );
}
