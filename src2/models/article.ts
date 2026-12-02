import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    image: { type: String },
    desc: { type: String },
    score: { type: Number, default: 0, min: 0, max: 5 },
    categoryID: {
      type: mongoose.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    authorID: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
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

const model = mongoose.models.Article || mongoose.model("Article", schema);
export default model;
