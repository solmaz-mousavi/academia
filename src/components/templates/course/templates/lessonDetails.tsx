import { Types } from "mongoose";
import CourseDropDown from "./CourseDropDown";
import { TopicType } from "@/types";

export default function LessonDetails({
  topics,
  completedLessons,
}: {
  topics: TopicType[];
  completedLessons?:Types.ObjectId[];
}) {
  const orderedTopics = topics.sort((a, b) => a.order - b.order);
  return (
    <div>
      {orderedTopics &&
        orderedTopics.map((item) => (
          <CourseDropDown
            links={JSON.parse(JSON.stringify(item.lessons))}
            completedLessons={JSON.parse(JSON.stringify(completedLessons))}
            item={JSON.parse(JSON.stringify(item))}
            key={item._id?.toString()}
          />
        ))}
    </div>
  );
}
