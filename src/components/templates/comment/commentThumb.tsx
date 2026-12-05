import Info from "@/components/modules/info/Info";
import { Comment } from "@/types/comment.type";
import { FaReply } from "react-icons/fa";
import TeacherSmThumb from "../teacher/teacherSmThumb";

export default function CommentThumb({
  comment,
  replyCount = 0,
}: {
  comment: Comment;
  replyCount: number;
}) {
  const {
    userID,
    message,
    createdAt,
    likeCount = 0,
    dislikeCount = 0,
  } = comment;

  return (
    <div className="border border-gray/40 rounded-sm px-4 mb-4 py-2 bg-pureBackground">
      <div className="flex items-center gap-2">
        <TeacherSmThumb {...userID} />
        <p className="lowercase description">
          {"("} {userID.role} {")"}
        </p>
      </div>
      <Info infoType="date" value={createdAt.toDateString()} />
      <div className="text-foreground/80">{message}</div>

      <div className="flex gap-4 justify-end">
        <Info value={likeCount} infoType="like" />
        <Info value={dislikeCount} infoType="dislike" />
        <div className="description text-base flex items-center gap-1">
          {replyCount}
          <FaReply />
        </div>
      </div>
    </div>
  );
}
