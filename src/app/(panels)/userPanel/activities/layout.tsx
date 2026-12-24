import { PanelTitle, SmTitle } from "@/components/modules/titles";
import PopularCourseThumb from "@/components/templates/course/templates/PopularCourseThumb";
import ActivitiesTabs from "@/components/templates/user-panel/activities/ActivitiesTabs";
import Activities from "@/components/templates/user-panel/dashboard/Activities";
import { getMostPopularCourses } from "@/services/course/course.service";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";

export default async function ActivitiesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  const popularCourses = await getMostPopularCourses();
  return (
    <div className="container p-10 pt-5 h-screen flex flex-col">
      <PanelTitle
        title="My Activities"
        description="Manage your activities here."
      />
      <div className="flex gap-5 flex-1">
        <div className="flex flex-col flex-1">
          <Activities className="mb-5" />

          <ActivitiesTabs />

          <div className="card-solid relative p-5 flex-1">{children}</div>
        </div>
        <div className="card-solid p-5 w-85 shrink-0 flex flex-col items-center gap-5">
          <SmTitle title="Our most popular course" />
          {popularCourses &&
            popularCourses.map((item) => (
              <PopularCourseThumb
                course={{ ...item, id: item._id.toString() }}
                key={item._id.toString()}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
