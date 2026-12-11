import mongoose from "mongoose";

// Server-side validation
const rateSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
    },
    score: { type: Number, required: true },
    documentID: { type: mongoose.Types.ObjectId, required: true },
    documentName: { type: String, required: true, enum: ["COURSE", "ARTICLE"], },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
rateSchema.virtual("document", {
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

rateSchema.index({ userID: 1, documentID: 1, documentName: 1 }, { unique: true });
const RateModel = mongoose.models.Rate || mongoose.model("Rate", rateSchema);
export default RateModel;
