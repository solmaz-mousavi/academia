import { CoursesType } from "@/types/course/course.type";
import CourseSmThumb from "../course/templates/courseSmThumb";

export default function TeacherCourses({
  teachingCourses,
}: {
  teachingCourses: CoursesType[];
}) {
  return (
    <div className="flex flex-wrap justify-start gap-x-2 gap-y-5">
      {teachingCourses.map((item) => (
        <CourseSmThumb key={item._id.toString()} {...item} />
      ))}
    </div>
  );
}
