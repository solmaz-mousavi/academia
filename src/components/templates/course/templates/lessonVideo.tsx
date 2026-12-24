"use client";
import { useRef } from "react";
import axios from "axios";
import { LessonVideoProps } from "@/types/course/courseProps.type";
import { SmTitle } from "@/components/modules/titles";
import { LessonType } from "@/types";
import { InvalidData, NoData } from "@/components/ui/no-data";
import { useSearchParams } from "next/navigation";

export default function LessonVideo({

topics,
  purchased = false,
  courseID,
}: LessonVideoProps) {


  const searchParams = useSearchParams();
   const lessonID  = searchParams.get("lessonID")?.toString();
     let lesson:LessonType|undefined;
     for (const topic of topics) {
       lesson = topic.lessons.find((item) => item._id?.toString() === lessonID);
       if (lesson) break;
     }


  const videoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);



  const handleTimeUpdate = async () => {


    const video = videoRef.current;

    if (!video || !video.duration) return;

    const percentage = (video.currentTime / video.duration) * 100;

    if (percentage >= 80 && !completedRef.current) {
      completedRef.current = true;

      try {
        await axios.post("/api/course/progress", {
          courseID,
          lessonID: lesson?._id.toString(),
        });
      } catch (error) {
        completedRef.current = false;
        console.error(error);
      }
    }
  };

  return (
    <div>
   {lesson && <SmTitle title={lesson.title} />}

      {!purchased ? (
        <NoData title="You haven't purchased this course"/>

      ) : lesson ? (
        <video
          src={lesson.video}
          controls
          className="rounded-sm"
          ref={videoRef}
          onTimeUpdate={handleTimeUpdate}
        ></video>
      ) : (
        <NoData title="There isn't any video to show. Please select a lesson below"/>
      )}

                 <div>
                                  {lesson?.attachment && (
                                    <div className="py-5">
                                    <SmTitle title="Attchments:" />
                                    
                            <a
                              href={lesson.attachment}
                              className="block w-fit px-4 text-center rounded-sm bg-primary text-background py-2 cursor-pointer hover:text-pureBackground"
                              download
                              >
                              Click To Download Attachment
                            </a>
                              </div>
                          )}
        
        {lesson?.description && <div className="py-5"><SmTitle title="Description:" /><p className="description">{lesson.description}</p></div>}


      </div>
    </div>
  );
}
