import { SmTitle } from "@/components/modules/titles";
import { CommentType } from "@/types";
import CommentThumb from "./commentThumb";
import { LinkToDetails } from "@/components/modules/links";
import { AddCommentForm } from "../forms";

export default function Comments({
  comments,
  courseID,
  className = "",
}: {
  comments: CommentType[];
  courseID: string;
  className?: string;
}) {
  return (
    <div className={`pt-10 ${className}`}>
      <SmTitle title="Last Comments:" />

      {comments.length > 0 ? (
        <>
          {comments.slice(0, 2).map((item) => {
            return <CommentThumb key={item._id.toString()} comment={item} />;
          })}
          <LinkToDetails
            title="see all comments"
            route="/"
            className="text-primary uppercase justify-end"
          />
        </>
      ) : (
        <p className="description pb-5">No comments yet. Be the first one.</p>
      )}
      <div id="addComment">
        <SmTitle title="Add Comment:" />
        <AddCommentForm documentName="COURSE" documentID={courseID} />
      </div>
    </div>
  );
}
