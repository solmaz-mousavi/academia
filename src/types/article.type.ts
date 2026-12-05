import mongoose from "mongoose";

export type ArticleDataType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  description?: string;
  score: number;
  likeCount: number;
  dislikeCount: number;
  categoryID: { _id:mongoose.Types.ObjectId, title: string };
  authorID: { _id: mongoose.Types.ObjectId; username: string; image?: string };
  commentsCount: number;
  createdAt: Date;
};
