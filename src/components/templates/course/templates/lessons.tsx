import { SmTitle, SectionTitle } from "@/components/modules/titles";
import LessonVideo from "./LessonVideo";
import LessonDetails from "./LessonDetails";
import { Rate } from "@/components/modules/score";
import { NoData } from "@/components/ui/no-data";
import { LessonsProps } from "@/types/course/courseProps.type";
import CoursesTabs from "../modules/CoursesTabs";
import { getUserInfo } from "@/services/user/user.service";
import { CourseProgressModel } from "@/models";
import { Types } from "mongoose";
import KeepLearning from "../../user-panel/dashboard/KeepLearning";
import CurveBackground from "@/components/modules/background/CurveBackground";

export default async function Lessons({
  courseID,
  topics,
  purchased = false,

  children,
}: LessonsProps) {
  const user = await getUserInfo();
  const progress: {
    completedLessons: { lessonID: Types.ObjectId; completedAt: Date }[];
  } = await CourseProgressModel.findOne({
    userID: user?._id,
    courseID: new Types.ObjectId(courseID),
  })
    .select("completedLessons")
    .lean();
  const completedLessons: Types.ObjectId[] =
    progress?.completedLessons.map((item) => item.lessonID) ?? [];

  return (
    <>
      <SectionTitle
        topTitle="Course details and attachments"
        mainTitle="Select a Lesson to see the lecture, notes and attachments"
      />

      <div className="flex gap-5">
        <div className="flex-1">
          <div className="card-solid p-5 mb-5">
            <LessonVideo
              purchased={purchased}
              courseID={courseID}
              topics={topics}
            />
          </div>
          <div>
            <CoursesTabs courseID={courseID} />
            <div className="card-solid p-5">{children}</div>
          </div>
        </div>

        <div className="relative shrink-0 w-105 flex flex-col gap-5 card-solid p-5 pb-60">
          <CurveBackground />

          <KeepLearning className="absolute bottom-5 left-5 right-5 flex-center w-auto bg-pure-background/80 shadow-md" />

          <div className="relative z-2">
            <SmTitle title="Lectures of the course" />
            {topics.length > 0 ? (
              <LessonDetails
                topics={topics}
                completedLessons={completedLessons}
              />
            ) : (
              <NoData
                title="There is not any lessons yet."
                className="card-solid"
              />
            )}

            <Rate
              documentID={courseID}
              documentName="COURSE"
              className="flex-center flex-col"
            />
          </div>
        </div>
      </div>
    </>
  );
}
