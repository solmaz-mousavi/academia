import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      minLength: 3,
    },
    phone: {
      type: String,
      required: true,
      pattern: "^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$",
    },
    email: {
      type: String,
      pattern: "[^@ \t\r\n]+@[^@ \t\r\n]+.[^@ \t\r\n]+",
    },
    password: {
      type: String,
      required: true,
      pattern:
        "^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$",
    },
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
      type: [{ type: mongoose.Types.ObjectId, ref: "Course" }],
      default: [],
    },
    teachingCourseIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "Course" }],
      default: [],
    },
    ratedIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "Rate" }],
      default: [],
    },
  },
  { timestamps: true }
);

const model = mongoose.models.User || mongoose.model("User", schema);
export default model;
