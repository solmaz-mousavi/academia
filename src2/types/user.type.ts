import mongoose from "mongoose";

export type UserDataType = {
  _id: mongoose.Types.ObjectId;
  username: string;
  phone: string;
  email?: string;
  password: string;
  image?: string;
  bio?: string;
  education?: string;
  score: number;
  role: "ADMIN" | "STUDENT" | "TEACHER" | "SUPPORT";
  purchasedCourseIDs: mongoose.Types.ObjectId[];
  teachingCourseIDs: mongoose.Types.ObjectId[];
  ratedIDs: mongoose.Types.ObjectId[];
};
