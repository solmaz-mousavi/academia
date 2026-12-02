import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    body: { type: String, required: true, trim: true },
    documentID: { type: mongoose.Schema.Types.ObjectId, required: true },
    documentName: { type: String, required: true, enum: ["COURSE", "ARTICLE"] },
    replyTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },
    likedUserIDs: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
      default: [],
    },
    repliedCommentIDs: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
      default: [],
    },
  },
  { timestamps: true },
);

const model = mongoose.models.Comment || mongoose.model("Comment", schema);
export default model;
