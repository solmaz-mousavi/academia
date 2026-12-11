import NoData from "@/components/modules/noData/noData";
import CourseProgressFiltering from "@/components/templates/userpanel/course/courseProgressFiltering";
import FilteredCourseProgress from "@/components/templates/userpanel/course/filteredCourseProgress";
import { hexco } from "@/configs/fonts";
import { SearchParams } from "@/filtering/courseFiltering";
import { getUserPurchasedCourses, getCategories, getUserInfo } from "@/services";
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
    <div className="container py-10" data-aos="fade-in">
      <h1
        className={`${hexco.className} text-foreground/80 text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight text-wrap`}
                >
        My Courses
      </h1>
      <p>Manage your courses and continue learning.</p>

      {courses.length > 0 ? (
        <div className="card blur-background">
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
