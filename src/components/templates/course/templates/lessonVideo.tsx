"use client";
import { LessonType } from "@/types/course/course.type";
import { useRef } from "react";
import axios from "axios";

export default function LessonVideo({
  lesson,
  purchased = false,
  courseID,
}: {
  lesson: LessonType;
  purchased?: boolean;
  courseID: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);
  const handleTimeUpdate = async () => {
    const video = videoRef.current;

    if (!video || !video.duration) return;

    const percentage = (video.currentTime / video.duration) * 100;

    if (percentage >= 80 && !completedRef.current) {
      completedRef.current = true;

      try {
        await axios.post("/api/progress", {
          courseID,
          lessonID: lesson._id.toString(),
        });
      } catch (error) {
        completedRef.current = false;
        console.error(error);
      }
    }
  };

  return (
    <div className="w-full mb-10">
      {!purchased ? (
        <div className="bg-foreground flex-center p-10 rounded-sm text-background text-wrap">
          You haven{"'"}t purchased this course.
        </div>
      ) : lesson ? (
        <video
          src={lesson.video}
          controls
          className="rounded-sm"
          ref={videoRef}
          onTimeUpdate={handleTimeUpdate}
        ></video>
      ) : (
        <div className="bg-foreground flex-center p-10 rounded-sm text-background text-wrap">
          There isn{"'"}t any video to show. Please select a lesson below.
        </div>
      )}
    </div>
  );
}
