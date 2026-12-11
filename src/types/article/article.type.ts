import mongoose from "mongoose";
import { CommentType } from "@/types";
import { avatarType } from "@/types";
import { ReactionDataType } from "@/types";
import { CategoryBasicType } from "@/types";

export type ArticlesType = {
  _id: mongoose.Types.ObjectId;
  title: string;
  image?: string;
  description?: string;
  score: number;
  reaction: ReactionDataType;
  createdAt: Date;
  categoryID: CategoryBasicType ;
  authorID: avatarType;
  commentsCount: number;
};

export type ArticleType = Omit<ArticlesType, "commentsCount"> & {
  comments: CommentType[];
};
