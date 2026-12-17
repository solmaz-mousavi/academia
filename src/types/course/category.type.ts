import mongoose from "mongoose";

export type CategoriesType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  coursesCount: number;
};

export type CategoryBasicType = {
  _id: mongoose.Types.ObjectId;
  title: string;
};
