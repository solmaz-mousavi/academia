import { SearchParams } from "@/filtering/courseFiltering";
import {
  FilterHandlerType,
  ResetFilterHandlerType,
} from "../filter/filter.type";
import {
  CoursesType,
  CourseType,
  LessonType,
  TopicBasicType,
  TopicType,
} from "./course.type";
import mongoose from "mongoose";
import { ReactionType } from "../activity/reaction.type";
import { CommentType } from "../activity/comment.type";

export type CourseFilteringProps = {
  categories: string[];
  maxPrice: number;
};

export type CourseFilterItemsProps = {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  showFilter: boolean;
  categories: string[];
  maxPrice: number;
};

export type FilteredCoursesProps = {
  allData: CoursesType[];
  searchParams: SearchParams;
};

export type CourseLecturesProps = {
  topics: TopicBasicType[];
  className?: string;
};

export type PriceProps = {
  purchased?: boolean;
  price: number;
  discountPercent?: number;
  className?: string;
};

export type CourseDropDownProps = {
  item: { order: number; title: string };
  links: {
    _id: mongoose.Types.ObjectId;
    order: number;
    title: string;
    duration: number;
  }[];
  className?: string;
};

export type CourseInfoProps = {
  course: CourseType;
  purchased?: boolean;
  initialLike?: ReactionType;
  className?: string;
};

export type LessonsProps = {
  courseID: string;
  lessonID?: string;
  topics: TopicType[];
  purchased?: boolean;
  comments: CommentType[];
};

export type LessonVideoProps = {
  lesson: LessonType;
  purchased?: boolean;
  courseID: string;
};
