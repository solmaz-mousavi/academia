import NoData from "@/components/modules/no-data/NoData";
import { PanelTitle } from "@/components/modules/titles";
import CourseProgressFiltering from "@/components/templates/userpanel/course/CourseProgressFiltering";
import FilteredCourseProgress from "@/components/templates/userpanel/course/FilteredCourseProgress";
import { SearchParams } from "@/filtering/courseFiltering";
import { getCategories } from "@/services/course/category.service";
import { getUserCourses } from "@/services/course/course.service";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";

export default async function Courses({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  const sp = await searchParams;
  const courses = await getUserCourses();
  const categories = await getCategories();

  return (
    <div className="container px-10 py-5">
      <PanelTitle
        title="My Courses"
        description="Manage your courses and continue learning."
      />

      {courses.length > 0 ? (
        <>
          <CourseProgressFiltering
            categories={categories.map((item) => item.title)}
          />
          <FilteredCourseProgress
            allData={JSON.parse(JSON.stringify(courses))}
            searchParams={sp}
          />
        </>
      ) : (
        <NoData />
      )}
    </div>
  );
}
