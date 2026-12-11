import mongoose from "mongoose";
import CourseModel from "@/models/course/course.model";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
      minLength: 3,
    },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    password: { type: String, required: true },
    image: { type: String, default: "" },
    imagePublicID: { type: String, default: "" },
    bio: { type: String },
    education: { type: String },
    role: {
      type: String,
      default: "STUDENT",
      enum: ["ADMIN", "STUDENT", "TEACHER", "SUPPORT"],
    },
    purchasedCourseIDs: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
      default: [],
    },
    passwordChangedAt: { type: Date, default: null },
    tokenVersion: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

userSchema.virtual("teachingCoursesCount", {
  ref: "Course",
  model: CourseModel,
  localField: "_id",
  foreignField: "teacherID",
  count: true,
});

userSchema.virtual("teachingCourses", {
  ref: "Course",
  model: CourseModel,
  localField: "_id",
  foreignField: "teacherID",
});

const UserModel = mongoose.models.User || mongoose.model("User", userSchema);
export default UserModel;
