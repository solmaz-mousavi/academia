import TopicModel from "@/models/topic.model";
import mongoose from "mongoose";
import CommentModel from "@/models/comment.model";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    discountPercent: { type: Number, default: 0, min: 0, max: 100 },
    description: { type: String },
    image: { type: String },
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
    teacherID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

schema.virtual("commentsCount", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  count: true,
  match: { documentName: "COURSE", replyTo: null },
});

schema.virtual("comments", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  match: { documentName: "COURSE", replyTo: null },
});

schema.virtual("topics", {
  ref: "Topic",
  model: TopicModel,
  localField: "_id",
  foreignField: "courseID",
});

const model = mongoose.models.Course || mongoose.model("Course", schema);
export default model;
