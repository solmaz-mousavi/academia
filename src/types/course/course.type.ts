import mongoose from "mongoose";
import { avatarType } from "@/types";
import { ReactionDataType } from "@/types";
import { CommentType } from "@/types";
import { CategoryBasicType } from "@/types";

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
    totalLessons: number;
  completedLessons: number;
  progress: number;
};

export type CourseProgress = CoursesType & {
  totalLessons: number;
  completedLessons: number;
  progress: number;
};

export type CourseStatus = "all" | "notstarted" | "inprogress" | "completed";
