import { ReactionModel } from "@/models";
import { AddReactionForm } from "@/components/templates/forms";
import { SmTitle } from "../titles";
import Link from "next/link";
import { getUserInfo } from "@/services/user/user.service";
import { ReactionProps } from "@/types";

export default async function Reaction({
  documentID,
  documentName,
    className = "",
}: ReactionProps) {
  const user = await getUserInfo();
  const like =
    user &&
    (await ReactionModel.findOne({
      userID: user?._id.toString(),
      documentID,
      documentName,
    })
      .select("reaction")
      .lean());
  const initialLike = like?.reaction ?? undefined;

  return (
    <div className={`pt-10 ${className}`}>
      <div className="flex-center flex-col">
        {user ? (
          <>
            <SmTitle title={`Like this ${documentName.toLowerCase()}:`} />
            <AddReactionForm
              initialLike={initialLike}
              documentID={documentID}
              documentName={documentName}
            />
          </>
        ) : (
          <Link href="/signin" className="text-primary">
            Login to like this {documentName.toLowerCase()}.
          </Link>
        )}
      </div>
    </div>
  );
}
