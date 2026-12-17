import { SmTitle } from "@/components/modules/titles";
import { CategoriesType } from "@/types";
import { ImageWrapper } from "@/components/ui/image";

export default function CategoryThumb({
  category,
}: {
  category: CategoriesType;
}) {
  const { title, image, coursesCount } = category;

  return (
    <div className="card-solid flex-center flex-col py-12 w-50">
      <ImageWrapper
        src={image}
        alt={title}
        sizes="120px"
        className="w-15 h-15"
      />

      <SmTitle title={title} />
      <p className="description text-base">
        {coursesCount} courses
      </p>
    </div>
  );
}
