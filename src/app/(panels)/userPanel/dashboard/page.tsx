import Link from "next/link";
import { getUserInfo } from "@/services/user/user.service";
import Image from "next/image";
import { FaUser } from "react-icons/fa";
import { redirect } from "next/navigation";
import Info from "@/components/modules/info/Info";
import ReactionModel from "@/models/activity/reaction.model";
import RateModel from "@/models/activity/rate.model";
import CommentModel from "@/models/activity/comment.model";
import SmTitle from "@/components/modules/titles/smTitle";
import StatusThumb from "@/components/templates/userpanel/reaction/statusThumb";

export default async function Dashboard() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  const {
    username,
    image,
    email,
    role,
    phone,
    education,
    bio,
    createdAt,
    purchasedCourseIDs,
  } = user;
  const liked = await ReactionModel.find({
    userID: user._id,
    reaction:"LIKE"
  }).select("");
    const disliked = await ReactionModel.find({
    userID: user._id,
    reaction:"DISLIKE"
  }).select("");
  const rates = await RateModel.find({
    userID: user._id,
  }).select("")
    const comments = await CommentModel.find({
    userID: user._id,
  }).select("")

  return (
    <section
      className="container py-10"
      data-aos="fade-up"
      data-aos-easing="ease"
      data-aos-duration="700"
    >
      <h1 className="text-2xl font-bold text-white">
        Welcome back, {username}!
      </h1>

      <div className="flex items-center gap-5 py-10 px-4">
        <div
          className={`flex-center rounded-full h-40 w-40 border overflow-hidden bg-white/20 border-white text-white/70 shadow-lg`}
        >
          {image ? (
            <Image
              src={image}
              alt={username}
              width={160}
              height={160}
              sizes="160px"
              className="object-cover"
            />
          ) : (
            <FaUser className="w-40 h-40" />
          )}
        </div>

        <div>
          <Info
            infoType="user"
            value={role}
            className="*:text-base *:text-white"
          />
          <Info
            infoType="email"
            value={`email: ${email || ""}`}
            className="*:text-base *:text-white"
          />
          <Info
            infoType="phone"
            value={`phone: ${phone || ""}`}
            className="*:text-base *:text-white"
          />
          <Info
            infoType="education"
            value={`education: ${education || ""}`}
            className="*:text-base *:text-white"
          />
          <Info
            infoType="bio"
            value={`bio: ${bio || ""}`}
            className="*:text-base *:text-white"
          />
          <Info
            infoType="date"
            value={`member since: ${createdAt.toDateString() || ""}`}
            className="*:text-base *:text-white"
          />

        </div>
      </div>

      <Link
        href="/userpanel/profile"
        className="px-5 py-3 bg-primary text-background hover:text-white rounded-sm my-4"
      >
        Edit Your Profile
      </Link>

      <p className="text-white text-lg font-semibold pt-10 pb-4">
        Ready to continue your learning journey?
      </p>

      <Link
        href="/userpanel/courses"
        className="px-5 py-3 bg-background text-primary/80 hover:text-primary rounded-sm my-4"
      >
        See Your Courses
      </Link>

<SmTitle title="Activities:" className="mt-10 text-white"/>
      <div className="mt-2 flex items-center gap-10 flex-wrap px-0">

        <StatusThumb value={liked.length} statusType="like" title="liked" />
        <StatusThumb value={disliked.length} statusType="dislike" title="disliked" />
        <StatusThumb value={rates.length} statusType="score" title="rating" />
        <StatusThumb value={comments.length} statusType="comment" title="comments" />
        <StatusThumb value={purchasedCourseIDs.length} statusType="course" title="courses" />

      </div>
    </section>
  );
}
