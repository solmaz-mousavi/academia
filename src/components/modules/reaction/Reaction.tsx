import { ReactionModel } from "@/models";
import { getUserInfo } from "@/services";
import { AddReactionForm } from "@/components/templates/forms";
import { DocumentName } from "@/types";
import { SmTitle } from "../titles";
import Link from "next/link";

export default async function Reaction({
  documentID,
  documentName,
}: {
  documentID: string;
  documentName: DocumentName | "COMMENT";
}) {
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
          <Link href="/signin" className="text-primary">
            Login to like this course.
          </Link>
        )}
      </div>
    </div>
  );
}
