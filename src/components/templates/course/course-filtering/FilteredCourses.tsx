import { courseFiltering } from "@/filtering/courseFiltering";
import { Pagination } from "@/components/ui/pagination";
import CourseThumb from "../templates/CourseThumb";
import CourseList from "../templates/CourseList";
import { NoData } from "@/components/ui/no-data";
import { FilteredCoursesProps } from "@/types/course/courseProps.type";

export default function FilteredCourses({
  allData,
  searchParams,
}: FilteredCoursesProps) {
  const filteredCourses = courseFiltering(allData, searchParams);

  const view = searchParams.view;
  return (
    <div className="bg-background pb-10">
      <div className="container">
        <div className="flex justify-center md:justify-between gap-5 flex-wrap">
          {filteredCourses?.data.length ? (
            filteredCourses.data.map((item) =>
              view === "list" ? (
                <CourseList key={item._id.toString()} course={{...item}} />
              ) : (
                <CourseThumb key={item._id.toString()} course={{...item}} />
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
