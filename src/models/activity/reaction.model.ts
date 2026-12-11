import mongoose from "mongoose";

const reactionSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    documentID: { type: mongoose.Types.ObjectId, required: true },
    documentName: {
      type: String,
      required: true,
      enum: ["COURSE", "ARTICLE", "COMMENT"],
    },
    reaction: {
      type: String,
      enum: ["LIKE", "DISLIKE"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

reactionSchema.virtual("document", {
  ref: function (this: { documentName: "COURSE" | "ARTICLE" | "COMMENT" }) {
    const modelNames: Record<string, string> = {
      COURSE: "Course",
      ARTICLE: "Article",
      COMMENT: "Comment",
    };
    return modelNames[this.documentName];
  },
  localField: "documentID",
  foreignField: "_id",
  justOne: true,
});

reactionSchema.index({ userID: 1, documentID: 1, documentName: 1 }, { unique: true });
const ReactionModel = mongoose.models.Reaction || mongoose.model("Reaction", reactionSchema);
export default ReactionModel;
