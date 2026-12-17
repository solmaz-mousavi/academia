import StatusBadge, {
} from "@/components/ui/badge/Status";
import { SmTitle } from "@/components/modules/titles";
import { getUserInfo } from "@/services/user/user.service";
import { CourseProgress, CourseStatus } from "@/types";
import Link from "next/link";
import { redirect } from "next/navigation";
import CourseLectures from "../modules/CourseLectures";
import { ImageWrapper } from "@/components/ui/image";
import { Info } from "@/components/ui/info";
import { Score } from "@/components/modules/score";
import { UserSmThumb } from "@/components/modules/user";
import { LinkToDetails } from "@/components/ui/links";
import LinearProgress from "@/components/ui/charts/LinearProgress";

export default async function CourseProgressLgThumb({
course
}: {course:CourseProgress}) {
  const {  _id,
  title,
  image,
  categoryID,
  topics,
  reaction,
  commentsCount,
  score,
  teacherID,
  studentsCount,
  totalLessons,
  completedLessons,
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
  console.log(image);
  return (
    <div className="card-solid relative w-75 h-105 shadow-lg">
      <ImageWrapper image={image} className="h-30 rounded-t-sm">
        <div className="flex items-center gap-4 absolute top-24 left-3 z-20">
          <Info
            value={reaction?.likeCount || 0}
            infoType="like"
            className="*:text-white"
          />
          <Info
            value={reaction?.dislikeCount || 0}
            infoType="dislike"
            className="*:text-white"
          />
          <Info
            value={commentsCount}
            infoType="comment"
            className="*:text-white"
          />
        </div>
      </ImageWrapper>

      <div className="px-4 py-2">
        <Link href={`/courses/${_id.toString()}`}>
          <SmTitle title={title} />
        </Link>

        <div className="flex items-center gap-2 mb-5">
          <p className="description">{categoryID.title}</p>

          <StatusBadge>{status}</StatusBadge>
        </div>
        <Score score={score} />
        <UserSmThumb {...teacherID} />
        <Info value={`${studentsCount} students`} infoType="user" />

        <CourseLectures topics={topics} className="items-start font-semibold" />

        <LinearProgress
          total={totalLessons}
          completed={completedLessons}
          tag="lessons"
          className="absolute bottom-12 left-4 right-4"
        />
      </div>

      <LinkToDetails
        title="Keep Learning"
        route={`/courses/${_id}`}
        className="absolute bottom-4 right-4 text-primary"
      />
    </div>
  );
}
