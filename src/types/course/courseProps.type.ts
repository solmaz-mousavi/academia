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
import mongoose, { Types } from "mongoose";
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
    attachment?:string;
  }[];
  className?: string;
  completedLessons?:Types.ObjectId[];
};

export type CourseInfoProps = {
  course: CourseType;
  className?: string;

};

export type LessonsProps = {
  courseID: string;

  topics: TopicType[];
  purchased?: boolean;
children:React.ReactNode;


};

export type LessonVideoProps = {

  purchased?: boolean;
  courseID: string;
  topics: TopicType[];

};
