import { DocumentName } from "./comment.type";

export type ReactionType = "LIKE" | "DISLIKE";

export type ReactionDataType = { likeCount: number; dislikeCount: number };

export type ReactionProps = {
  documentID: string;
  documentName: DocumentName | "COMMENT";
    className?: string;
};
