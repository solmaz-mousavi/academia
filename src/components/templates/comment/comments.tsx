import SmTitle from "@/components/modules/titles/smTitle";
import { Comment, DocumentName } from "@/types/comment.type";
import CommentThumb from "./commentThumb";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import AddCommentForm from "../forms/addCommentForm";

export default function Comments({
  comments,
  documentID,
  documentName,
}: {
  comments: Comment[];
  documentID: string;
  documentName: DocumentName;
}) {
  return (
    <div className="pt-10">
      <SmTitle title="Last Comments:" />
      {comments.length > 0 ? (
        <>
          {comments.map((item) => (
            <CommentThumb key={item._id.toString()} comment={item} />
          ))}
          <LinkToDetails
            title="see all comments"
            route="/"
            className="text-turquoise uppercase justify-end"
          />
        </>
      ) : (
        <p className="desc pb-5">No comments yet. Be the first one.</p>
      )}

      <SmTitle title="Add Comment:" />
      <AddCommentForm documentName={documentName} documentID={documentID} />
    </div>
  );
}
