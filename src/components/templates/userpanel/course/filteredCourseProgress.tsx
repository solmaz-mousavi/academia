import {
  courseStatusFiltering,
  SearchParams,
} from "@/filtering/courseFiltering";
import Pagination from "@/components/modules/pagination/pagination";
import NoData from "@/components/modules/noData/noData";
import { CourseProgress } from "@/services/course.service";
import CourseProgressThumb from "../../course/templates/courseProgressThumb";

export default function FilteredCourseProgress({
  allData,
  searchParams,
}: {
  allData: CourseProgress[];
  searchParams: SearchParams;
}) {
  const filteredCourses = courseStatusFiltering(allData, searchParams);

  return (
    <div className="py-10">
      <div className="flex justify-center md:justify-between gap-5 flex-wrap">
        {filteredCourses?.data.length ? (
          filteredCourses.data.map((item) => (
            <CourseProgressThumb key={item._id.toString()} {...item} />
          ))
        ) : (
          <NoData />
        )}
      </div>
      <div>
        <Pagination dataLength={filteredCourses.dataLength} />
      </div>
    </div>
  );
}
