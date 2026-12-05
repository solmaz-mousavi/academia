import mongoose from "mongoose";
import CourseModel from "@/models/course.model";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    image: { type: String },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
schema.virtual("coursesCount", {
  ref: "Course",
  model: CourseModel,
  localField: "_id",
  foreignField: "categoryID",
  count: true,
});
schema.virtual("courses", {
  ref: "Course",
  model: CourseModel,
  localField: "_id",
  foreignField: "categoryID",
});

const model = mongoose.models.Category || mongoose.model("Category", schema);
export default model;
