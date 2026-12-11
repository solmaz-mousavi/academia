import Score from "@/components/modules/score/Score";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import SmTitle from "@/components/modules/titles/smTitle";
import TeacherSmThumb from "../../../modules/user/userSmThumb";
import CourseLectures from "../modules/courseLectures";
import { getUserInfo } from "@/services/user/user.service";
import Info from "@/components/modules/info/Info";
import ImageWrapper from "@/components/modules/image/ImageWrapper";
import { CourseProgress } from "@/services/course.service";
import Progress from "../modules/progress";
import { redirect } from "next/navigation";

export default async function CourseProgressThumb({
  _id,
  title,
  image,
  categoryID,
  teacherID,
  topics,
  score = 0,
  reaction,
  commentsCount = 0,
  studentsCount = 0,
  totalLessons,
  completedLessons,
  progress,
}: CourseProgress) {
  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  if (!purchased) {
    redirect("/403");
  }
  return (
    <div className="relative rounded-sm bg-pureBackground shadow w-75 max-w-75 h-110 min-w-40">

      <ImageWrapper image={image} className="h-30 rounded-t-sm">
        <div className="px-3 flex items-center gap-4 absolute top-24 z-20">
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

      <div className="px-4 py-3">
        <SmTitle title={title} />
        <p className="description">{categoryID.title}</p>
        <Score score={score} />
        <TeacherSmThumb {...teacherID} />
        <Info
          value={`${studentsCount} students`}
          infoType="user"
          className="mb-2"
        />
        <CourseLectures topics={topics} className="flex-col items-start"/>
      </div>

      <Progress
        totalLessons={totalLessons}
        completedLessons={completedLessons}
        progress={progress}
        className="absolute bottom-9 right-4 left-4 py-2.5"
      />

      <LinkToDetails
        title={progress === 100 ? "You have done! Review?" : "keep going"}
        route={`/courses/${_id}`}
        className="absolute bottom-4 right-4 text-primary uppercase"
      />
    </div>
  );
}
