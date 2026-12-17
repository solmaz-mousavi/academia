import { CoursesType } from "@/types";
import CourseSmThumb from "../course/templates/CourseSmThumb";

export default function TeacherCourses({
  teachingCourses,
}: {
  teachingCourses: CoursesType[];
}) {
  return (
    <div className="flex flex-wrap justify-start gap-x-2 gap-y-5">
      {teachingCourses.map((item) => (
        <CourseSmThumb key={item._id.toString()} course={{...item}} />
      ))}
    </div>
  );
}
