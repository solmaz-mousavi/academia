import SectionTitle from "@/components/modules/titles/sectionTitle";
import { CourseDataType } from "../../../types/course.type";
import CourseThumb from "../course/templates/courseThumb";
import { getLimitedCoursesOnSale } from "@/utils/getCourses";

export default async function Course() {
  const courses: CourseDataType[] = await getLimitedCoursesOnSale()

  return (
    <section className="py-20 bg-bg">
      <div className="container-lg">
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

