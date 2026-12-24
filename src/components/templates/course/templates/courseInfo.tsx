import { SmTitle } from "@/components/modules/titles";
import { ImageWrapper } from "@/components/ui/image";
import Link from "next/link";
import { CourseInfoProps } from "@/types/course/courseProps.type";
import { FaPlay } from "react-icons/fa";
import CoursesTabs from "../modules/CoursesTabs";

export default async function CourseInfo({
  course,
  className,

}: CourseInfoProps) {
  const { _id,description, teacherID, topics } = course;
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
    <div className={`flex items-stretch gap-5 ${className}`}>



      <div className="card-solid p-5 flex-1">
        <SmTitle title="Description:" />
        <p className="description py-5">{description}</p>
      </div>






      <div className="card-solid p-5 flex-center flex-col w-50 shrink-0">
        <div className="size-13 rounded-full bg-primary/10 text-primary flex-center">
          <FaPlay className="size-7" />
        </div>
        <div className="flex-center flex-col">
          <SmTitle className="text-foreground/80">
            {lectures || "no"} lectures
          </SmTitle>

          {lectures ? (
            <p className="text-center text-foreground/60 font-semibold pt-2">{`${hour} hours and ${min} minutes`}</p>
          ) : (
            <></>
          )}
        </div>
      </div>

        <div className="card-solid p-5 w-50 shrink-0">
      <Link href={`/courses/team/${teacherID._id}`} className="flex-center flex-col h-full">
          <ImageWrapper
            src={teacherID.image}
            alt={teacherID.username}
            sizes="60px"
            className="rounded-full! w-12 h-12 mb-3"
          />

          <SmTitle
            className="text-foreground/80 text-wrap"
            title={teacherID.username}
          />
      </Link>
        </div>
  









    </div>
  );
}
