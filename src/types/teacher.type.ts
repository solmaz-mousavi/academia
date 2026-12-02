import mongoose from "mongoose";

export type TopicIDsDataType = {
    _id: mongoose.Types.ObjectId;
    lessonIDs: {
      _id: mongoose.Types.ObjectId;
      duration: number;
    }[];
};
export type TeachingCourseDataType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  price: number;
  discountPercent: number;
  score: number;
  categoryID: {
    title: string;
  };
  topicIDs: TopicIDsDataType[];
};

export type TeacherDataType = {
  _id: mongoose.Types.ObjectId;
  username: string;
  email?: string;
  image?: string;
  education?: string;
  bio?: string;
  score: number;
  createdAt: Date;
  teachingCourseIDs: TeachingCourseDataType[];
  commentIDs: mongoose.Types.ObjectId[];
};
