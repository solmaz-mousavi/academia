import PageTitle from "@/components/modules/titles/pageTitle";
import CourseInfo from "@/components/templates/course/templates/courseInfo";
import Comments from "@/components/templates/comment/comments";
import InvalidData from "@/components/modules/noData/invalidData";
import Lessons from "@/components/templates/course/templates/lessons";
import { Params } from "next/dist/server/request/params";
import { CourseDataType } from "@/types/course.type";
import { isValidObjectId } from "mongoose";
import { getLimitedComments } from "@/utils/getComments";
import { getCourseInfo } from "@/utils/getCourses";
import { SearchParams } from "next/dist/server/request/search-params";

async function CourseDetails({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const courseID = (await params).courseID?.toString();
  const lessonID = (await searchParams).lessonID?.toString();

  if (!courseID || !isValidObjectId(courseID)) {
    return <InvalidData />;
  }

  const course: CourseDataType | null = await getCourseInfo(courseID);
  if (!course) {
    return <InvalidData />;
  }
  const { _id, title, topicIDs } = course;

  const comments = await getLimitedComments("COURSE", _id.toString());

  return (
    <div>
      <PageTitle
        title={title}
        breadCrumpReplace={[{ value: _id.toString(), replace: title }]}
      />
      <div className="container-lg py-10 px-5 md:px-0">
        <CourseInfo course={course} />

        <Lessons courseID={courseID} lessonID={lessonID} topicIDs={topicIDs} />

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

export default CourseDetails;
