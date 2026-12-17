import { SmTitle } from "@/components/modules/titles";
import CourseLectures from "../modules/CourseLectures";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";
import { CourseProgress, CourseStatus } from "@/types";
import RoundProgress from "@/components/ui/charts/RoundProgress";
import StatusBadge, {
} from "@/components/ui/badge/Status";
import Link from "next/link";

export default async function CourseProgressThumb({
course
}: {course:CourseProgress}) {
  const {  _id,
  title,
  categoryID,
  topics,
  progress,} = course;
  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  if (!purchased) {
    redirect("/403");
  }

  const status: CourseStatus =
    progress === 0
      ? "notstarted"
      : progress === 100
        ? "completed"
        : "inprogress";

  return (
    <div className="flex items-center justify-between border border-foreground/10 shadow-sm rounded-md p-5">
      <div>
        <Link href={`/courses/${_id.toString()}`}>
          <SmTitle title={title} />
        </Link>
        <div className="flex items-center gap-2 mb-2">
          <p className="description">{categoryID.title}</p>

          <StatusBadge>{status}</StatusBadge>
        </div>

        <CourseLectures topics={topics} className="items-start font-semibold" />
      </div>
      <RoundProgress value={progress} />
    </div>
  );
}
