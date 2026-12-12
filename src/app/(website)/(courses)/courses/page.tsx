import PageTitle from "@/components/modules/titles/pageTitle";
import CourseFiltering from "@/components/templates/course/courseFiltering/courseFiltering";
import FilteredCourses from "@/components/templates/course/courseFiltering/filteredCourses";
import { getFinalPrice, SearchParams } from "@/filtering/courseFiltering";
import NoData from "@/components/modules/noData/noData";
import { getCourses } from "@/services/course/course.service";
import { getCategories } from "@/services/course/category.service";

async function Courses({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const courses = await getCourses();
  const categories = await getCategories();
  const maxPrice =
    courses.length > 0
      ? courses.reduce((a, b) => Math.max(a, getFinalPrice(b)), 0)
      : 0;

  return (
    <>
      <PageTitle title="Courses" />
      {courses.length > 0 ? (
        <>
          <CourseFiltering
            categories={categories.map((item) => item.title)}
            maxPrice={maxPrice}
          />
          <FilteredCourses
            allData={JSON.parse(JSON.stringify(courses))}
            searchParams={sp}
          />
        </>
      ) : (
        <NoData />
      )}
    </>
  );
}

export default Courses;
