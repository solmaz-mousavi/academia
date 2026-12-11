import LikeModel from "@/models/activity/reaction.model";
import { getUserInfo } from "@/services/user/user.service";
import SmTitle from "../titles/smTitle";
import Link from "next/link";
import AddReactionForm from "@/components/templates/forms/addReactionForm";
import { DocumentName } from "@/types/comment.type";

export default async function Reaction({
  documentID,
  documentName,
}: {
  documentID: string;
  documentName: DocumentName | "COMMENT";
}) {
  const user = await getUserInfo();
  const like = user && await LikeModel.findOne({
    userID: user?._id.toString(),
    documentID,
    documentName,
  })
  .select("reaction")
.lean();
const initialLike = like?.reaction ?? undefined;

  return (
    <div className="pt-10">
      <div className="flex-center flex-col">
        {user ? (
          <>
            <SmTitle title="Like this course:" />
            <AddReactionForm
              initialLike={initialLike}
              documentID={documentID}
              documentName={documentName}
            />
          </>
        ) : (
          <Link href="/signin" className="text-primary">Login to like this course.</Link>
        )}
      </div>
    </div>
  );
}
