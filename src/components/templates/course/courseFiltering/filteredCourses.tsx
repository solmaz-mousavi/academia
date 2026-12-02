import { courseFiltering } from "@/filtering/courseFiltering";
import NoData from "@/components/modules/noData/noData";
import Pagination from "@/components/modules/pagination/pagination";
import { SearchParams } from "next/dist/server/request/search-params";
import { CourseDataType } from "@/types/course.type";
import CourseThumb from "../templates/courseThumb";

export default function FilteredCourses({
  allData,
  searchParams,
}: {
  allData: CourseDataType[];
  searchParams: SearchParams;
}) {
  const filteredCourses = courseFiltering(allData, searchParams);

  return (
    <div className="bg-bg pb-10">
      <div className="container-lg">
        <div className="flex justify-center gap-5 flex-wrap">
          {filteredCourses.data.length ? (
            filteredCourses.data.map((item) => (
              <CourseThumb key={item._id.toString()} {...item} />
            ))
          ) : (
            <NoData />
          )}
        </div>
        <div>
          <Pagination dataLength={filteredCourses.dataLength} />
        </div>
      </div>
    </div>
  );
}
