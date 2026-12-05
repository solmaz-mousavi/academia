import CourseDropDown from "./courseDropDown";
import { CourseTopicType } from "@/types/course.type";

export default function LessonDetails({
  topics,
}: {
  topics: CourseTopicType[];
}) {
  const orderedTopics = topics.sort((a, b) => a.order - b.order);
  return (
    <div className="border border-gray/40 rounded-sm p-2 bg-pureBackground">
      {orderedTopics &&
        orderedTopics.map((item) => (
          <CourseDropDown
            links={JSON.parse(JSON.stringify(item.lessons))}
            item={JSON.parse(JSON.stringify(item))}
            key={item._id?.toString()}
          />
        ))}
    </div>
  );
}
