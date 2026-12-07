import { Lesson } from "@/types/lesson.type";

export default async function LessonVideo({
  lesson,
  purchased = false,
}: {
  lesson: Lesson;
  purchased?: boolean;
}) {
  return (
    <div className="w-full mb-10">
      {!purchased ? (
        <div className="bg-foreground flex-center p-10 rounded-sm text-background text-wrap">
          You haven{"'"}t purchased this course.
        </div>
      ) : lesson ? (
        <video src={lesson.video} controls className="rounded-sm"></video>
      ) : (
        <div className="bg-foreground flex-center p-10 rounded-sm text-background text-wrap">
          There isn{"'"}t any video to show. Please select a lesson below.
        </div>
      )}
    </div>
  );
}
