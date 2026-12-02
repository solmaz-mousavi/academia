import { TeachingCourseDataType } from "@/types/teacher.type";
import CourseSmThumb from "../course/templates/courseSmThumb";
import NoData from "@/components/modules/noData/noData";

export default function TeacherCourses({
  teachingCourseIDs,
}: {
  teachingCourseIDs: TeachingCourseDataType[];
}) {
  return (
    <div className="flex flex-wrap justify-start gap-x-2 gap-y-5">
      {teachingCourseIDs.length ? (
        teachingCourseIDs.map((item) => (
          <CourseSmThumb key={item._id.toString()} {...item} />
        ))
      ) : (
        <NoData />
      )}
    </div>
  );
}
