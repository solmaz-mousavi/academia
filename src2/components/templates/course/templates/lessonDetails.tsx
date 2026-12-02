import { CourseTopicsType } from "@/types/course.type";
import CourseDropDown from "./courseDropDown";

export default function LessonDetails({
  topicIDs,
}: {
  topicIDs: CourseTopicsType[];
}) {
  const orderedTopics = topicIDs.sort((a, b) => a.order - b.order);
  return (
    <div className="border border-gray rounded-sm p-1">
      {orderedTopics &&
        orderedTopics.map((item) => (
          <CourseDropDown
            links={JSON.parse(JSON.stringify(item.lessonIDs))}
            item={JSON.parse(JSON.stringify(item))}
            key={item._id.toString()}
          />
        ))}
    </div>
  );
}
