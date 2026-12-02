import mongoose from "mongoose";

export type Rate = {
  _id: mongoose.Types.ObjectId;
  userID: mongoose.Types.ObjectId;
  score: number;
  documentID: mongoose.Types.ObjectId;
  documentName: "COURSE" | "ARTICLE" | "TEACHER" | "SUPPORT";
};
