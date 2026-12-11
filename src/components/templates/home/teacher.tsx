import NoData from "@/components/modules/noData/noData";
import TeacherThumb from "../teacher/teacherThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";
import { getTeachers } from "@/services/user/user.service";

export default async function Teacher() {
  const teachers = await getTeachers();

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Our Professional Team"
          mainTitle="Learn Easier and Become Professional"
        />

        <div className="flex-center flex-wrap gap-5" data-aos="fade-up">
          {teachers.length > 0 ? (
            teachers.map((item) => (
              <TeacherThumb teacher={item} key={item._id.toString()} />
            ))
          ) : (
            <NoData />
          )}
        </div>
      </div>
    </section>
  );
}
