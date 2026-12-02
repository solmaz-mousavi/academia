import mongoose from "mongoose";

const schema = new mongoose.Schema(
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
    bio: { type: String },
    education: { type: String },
    score: { type: Number, default: 0, min: 0, max: 5 },
    role: {
      type: String,
      default: "STUDENT",
      enum: ["ADMIN", "STUDENT", "TEACHER", "SUPPORT"],
    },
    purchasedCourseIDs: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
      default: [],
    },
    teachingCourseIDs: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
      default: [],
    },
  },
  { timestamps: true },
);

schema.index({ phone: 1 }, { unique: true });
const model = mongoose.models.User || mongoose.model("User", schema);
export default model;
