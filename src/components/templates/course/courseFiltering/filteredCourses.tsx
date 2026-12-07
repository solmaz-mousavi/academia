import { courseFiltering } from "@/filtering/courseFiltering";
import NoData from "@/components/modules/noData/noData";
import Pagination from "@/components/modules/pagination/pagination";
import { SearchParams } from "next/dist/server/request/search-params";
import { CourseDataType } from "@/types/course.type";
import CourseThumb from "../templates/courseThumb";
import CourseList from "../templates/courseList";

export default function FilteredCourses({
  allData,
  searchParams,
}: {
  allData: CourseDataType[];
  searchParams: SearchParams;
}) {

  const filteredCourses = courseFiltering(allData, searchParams);

  const view = searchParams.view;
  return (
    <div className="bg-background pb-10">
      <div className="container">
        <div className="flex justify-center md:justify-between gap-5 flex-wrap">
          {filteredCourses?.data.length ? (
            filteredCourses.data.map((item) =>
              view === "grid" ? (
                <CourseThumb key={item._id.toString()} {...item} />
              ) : (
                <CourseList key={item._id.toString()} {...item} />
              ),
            )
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
