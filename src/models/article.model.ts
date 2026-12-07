import mongoose from "mongoose";
import CommentModel from "@/models/comment.model";

const schema = new mongoose.Schema(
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
      required: true,
    },
  },
  { 
    timestamps: true ,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

schema.virtual("commentsCount", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  count: true,
  match: { documentName: "ARTICLE" , replyTo: null },
});

schema.virtual("comments", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  match: { documentName: "ARTICLE" , replyTo: null },
});

const model = mongoose.models.Article || mongoose.model("Article", schema);
export default model;
