import { CommentThumb } from "@/components/templates/userpanel";
import { getComments } from "@/services/activity/comment.service";

export default async function Comments() {
  const comments = await getComments();
  return (
    <div>
      {comments.map((item) => (
        <CommentThumb
          key={item._id}
          id={item._id}
          title={item.document.title}
          documentID={item.documentID}
          documentName={item.documentName}
          reaction={item.reaction}
          createdAt={item.createdAt}
          message={item.message}
        />
      ))}
    </div>
  );
}
