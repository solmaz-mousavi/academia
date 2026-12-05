import mongoose from "mongoose";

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

export type CourseTopicsType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  order: number;
  desc?: string;
  lessonIDs: {
    _id: mongoose.Types.ObjectId;
    title: string;
    order: number;
    video?: string;
    duration: number;
    attachment?: string;
    desc?: string;
  }[];
};
export type CourseDataType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  price: number;
  discountPercent: number;
  score: number;
  likeCount : number;
  dislikeCount: number;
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
