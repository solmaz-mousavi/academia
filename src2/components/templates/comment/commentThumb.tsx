import UserSmThumb from "@/components/modules/user/userSmThumb";
import Info from "@/components/modules/info/Info";
import { Comment } from "@/types/comment.type";
import { AiFillLike } from "react-icons/ai";
import { FaReply } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";

export default function CommentThumb({ comment }: { comment: Comment }) {
  const { userID, body, createdAt, likedUserIDs, repliedCommentIDs } = comment;
  return (
    <div className="border border-gray/40 rounded-sm px-4 mb-4 pb-2">
      <div className="flex items-center gap-5">
        <UserSmThumb {...userID} route="/" style="dark" />
        <p className="lowercase desc">
          {"("} {userID.role} {")"}
        </p>
        <Info infoType="date" value={createdAt.toDateString()} />
      </div>
      <div className="desc">{body}</div>




			{/* ---------------------- */}
      <div className="flex gap-10 justify-end">
        <div className="text-turquoise flex items-center gap-1">
          {likedUserIDs?.length}
          <AiFillLike />
        </div>
        <div className="text-turquoise flex items-center gap-1">
          {repliedCommentIDs?.length}

          <FaReply />
        </div>

      </div>
    </div>
  );
}
