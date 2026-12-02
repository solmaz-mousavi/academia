import CategoryModel from "@/models/category";
import { CategoryDataType } from "@/types/category.type";
import Link from "next/link";
import CategoryThumb from "../category/categoryThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";

export default async function Category() {
  const categories: CategoryDataType[] = await CategoryModel.find({}).lean();

  return (
    <section className="py-10 bg-bg">
      <div className="container-lg">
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
