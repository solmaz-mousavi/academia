import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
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

const ContactModel = mongoose.models.Contact || mongoose.model("Contact", contactSchema);
export default ContactModel;
