import { Pagination } from "@/components/ui/pagination";
import CourseThumb from "../templates/CourseThumb";
import CourseList from "../templates/CourseList";
import { NoData } from "@/components/ui/no-data";
import { CoursesType } from "@/types";

type FilteredCoursesProps = {
  data: CoursesType[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    perPage: number;
  };
  view?: string;
};

export default function FilteredCourses({
  data,
  pagination,
  view,
}: FilteredCoursesProps) {
  return (
    <div className="bg-background pb-10">
      <div className="container">
        <div className="flex justify-center md:justify-between gap-5 flex-wrap">
          {data.length > 0 ? (
            data.map((item) =>
              view === "list" ? (
                <CourseList key={item._id.toString()} course={{ ...item }} />
              ) : (
                <CourseThumb key={item._id.toString()} course={{ ...item }} />
              ),
            )
          ) : (
            <NoData />
          )}
        </div>

        {pagination.totalItems > 0 && (
          <Pagination dataLength={pagination.totalItems} />
        )}
      </div>
    </div>
  );
}
