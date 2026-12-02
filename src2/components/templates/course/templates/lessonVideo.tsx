import SmTitle from "@/components/modules/titles/smTitle";
import { Lesson } from "@/types/lesson.type";
import { getUserInfo } from "@/utils/getUserInfo";

export default async function LessonVideo({
  lesson,
  courseID,
}: {
  lesson: Lesson;
  courseID: string;
}) {
  const purchasedCourses = (await getUserInfo())?.purchasedCourseIDs;
  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === courseID.toString());

  return (
    <>
      <SmTitle
        title={`${lesson ? lesson.title : "Select a Lesson to see the video:"}`}
      />

      <div className="w-full mx-auto mb-5">
        {!purchased ? (
          <div className="bg-gray-dark flex-center p-10 rounded-sm text-white text-wrap">
            You haven{"'"}t purchased this course.
          </div>
        ) : lesson ? (
          <video src={lesson.video} controls></video>
        ) : (
          <div className="bg-gray-dark flex-center p-10 rounded-sm text-white text-wrap">
            There isn{"'"}t any video to show. Please select a lesson below.
          </div>
        )}
      </div>
    </>
  );
}
