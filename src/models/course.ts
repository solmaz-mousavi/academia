import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    discountPercent: { type: Number, default: 0, min: 0, max: 100 },
    description: { type: String },
    image: { type: String },
    score: { type: Number, default: 0, min: 0, max: 5 },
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
    topicIDs: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Topic" }],
      default: [],
    },
  },
  { timestamps: true },
);

const model = mongoose.models.Course || mongoose.model("Course", schema);
export default model;
