import connectToDB from "./db";
import UserModel from "@/models/user";
import CommentModel from "@/models/comment";
import { Comment, DocumentName } from "@/types/comment.type";

export const getLimitedComments = async (
  documentName: DocumentName,
  documentID: string
) => {
  try {
    connectToDB();
    const comments :Comment[] = await CommentModel.find(
      {
        documentName,
        documentID,
      },
      "body createdAt likedUserIDs repliedCommentIDs"
    )
      .sort({ _id: -1 })
      .limit(2)
      .populate({
        path: "userID",
        select: "image username role",
        model: UserModel,
      })
      .lean();

    if (!comments) {
      return null;
    }
    return comments;
  } catch {
    return null;
  }
};
