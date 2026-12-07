import mongoose from "mongoose";
import { Lesson } from "./lesson.type";

export type ParamName =
  | "view"
  | "search"
  | "page"
  | "perPage"
  | "category"
  | "sortBy"
  | "hasDiscount"
  | "maxPrice";

export type FilterHandlerType<T extends string> = (
  paramName: ParamName,
  value: T,
) => void;

export type ResetFilterHandlerType = (paramName: ParamName) => void;

export type CourseTopicType = {
    _id: mongoose.Types.ObjectId;
    title: string;
    order: number;
    description?: string;
    lessons: Lesson[];
  };
export type CourseDataType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  price: number;
  discountPercent: number;
  score: number;
  reaction: {likeCount:number, dislikeCount:number};
  description?: string;
  categoryID: { _id: mongoose.Types.ObjectId; title: string };
  teacherID: {
    _id: mongoose.Types.ObjectId;
    username: string;
    image?: string;
  };
  topics: {
    _id: mongoose.Types.ObjectId;
    title: string;
    lessons: {
      _id: mongoose.Types.ObjectId;
      title: string;
      duration: number;
    }[];
  }[];
  commentsCount: number;
};

export type DetailedCourseDataType = Omit<CourseDataType, "topics"> & {
  topics: CourseTopicType[];
  comments: {
    _id: mongoose.Types.ObjectId;
    userID: mongoose.Types.ObjectId;
    message: string;
    reaction: {likeCount:number, dislikeCount:number};
    documentID: mongoose.Types.ObjectId;
    documentName: "COURSE" | "ARTICLE";
    replyTo: mongoose.Types.ObjectId;
  }[];
};
