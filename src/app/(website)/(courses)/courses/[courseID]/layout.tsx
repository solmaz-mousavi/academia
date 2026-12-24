import CourseInfo from "@/components/templates/course/templates/CourseInfo";
import InvalidData from "@/components/ui/no-data/InvalidData";
import Lessons from "@/components/templates/course/templates/Lessons";
import { isValidObjectId } from "mongoose";
import ReactionModel from "@/models/activity/reaction.model";
import { getCourseInfo } from "@/services/course/course.service";
import { getUserInfo } from "@/services/user/user.service";
import { BreadCrump } from "@/components/modules/titles";
import CourseDetailTitle from "@/components/templates/course/modules/CourseDetailTitle";

type CourseLayoutProps = {
  params: Promise<{ courseID: string }>;
  children: React.ReactNode;
};

export default async function CourseLayout({
  params,

  children,
}: CourseLayoutProps) {
  const courseID = (await params).courseID?.toString();
  // const lessonID = (await searchParams).lessonID?.toString();

  if (!courseID || !isValidObjectId(courseID)) {
    return <InvalidData />;
  }

  const course = await getCourseInfo(courseID);
  if (!course) {
    return <InvalidData />;
  }

  const {
    _id,
    title,
    topics,
  } = course;

  const user = await getUserInfo();
  const purchased = user
    ? user.purchasedCourseIDs.some((item) => item.toString() === _id.toString())
    : false;

  const like = user
    ? await ReactionModel.findOne({
        userID: user._id,
        documentID: _id,
        documentName: "COURSE",
      })
        .select("reaction")
        .lean()
    : null;

  const initialLike = like?.reaction;

  return (
    <div className="pt-20 container flex flex-col gap-5 pb-5">
      <BreadCrump
        breadCrumpReplace={[{ value: _id.toString(), replace: title }]}
      />
      <CourseDetailTitle
        course={course}
        purchased={purchased}
        initialLike={initialLike}
      />

      <CourseInfo course={course} />

      <Lessons courseID={courseID} topics={topics} purchased={purchased}>
        {children}
      </Lessons>
    </div>
  );
}
