import Info from "@/components/modules/info/Info";
import { CourseTopicsType } from "@/types/course.type";
import { TopicIDsDataType } from "@/types/teacher.type";

export default function CourseLectures({
  topicIDs,
}: {
  topicIDs: CourseTopicsType[] | TopicIDsDataType[];
}) {
  let duration = 0;
  let lectures = 0;
  topicIDs.forEach((item) => {
    if (item.lessonIDs) {
      lectures = lectures + item.lessonIDs.length;
      duration = duration + item.lessonIDs.reduce((a, b) => a + b.duration, 0);
    }
  });
  const hour = Math.floor(duration / 60 / 60);
  const min = Math.floor((duration - hour * 60 * 60) / 60);

  return (
    <>
      <p className="text-turquoise text-sm/snug">{lectures || "no"} lectures</p>

      {lectures ? (
        <Info infoType="duration" value={`${hour} hours and ${min} minutes`} />
      ) : (
        <></>
      )}
    </>
  );
}
