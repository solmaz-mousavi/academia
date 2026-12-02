import mongoose from "mongoose";

export type Topic = {
  _id: mongoose.Types.ObjectId;
  title: string;
  order: number;
  desc?: string;
  courseID: mongoose.Types.ObjectId;
  lessonIDs: mongoose.Types.ObjectId[];
};
