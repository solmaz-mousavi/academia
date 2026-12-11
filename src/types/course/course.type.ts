import mongoose from "mongoose";
import { avatarType } from "@/types";
import { ReactionDataType } from "@/types";
import { CommentType } from "@/types";
import { CategoryBasicType } from "@/types";

export type ParamName =
  | "view"
  | "search"
  | "page"
  | "perPage"
  | "category"
  | "sortBy"
  | "hasDiscount"
  | "maxPrice"
  | "status";

export type CourseStatus = "all" | "inprogress" | "completed";

export type FilterHandlerType<T extends string> = (
  paramName: ParamName,
  value: T,
) => void;

export type ResetFilterHandlerType = (paramName: ParamName) => void;

export type LessonType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  duration: number;
  order: number;
  description?: string;
  video: string;
  attachment?: string;
};

export type TopicType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  order: number;
  description?: string;
  lessons: LessonType[];
};

export type TopicBasicType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  lessons: {
    _id: mongoose.Types.ObjectId;
    title: string;
    duration: number;
  }[];
};

export type CoursesType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  price: number;
  discountPercent: number;
  description?: string;
  score: number;
  reaction: ReactionDataType;
  categoryID: CategoryBasicType;
  teacherID: avatarType;
  topics: TopicBasicType[];
  commentsCount: number;
  studentsCount: number;
};

export type CourseType = Omit<CoursesType, "topics" | "commentsCount"> & {
  topics: TopicType[];
  comments: CommentType[];
};

export type CourseProgress = CoursesType & {
  totalLessons: number;
  completedLessons: number;
  progress: number;
};