import TopicModel from "@/models/course/topic.model";
import mongoose from "mongoose";
import CommentModel from "@/models/activity/comment.model";

const courseSchema = new mongoose.Schema(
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
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

courseSchema.virtual("commentsCount", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  count: true,
  match: { documentName: "COURSE" },
});

courseSchema.virtual("comments", {
  ref: "Comment",
  model: CommentModel,
  localField: "_id",
  foreignField: "documentID",
  match: { documentName: "COURSE" },
});

courseSchema.virtual("topics", {
  ref: "Topic",
  model: TopicModel,
  localField: "_id",
  foreignField: "courseID",
});

courseSchema.virtual("studentsCount", {
  ref: "User",
  localField: "_id",
  foreignField: "purchasedCourseIDs",
  count: true,
});

const CourseModel = mongoose.models.Course || mongoose.model("Course", courseSchema);
export default CourseModel;
