import PageTitle from "@/components/modules/titles/pageTitle";
import CourseFiltering from "@/components/templates/course/course-filtering/CourseFiltering";
import FilteredCourses from "@/components/templates/course/course-filtering/FilteredCourses";
import { SearchParams } from "@/filtering/courseFiltering";
import { getCourses, getMaxCoursePrice } from "@/services/course/course.service";
import { getCategories } from "@/services/course/category.service";
import CourseTitle from "@/components/templates/course/templates/CourseTitle";
import { PiBookOpenFill } from "react-icons/pi";

async function Courses({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;

  const [coursesResult, categories, maxPrice] = await Promise.all([
    getCourses(sp),
    getCategories(),
    getMaxCoursePrice(),
  ]);

  return (
    <>
      <PageTitle title="Courses" Icon={PiBookOpenFill}>
        <CourseTitle />
      </PageTitle>

      <CourseFiltering
        categories={categories.map((item) => item.title)}
        maxPrice={maxPrice}
      />

      <FilteredCourses
        data={JSON.parse(JSON.stringify(coursesResult.data))}
        pagination={coursesResult.pagination}
        view={Array.isArray(sp.view) ? sp.view[0] : sp.view}
      />
    </>
  );
}

export default Courses;