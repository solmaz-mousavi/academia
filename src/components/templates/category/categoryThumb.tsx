import Image from "next/image";
import { NoImage } from "@/components/modules/image";
import { SmTitle } from "@/components/modules/titles";
import { CategoriesType } from "@/types";

export default function CategoryThumb({
  category,
}: {
  category: CategoriesType;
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
        <NoImage />
      )}
      <SmTitle title={title} />
      <p className="description text-base font-semibold">
        {coursesCount} courses
      </p>
    </div>
  );
}
