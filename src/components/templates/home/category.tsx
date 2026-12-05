import CategoryModel from "@/models/category";
import Link from "next/link";
import CategoryThumb from "../category/categoryThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";

export default async function Category() {

  const categories = await CategoryModel.aggregate([
  {
    $lookup: {
      from: "courses",
      localField: "_id",
      foreignField: "categoryID",
      as: "courses",
    },
  },
]);

  return (
    <section className="py-10 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Our Categories"
          mainTitle="Browse Our Online Courses"
        />

        <div className="flex flex-wrap gap-5 px-2 md:px-0" data-aos="fade-up">
          {categories &&
            categories.map((item) => (
              <Link
                href={`/courses?category=${item.title}`}
                key={item._id.toString()}
                className="grow"
              >
                <CategoryThumb category={item} />
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
