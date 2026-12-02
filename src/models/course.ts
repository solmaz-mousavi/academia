import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    discountPercent: { type: Number, default: 0, min: 0, max: 100 },
    desc: { type: String },
    image: { type: String },
    score: { type: Number, default: 0, min: 0, max: 5 },
    categoryID: {
      type: mongoose.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    teacherID: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    topicIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "Topic" }],
      default: [],
    },
    commentIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "Comment" }],
      default: [],
    },
    rateIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "Rate" }],
      default: [],
    },
  },
  { timestamps: true }
);

const model = mongoose.models.Course || mongoose.model("Course", schema);
export default model;
