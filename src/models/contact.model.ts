import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, lowercase: true },
    email: { type: String, required: true },
    phone: { type: String },
    message: { type: String, required: true },
    read:{type: Boolean },
    replied:{type: Boolean },
  },
  { timestamps: true },
);

const model = mongoose.models.Contact || mongoose.model("Contact", schema);
export default model;
