import SmTitle from "@/components/modules/titles/smTitle";
import { Comment } from "@/types/comment.type";
import CommentThumb from "./commentThumb";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import AddCommentForm from "../forms/addCommentForm";

export default function Comments({
  comments,
  courseID,
}: {
  comments: Comment[];
  courseID: string;
}) {
  return (
    <div className="pt-10">
      <SmTitle title="Last Comments:" />

      {comments.length > 0 ? (
        <>
          {comments.slice(0, 2).map((item) => {
            const replyCount = comments.filter(
              (i) => i.replyTo === item._id,
            ).length;
            return (
              !item.replyTo && (
                <CommentThumb
                  key={item._id.toString()}
                  comment={item}
                  replyCount={replyCount}
                />
              )
            );
          })}
          <LinkToDetails
            title="see all comments"
            route="/"
            className="text-primary uppercase justify-end"
          />
        </>
      ) : (
        <p className="desc pb-5">No comments yet. Be the first one.</p>
      )}
      <div id="addComment">
        <SmTitle title="Add Comment:" />
        <AddCommentForm documentName="COURSE" documentID={courseID} />
      </div>
    </div>
  );
}
