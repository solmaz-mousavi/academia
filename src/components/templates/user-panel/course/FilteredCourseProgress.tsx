import {
  courseStatusFiltering,
  SearchParams,
} from "@/filtering/courseFiltering";
import { Pagination } from "@/components/modules/pagination";
import { NoData } from "@/components/modules/no-data";
import { CourseProgress } from "@/types";
import CourseProgressLgThumb from "../../course/templates/CourseProgressLgThumb";

export default function FilteredCourseProgress({
  allData,
  searchParams,
}: {
  allData: CourseProgress[];
  searchParams: SearchParams;
}) {
  const filteredCourses = courseStatusFiltering(allData, searchParams);

  return (
    <div className="mt-5">
      <div className="flex justify-center md:justify-start gap-5 flex-wrap">
        {filteredCourses?.data.length ? (
          filteredCourses.data.map((item) => (
            <CourseProgressLgThumb key={item._id.toString()} {...item} />
          ))
        ) : (
          <NoData />
        )}
      </div>
      <div>
        <Pagination dataLength={filteredCourses.dataLength} />
        {filteredCourses.dataLength > 4 && (
          <div className="absolute bottom-0 left-0 right-0">
            <Pagination dataLength={filteredCourses.dataLength} />
          </div>
        )}
      </div>
    </div>
  );
}
