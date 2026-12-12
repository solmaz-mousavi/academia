import NoData from "@/components/modules/noData/noData";
import { PanelTitle, SmTitle } from "@/components/modules/titles";
import CourseProgressFiltering from "@/components/templates/userpanel/course/courseProgressFiltering";
import FilteredCourseProgress from "@/components/templates/userpanel/course/filteredCourseProgress";
import { hexco } from "@/configs/fonts";
import { SearchParams } from "@/filtering/courseFiltering";
import { getCategories } from "@/services/course/category.service";
import { getUserPurchasedCourses } from "@/services/course/course.service";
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
  const courses = await getUserPurchasedCourses();
  const categories = await getCategories();

  return (
    <div className="px-2 pb-10">
      <PanelTitle title="My Courses" description="Manage your courses and continue learning." />

      {courses.length > 0 ? (
        <div className="card-blur">
          <CourseProgressFiltering categories={categories.map((item) => item.title)} />
          <FilteredCourseProgress
            allData={JSON.parse(JSON.stringify(courses))}
            searchParams={sp}
          />
        </div>
      ) : (
        <NoData className="*:text-white!" />
      )}
    </div>
  );
}
