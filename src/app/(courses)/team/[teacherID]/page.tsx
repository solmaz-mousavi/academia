import InvalidData from "@/components/modules/noData/invalidData";
import PageTitle from "@/components/modules/titles/pageTitle";
import Comments from "@/components/templates/comment/comments";
import TeacherInfo from "@/components/templates/teacher/teacherInfo";
import { TeacherDataType } from "@/types/teacher.type";
import { getLimitedComments } from "@/utils/getComments";
import { getTeacherInfo } from "@/utils/getTeachers";
import { isValidObjectId } from "mongoose";
import { Params } from "next/dist/server/request/params";

export default async function TeacherDetail({ params }: { params: Params }) {
  const teacherID = (await params).teacherID?.toString();
  if (!teacherID || !isValidObjectId(teacherID)) {
    return <InvalidData />;
  }

  const teacher: TeacherDataType | null = await getTeacherInfo(teacherID);
  if (!teacher) {
    return <InvalidData />;
  }
  const { _id, username } = teacher;

  const comments = await getLimitedComments("TEACHER", _id.toString());

  return (
    <div>
      {/* {teacher ? (
        <TeacherLgThumb teacher={teacher} key={teacher._id.toString()} />
      ) : (
        <NoData />
      )} */}
      test
      <PageTitle
        title={username}
        breadCrumpReplace={[{ value: _id.toString(), replace: username }]}
      />
      <div className="container-lg py-10 px-5 md:px-0">
        <TeacherInfo teacher={teacher} />

        {comments && (
          <Comments
            comments={comments}
            documentName="COURSE"
            documentID={_id.toString()}
          />
        )}
      </div>
    </div>
  );
}
