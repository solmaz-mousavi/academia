import RateForm from "@/components/templates/forms/rateForm";
import RateModel from "@/models/activity/rate.model";
import { getUserInfo } from "@/services/user/user.service";
import SmTitle from "../titles/smTitle";
import Link from "next/link";
import { DocumentName } from "@/types/comment.type";

export default async function Rate({
  documentID,
  documentName,
  className = "",
}: {
  documentID: string;
  documentName: DocumentName;
  className?: string;
}) {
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
    <div className={`flex-center flex-col pt-10 ${className}`}>
      {user ? (
        <>
          <SmTitle
            title={`${initialScore > 0 ? "Your score is here." : "Rate this course:"}`}
          />
          <RateForm
            initialScore={initialScore}
            documentID={documentID}
            documentName={documentName}
          />
        </>
      ) : (
        <Link href="/signin" className="text-primary">
          Login to rate this course.
        </Link>
      )}
    </div>
  );
}
