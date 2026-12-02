import Image from "next/image";
import { Category as CategoryDataType } from "@/types/category.type";
import NoCourseImage from "@/components/modules/image/noCourseImage";
import SmTitle from "@/components/modules/titles/smTitle";

export default function CategoryThumb({
  category,
}: {
  category: CategoryDataType;
}) {
  const { title, image, courseIDs } = category;

  return (
    <div className="flex-center flex-col rounded-sm bg-white shadow py-12 min-w-40">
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
      <p className="desc">{courseIDs?.length} courses</p>
    </div>
  );
}
