import SmTitle from "@/components/modules/titles/smTitle";
import LessonModel from "@/models/lesson.model";
import { Lesson } from "@/types/lesson.type";
import { isValidObjectId } from "mongoose";
import { CourseTopicsType } from "@/types/course.type";
import LessonVideo from "./lessonVideo";
import LessonDetails from "./lessonDetails";

export default async function Lessons({
  courseID,
  lessonID,
  topicIDs,
}: {
  courseID: string;
  lessonID?: string;
  topicIDs: CourseTopicsType[];
}) {
  let lesson: Lesson | null = null;
  if (lessonID && isValidObjectId(lessonID)) {
    lesson = await LessonModel.findOne(
      { _id: lessonID },
      "title order video duration attachment desc"
    );
  }

  return (
    <div className="">
      <SmTitle title="Lessons:" />
      {lesson && <LessonVideo lesson={lesson} courseID={courseID} />}

      <div className="flex flex-col lg:flex-row gap-5">
        <div className="w-full lg:w-1/2">
          <LessonDetails topicIDs={topicIDs} />
        </div>
        <div className="w-full lg:w-1/2">
          <SmTitle
            title="Description:"
            className="text-turquoise pt-5 lg:pt-0"
          />
          {lesson && <p className="desc">{lesson.desc}</p>}
        </div>
      </div>
    </div>
  );
}
