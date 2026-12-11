import PageTitle from "@/components/modules/titles/pageTitle";
import TeacherThumb from "@/components/templates/teacher/teacherThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";
import { getTeachers } from "@/services/user/user.service";
import NoData from "@/components/modules/noData/noData";

async function Team() {
  const teachers = await getTeachers();

  return (
    <div>
      <PageTitle title="Our Team" />
      <div className="bg-background py-10">
        <SectionTitle
          topTitle="Meet Our Professional Team"
          mainTitle="Know more about each teacher and the courses."
        />

        <div className="container">
          <div className="flex flex-wrap justify-center gap-2">
            {teachers.length > 0 ? (
              teachers.map((item) => (
                <TeacherThumb teacher={item} key={item._id.toString()} />
              ))
            ) : (
              <NoData />
            )}
          </div>
          <SectionTitle
            mainTitle="We try to attract the best Professional Team"
            className="mt-20"
          />
          <p className="description text-justify mt-4 px-1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
            eleifend, leo nec blandit sagittis, velit velit ultrices dui, eu
            pretium arcu enim vel ligula. Mauris dolor nisl, luctus at auctor
            ac, porttitor id ipsum. Sed ut eros vel sem tempor suscipit. Proin
            vitae ipsum ex. Nam fringilla magna non massa ullamcorper viverra.
            Nullam eget sapien sem. Phasellus faucibus metus vitae lobortis
            cursus. In dapibus lacinia nulla eu eleifend. Aenean pellentesque,
            neque vitae lobortis interdum, mauris orci efficitur risus,
            vestibulum sodales lectus est eget odio. Etiam nulla diam,
            consectetur eu varius sit amet, fringilla ac ligula. Curabitur
            faucibus nulla non diam egestas, vel molestie metus feugiat. Aliquam
            facilisis purus non quam bibendum congue id ut ipsum. Cras auctor
            urna justo, ac tempor nisl semper sit amet.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
