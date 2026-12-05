import PageTitle from "@/components/modules/titles/pageTitle";
import CourseInfo from "@/components/templates/course/templates/courseInfo";
import InvalidData from "@/components/modules/noData/invalidData";
import Lessons from "@/components/templates/course/templates/lessons";
import { Params } from "next/dist/server/request/params";
import mongoose, { isValidObjectId } from "mongoose";
import { SearchParams } from "next/dist/server/request/search-params";
import { getCourseInfo } from "@/services/course.service";
import { getUserInfo } from "@/services/user.service";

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

  const course = await getCourseInfo(courseID);
  if (!course) {
    return <InvalidData />;
  }
  const { _id, title, topics, comments } = course;

  const purchasedCourses: mongoose.Types.ObjectId[] = (await getUserInfo())
    .purchasedCourseIDs;

  const purchased =
    purchasedCourses &&
    purchasedCourses.some((item) => item.toString() === _id.toString());

  return (
    <div>
      <PageTitle
        title={title}
        breadCrumpReplace={[{ value: _id.toString(), replace: title }]}
      />
      <div className="container-lg py-10 px-5 md:px-0">
        <CourseInfo course={course} purchased={purchased} />

        <Lessons
          courseID={courseID}
          lessonID={lessonID}
          topics={topics}
          purchased={purchased}
          comments={comments}
        />
      </div>
    </div>
  );
}

export default CourseDetails;
