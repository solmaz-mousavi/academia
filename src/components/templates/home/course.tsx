import SectionTitle from "@/components/modules/titles/sectionTitle";
import { CourseDataType } from "../../../types/course.type";
import CourseThumb from "../course/templates/courseThumb";
import { getDiscountCourses } from "@/services/course.service";

export default async function Course() {
  const courses: CourseDataType[] = await getDiscountCourses()

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Courses On Sale"
          mainTitle="Explore Our Popular Online Courses Cheaper"
        />

        <div className="flex flex-wrap justify-center gap-5" data-aos="fade-up">
          {courses.map((item) => (
            <CourseThumb {...item} key={item._id.toString()} />
          ))}
        </div>
      </div>
    </section>
  );
}

