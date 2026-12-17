import mongoose from "mongoose";
import { avatarType, RoleType } from "@/types";
import { ReactionDataType } from "@/types";

export type DocumentName = "COURSE" | "ARTICLE";
export type CommentType = {
  _id: mongoose.Types.ObjectId;
  message: string;
  reaction: ReactionDataType;
  documentID: mongoose.Types.ObjectId;
  createdAt: Date;
  userID: avatarType & { role: RoleType };
};

export type CommentsProps = {
  comments: CommentType[];
  courseID: string;
  className?: string;
};
