import SectionTitle from "@/components/modules/titles/sectionTitle";
import { getDiscountCourses } from "@/services/course.service";
import CourseSmThumb from "../course/templates/courseSmThumb";
import { TeachingCourseDataType } from "@/types";

export default async function Course() {
  const courses: TeachingCourseDataType[] = await getDiscountCourses();

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Courses On Sale"
          mainTitle="Explore Our Popular Online Courses Cheaper"
        />

        <div className="flex flex-wrap justify-center gap-4" data-aos="fade-up">
          {courses.map((item) => (
            <CourseSmThumb {...item} key={item._id.toString()} />
          ))}
        </div>
      </div>
    </section>
  );
}
