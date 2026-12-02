import mongoose from "mongoose";
export type DocumentName = "COURSE" | "ARTICLE" | "TEACHER";

export type Comment = {
  _id: mongoose.Types.ObjectId;
  userID: {
    _id: mongoose.Types.ObjectId;
    image?: string;
    username: string;
    role: string;
  };
  body: string;
  documentID: mongoose.Types.ObjectId;
  documentName: DocumentName;
  replyTo?: mongoose.Types.ObjectId;
  likedUserIDs: mongoose.Types.ObjectId[];
	repliedCommentIDs: mongoose.Types.ObjectId[];
  createdAt: Date;
};
