import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";
import { CommentModel, RateModel, ReactionModel } from "@/models";
import Status2 from "../activities/Status2";

export default async function Activities({
  className = "",
}: {
  className?: string;
}) {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  const liked = await ReactionModel.find({
    userID: user._id,
    reaction: "LIKE",
  }).select("");
  const disliked = await ReactionModel.find({
    userID: user._id,
    reaction: "DISLIKE",
  }).select("");
  const rates = await RateModel.find({
    userID: user._id,
  }).select("");
  const comments = await CommentModel.find({
    userID: user._id,
  }).select("");
  return (
    <div className={`grid grid-cols-4 gap-5 ${className}`}>
      <Status2
        value={user.purchasedCourseIDs.length}
        statusType="course"
        title="courses"
        route="/userpanel/courses"
        color="#1eb2a6"
      />
      <Status2
        value={liked.length + disliked.length}
        statusType="reaction"
        title="Reactions"
        route="/userpanel/activities/reactions"
        color="#12496c"
      />
      <Status2
        value={comments.length}
        statusType="comment"
        title="Comments"
        route="/userpanel/activities/comments"
        color="#b71d7c"
      />
      <Status2
        value={rates.length}
        statusType="rate"
        title="rates"
        route="/userpanel/activities/rates"
        color="#b5a234"
      />
    </div>
  );
}
