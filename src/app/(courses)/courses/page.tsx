import PageTitle from "@/components/modules/titles/pageTitle";
import CourseFiltering from "@/components/templates/course/courseFiltering/courseFiltering";
import FilteredCourses from "@/components/templates/course/courseFiltering/filteredCourses";
import { SearchParams } from "next/dist/server/request/search-params";
import { CourseDataType } from "@/types/course.type";
import { CategoryDataType } from "@/types/category.type";
import { getCategories } from "@/services/category.service";
import { getCourses } from "@/services/course.service";

async function Courses({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const courses: CourseDataType[] = await getCourses();
  const categories: CategoryDataType[] = await getCategories();
  const maxPrice: number = courses.reduce((a, b) => Math.max(a, b.price), 0);

  return (
    <>
      <PageTitle title="Courses" />
      <CourseFiltering
        categories={categories.map((item) => item.title)}
        maxPrice={maxPrice}
      />
      {courses.length > 0 && (
        <FilteredCourses
          allData={JSON.parse(JSON.stringify(courses))}
          searchParams={sp}
        />
      )}
    </>
  );
}

export default Courses;
