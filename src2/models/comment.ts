import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    body: { type: String, required: true },
    documentID: { type: mongoose.Types.ObjectId, required: true },
    documentName: { type: String, required: true, enum: ["COURSE", "ARTICLE"] },
    replyTo: { type: mongoose.Types.ObjectId, ref: "Comment" },
    likedUserIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "User" }],
      default: [],
    },
    repliedCommentIDs: {
      type: [{ type: mongoose.Types.ObjectId, ref: "User" }],
      default: [],
    },
  },
  { timestamps: true }
);

const model = mongoose.models.Comment || mongoose.model("Comment", schema);
export default model;
