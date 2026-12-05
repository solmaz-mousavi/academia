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
  score:number;
  price: number;
  discountPercent: number;
  categoryID:{_id: mongoose.Types.ObjectId, title:string}
};

export type TeacherDataType = {
  _id: mongoose.Types.ObjectId;
  username: string;
  image?: string;
  education?: string;
  bio?: string;
  score: number;
  teachingCoursesCount: number;
};
