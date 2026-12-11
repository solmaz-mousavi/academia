import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    message: { type: String, required: true, trim: true },
    reaction: {
      likeCount: { type: Number, default: 0 },
      dislikeCount: { type: Number, default: 0 },
    },
    documentID: { type: mongoose.Schema.Types.ObjectId, required: true },
    documentName: { type: String, required: true, enum: ["COURSE", "ARTICLE"] },
  },
  { timestamps: true },
);
commentSchema.virtual("document", {
  ref: function (this: { documentName: "COURSE" | "ARTICLE" }) {
    const modelNames: Record<string, string> = {
      COURSE: "Course",
      ARTICLE: "Article",
    };
    return modelNames[this.documentName];
  },
  localField: "documentID",
  foreignField: "_id",
  justOne: true,
});

const CommentModel = mongoose.models.Comment || mongoose.model("Comment", commentSchema);
export default CommentModel;
