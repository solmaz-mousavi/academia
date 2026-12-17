import InvalidData from "@/components/ui/no-data/InvalidData";
import PageTitle from "@/components/modules/titles/pageTitle";
import TeacherInfo from "@/components/templates/teacher/TeacherInfo";
import { isValidObjectId } from "mongoose";
import { Params } from "next/dist/server/request/params";
import TeacherCourses from "@/components/templates/teacher/TeacherCourses";
import SmTitle from "@/components/modules/titles/SmTitle";
import { getTeacherInfo } from "@/services/user/user.service";
import { getTeachingCourses } from "@/services/course/course.service";

export default async function TeacherDetails({ params }: { params: Params }) {
  const teacherID = (await params).teacherID?.toString();
  if (!teacherID || !isValidObjectId(teacherID)) {
    return <InvalidData />;
  }

  const teacher = await getTeacherInfo(teacherID);
  if (!teacher) {
    return <InvalidData />;
  }
  const { _id, username } = teacher;

  const teachingCourses = await getTeachingCourses(_id.toString());

  return (
    <div>
      <PageTitle
        title={username}
        breadCrumpReplace={[{ value: _id.toString(), replace: username }]}
      />
      <div className="container py-10">
        <TeacherInfo teacher={teacher} />
        <SmTitle
          title={`${username} is teaching ${teachingCourses.length} courses:`}
          className="pb-2"
        />
        {teachingCourses.length && (
          <TeacherCourses teachingCourses={teachingCourses} />
        )}
      </div>
    </div>
  );
}
