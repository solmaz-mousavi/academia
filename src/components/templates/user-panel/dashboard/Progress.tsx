import { SmTitle } from "@/components/modules/titles";
import { getLimitedUserPurchasedCourses } from "@/services/course/course.service";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";
import { CourseProgressThumb } from "../../course";
import { LinkToDetails } from "@/components/ui/links";
import { LuBookOpen } from "react-icons/lu";

export default async function Progress() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }

  // get limitted courses
  const courses = await getLimitedUserPurchasedCourses();

  return (
    <>
      <div className="flex items-center justify-between">
        <SmTitle className="text-foreground/80 mb-2">
          <LuBookOpen
            className="font-semibold text-primary size-5"
            strokeWidth={3}
          />
          Course Progress
        </SmTitle>
        <LinkToDetails
          title="View All Courses"
          route="/userpanel/courses"
          className="text-primary font-semibold"
        />
      </div>

      <div className="grid grid-cols-2 gap-5">
        {courses.map((item) => (
          <CourseProgressThumb key={item._id.toString()} course={{...item}} />
        ))}
      </div>
      
    </>
  );
}
