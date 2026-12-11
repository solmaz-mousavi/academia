import SectionTitle from "@/components/modules/titles/sectionTitle";
import { getDiscountCourses } from "@/services/course/course.service";
import CourseSmThumb from "../course/templates/courseSmThumb";
import NoData from "@/components/modules/noData/noData";

export default async function Course() {
  const courses = await getDiscountCourses();

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Courses On Sale"
          mainTitle="Explore Our Popular Online Courses Cheaper"
        />

        <div className="flex flex-wrap justify-center gap-4" data-aos="fade-up">
          {courses.length > 0 ? (
            courses.map((item) => (
              <CourseSmThumb {...item} key={item._id.toString()} />
            ))
          ) : (
            <NoData />
          )}
        </div>
      </div>
    </section>
  );
}
