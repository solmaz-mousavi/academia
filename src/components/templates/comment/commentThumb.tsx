import Info from "@/components/modules/info/Info";
import { CommentType } from "@/types/comment.type";
import UserSmThumb from "../../modules/user/userSmThumb";

export default function CommentThumb({ comment }: { comment: CommentType }) {
  const { userID, message, createdAt, reaction } = comment;

  return (
    <div className="border border-gray/40 rounded-sm px-4 mb-4 py-2 bg-pureBackground">
      <div className="flex items-center gap-2">
        <UserSmThumb {...userID} />
        <p className="lowercase description">
          {"("} {userID.role} {")"}
        </p>
      </div>
      <Info infoType="date" value={createdAt.toDateString()} />
      <div className="description">{message}</div>

      <div className="flex gap-4 justify-end">
        <Info value={reaction?.likeCount || 0} infoType="like" />
        <Info value={reaction?.dislikeCount || 0} infoType="dislike" />
      </div>
    </div>
  );
}
