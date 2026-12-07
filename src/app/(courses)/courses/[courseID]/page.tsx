import PageTitle from "@/components/modules/titles/pageTitle";
import CourseInfo from "@/components/templates/course/templates/courseInfo";
import InvalidData from "@/components/modules/noData/invalidData";
import Lessons from "@/components/templates/course/templates/lessons";
import { Params } from "next/dist/server/request/params";
import mongoose, { isValidObjectId } from "mongoose";
import { SearchParams } from "next/dist/server/request/search-params";
import { getCourseInfo } from "@/services/course.service";
import { getUserInfo } from "@/services/user.service";
import ReactionModel from "@/models/reaction.model";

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

  let purchased;
  let initialLike
  const { _id, title, topics, comments } = course;

  const user = await getUserInfo();
  if (!user) {
    purchased = false;
    initialLike = undefined;
  } else {
    const purchasedCourses: mongoose.Types.ObjectId[] = user.purchasedCourseIDs;
    purchased =
      purchasedCourses &&
      purchasedCourses.some((item) => item.toString() === _id.toString());
    const like = await ReactionModel.findOne({
      userID: user._id.toString(),
      documentID: _id,
      documentName: "COURSE",
    })
    .select("reaction")
  .lean();
  initialLike = like?.reaction ?? undefined;
  }

  return (
    <div>
      <PageTitle
        title={title}
        breadCrumpReplace={[{ value: _id.toString(), replace: title }]}
      />
      <div className="container-lg py-10 px-5 md:px-0">
        <CourseInfo course={course} purchased={purchased} initialLike={initialLike} />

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
