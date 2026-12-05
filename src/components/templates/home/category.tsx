import Link from "next/link";
import CategoryThumb from "../category/categoryThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";
import { getCategories } from "@/services/category.service";

export default async function Category() {
  const categories = await getCategories();
  return (
    <section className="py-10 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Our Categories"
          mainTitle="Browse Our Online Courses"
        />

        <div className="flex justify-center items-center flex-wrap gap-4 px-2 md:px-0" data-aos="fade-up">
          {categories &&
            categories.map((item) => (
              <Link
                href={`/courses?category=${item.title}`}
                key={item._id.toString()}
              >
                <CategoryThumb category={item} />
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
