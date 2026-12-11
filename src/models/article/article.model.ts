import mongoose from "mongoose";
import CommentModel from "@/models/activity/comment.model";

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    image: { type: String },
    description: { type: String },
    score: { type: Number, default: 0, min: 0, max: 5 },
    reaction: {
      likeCount: { type: Number, default: 0 },
      dislikeCount: { type: Number, default: 0 },
    },
    categoryID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    authorID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { 
    timestamps: true ,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

articleSchema.virtual("commentsCount", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  count: true,
  match: { documentName: "ARTICLE"},
});

articleSchema.virtual("comments", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  match: { documentName: "ARTICLE" },
});

const ArticleModel = mongoose.models.Article || mongoose.model("Article", articleSchema);
export default ArticleModel;
