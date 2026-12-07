import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: { type: String, required: true, trim: true },
    reaction: {
      likeCount: { type: Number, default: 0 },
      dislikeCount: { type: Number, default: 0 },
    },
    documentID: { type: mongoose.Schema.Types.ObjectId, required: true },
    documentName: { type: String, required: true, enum: ["COURSE", "ARTICLE"] },
    replyTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },
  },
  { timestamps: true },
);

const model = mongoose.models.Comment || mongoose.model("Comment", schema);
export default model;
