import Info from "@/components/modules/info/Info";
import mongoose from "mongoose";

export default function CourseLectures({
  topics,
}: {
  topics: {
    _id: mongoose.Types.ObjectId;
    title: string;
    lessons: {
      _id: mongoose.Types.ObjectId;
      title: string;
      duration: number;
    }[];
  }[];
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
    <div className="flex items-center flex-wrap gap-2">
      <p className="text-foreground/60 text-sm/snug">{lectures || "no"} lectures</p>

      {lectures && (
        <Info infoType="duration" value={`${hour} hours and ${min} minutes`} />
      )}
    </div>
  );
}
