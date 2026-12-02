import mongoose from "mongoose";

export type Lesson = {
  _id: mongoose.Types.ObjectId;
  userID: mongoose.Types.ObjectId;
  body: string;
  toUserID: mongoose.Types.ObjectId;
};
