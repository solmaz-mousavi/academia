import Info from "@/components/modules/info/Info";
import { TopicBasicType } from "@/types/course/course.type";

export default function CourseLectures({
  topics,
  className,
}: {
  topics: TopicBasicType[];
  className?:string;
}) {
  let duration = 0;
  let lectures = 0;
  topics.forEach((item) => {
    if (item.lessons) {
      lectures = lectures + item.lessons.length;
      duration = duration + item.lessons.reduce((a, b) => a + b.duration, 0);
    }
  });
  const hour = Math.floor(duration / 60 / 60);
  const min = Math.floor((duration - hour * 60 * 60) / 60);

  return (
    <div className={`flex items-center flex-wrap gap-x-2 ${className}`}>
      <p className="text-foreground/60 text-sm/snug">
        {lectures || "no"} lectures
      </p>

      {lectures ? (
        <Info infoType="duration" value={`${hour} hours and ${min} minutes`} />
      ) : (
        <></>
      )}
    </div>
  );
}
