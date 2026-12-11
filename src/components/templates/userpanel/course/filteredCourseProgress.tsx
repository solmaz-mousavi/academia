import {
  courseStatusFiltering,
  SearchParams,
} from "@/filtering/courseFiltering";
import { Pagination } from "@/components/modules/pagination";
import { NoData } from "@/components/modules/noData";
import { CourseProgressThumb } from "@/components/templates/course";
import { CourseProgress } from "@/types";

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
