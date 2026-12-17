import { RateForm } from "@/components/templates/forms";
import { RateModel } from "@/models";
import { getUserInfo } from "@/services/user/user.service";
import { SmTitle } from "../titles";
import Link from "next/link";
import { RateProps } from "@/types";

export default async function Rate({
  documentID,
  documentName,
  className = "",
}: RateProps) {
  const user = await getUserInfo();

  const rate =
    user &&
    (await RateModel.findOne({
      userID: user._id.toString(),
      documentID,
      documentName,
    })
      .select("score")
      .lean());

  const initialScore = rate?.score ?? 0;

  return (
    <div className={`pt-10 ${className}`}>
      {user ? (
        <>
          <SmTitle
            title={`${initialScore > 0 ? "Your score is here." : `Rate this ${documentName.toLowerCase()}:`}`}
          />
          <RateForm
            initialScore={initialScore}
            documentID={documentID}
            documentName={documentName}
          />
        </>
      ) : (
        <Link href="/signin" className="text-primary">
          Login to rate this {documentName.toLowerCase()}.
        </Link>
      )}
    </div>
  );
}
