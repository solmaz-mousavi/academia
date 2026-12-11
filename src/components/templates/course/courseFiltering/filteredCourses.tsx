import { courseFiltering, SearchParams } from "@/filtering/courseFiltering";
import Pagination from "@/components/modules/pagination/pagination";
import { CoursesType } from "@/types/course/course.type";
import CourseThumb from "../templates/courseThumb";
import CourseList from "../templates/courseList";
import NoData from "@/components/modules/noData/noData";

export default function FilteredCourses({
  allData,
  searchParams,
}: {
  allData: CoursesType[];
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
              view === "list" ? (
                <CourseList key={item._id.toString()} {...item} />
              ) : (
                <CourseThumb key={item._id.toString()} {...item} />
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
