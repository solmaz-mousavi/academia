import UserModel from "@/models/user";
import { TeacherDataType } from "../../../types/teacher.type";
import TeacherThumb from "../teacher/teacherThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";

export default async function Teacher() {
  const teachers: TeacherDataType[] = await UserModel.find(
    { role: "TEACHER" },
    "name image education score teachingCourseIDs"
  ).lean();
	
  return (
    <section className="py-20 bg-bg">
      <div className="container-lg">
        <SectionTitle
          topTitle="Our Professional Team"
          mainTitle="Learn Easier and Become Professional"
        />

        <div className="flex-center flex-wrap gap-5" data-aos="fade-up">
          {teachers.map((item) => (
            <TeacherThumb teacher={item} key={item._id} />
          ))}
        </div>
      </div>
    </section>
  );
}
