import AddRateForm from "@/components/templates/forms/addRateForm";
import RateModel from "@/models/rate.model";
import { getUserInfo } from "@/services/user.service";
import SmTitle from "../titles/smTitle";
import Link from "next/link";

export default async function Rate({
  documentID,
  documentName,
}: {
  documentID: string;
  documentName: "COURSE" | "ARTICLE";
}) {

  const user = await getUserInfo();

  const rate = user && await RateModel.findOne({
    userID: user._id.toString(),
    documentID,
    documentName,
  })
  .select("score")
.lean();

const initialScore = rate?.score ?? 0;

  return (
    <div className="pt-10">
      <div className="flex-center flex-col">
        {user ? (
          <>
            <SmTitle title={`${initialScore>0 ? "Your score is here." : "Rate this course:"}`} />
            <AddRateForm
              initialScore={initialScore}
              documentID={documentID}
              documentName={documentName}
            />
          </>
        ) : (
          <Link href="/signin" className="text-primary">Login to rate this course.</Link>
        )}
      </div>
    </div>
  );
}
