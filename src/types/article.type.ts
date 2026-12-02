import mongoose from "mongoose";

export type ArticleDataType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  desc?: string;
  score: number;
  categoryID: { title: string };
  authorID: { _id: mongoose.Types.ObjectId; username: string; image?: string };
  commentIDs: mongoose.Types.ObjectId[];
  rateIDs: mongoose.Types.ObjectId[];
  createdAt: Date;
};
