import mongoose from "mongoose";
import CourseModel from "@/models/course/course.model";

const categorySchema = new mongoose.Schema(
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
categorySchema.virtual("coursesCount", {
  ref: "Course",
  model: CourseModel,
  localField: "_id",
  foreignField: "categoryID",
  count: true,
});
categorySchema.virtual("courses", {
  ref: "Course",
  model: CourseModel,
  localField: "_id",
  foreignField: "categoryID",
});

const CategoryModel = mongoose.models.Category || mongoose.model("Category", categorySchema);
export default CategoryModel;
