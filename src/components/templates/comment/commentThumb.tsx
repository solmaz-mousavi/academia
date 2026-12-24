import { Info } from "@/components/ui/info";
import { CommentType, ReactionType } from "@/types";
import { UserSmThumb } from "@/components/modules/user";
import { AddReactionForm } from "../forms";
import { ReactionModel } from "@/models";
import { getUserInfo } from "@/services/user/user.service";
import StatusBadge from "@/components/ui/badge/StatusBadge";

export default async function CommentThumb({ comment }: { comment: CommentType }) {
  const { _id,userID, message, createdAt, reaction } = comment;
  const user = await getUserInfo();
const initialLike:ReactionType|null = user ? (await ReactionModel.findOne({
  userID: user?._id,
  documentID: _id,
  documentName:"COMMENT"
})) : null;
  return (
    <div className="relative border-b border-gray/40 mb-2 bg-pure-background">
      <div className="flex items-center gap-2">
        <UserSmThumb {...userID} className="*:font-semibold" />
        <StatusBadge>{userID.role.toLowerCase()}</StatusBadge>

      <Info infoType="date" value={createdAt.toDateString()} />
      </div>
      <div className="flex items-end justify-between">

      <div className="description flex-1">{message}</div>

        <AddReactionForm
          initialLike={initialLike ? initialLike : undefined}
          documentID={_id.toString()}
          documentName="COMMENT"
          likeClassName="text-primary"
          dislikeClassName="text-error"
          likeCount={reaction?.likeCount || 0}
          dislikeCount={reaction?.dislikeCount || 0}
        />

      </div>

    </div>
  );
}
