import mongoose from "mongoose";
export type DocumentName = "COURSE" | "ARTICLE";

export type Comment = {
  _id: mongoose.Types.ObjectId;
  userID: {
    _id: mongoose.Types.ObjectId;
    image?: string;
    username: string;
    role: string;
  };
  message: string;
  likeCount: number;
  dislikeCount: number;
  documentID: mongoose.Types.ObjectId;
  documentName: DocumentName;
  replyTo?: mongoose.Types.ObjectId;
  createdAt: Date;
};
