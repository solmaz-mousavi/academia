import mongoose, { Schema } from "mongoose";

const messageSchema = new Schema(
  {
    ticketID: {
      type: Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
    },

    senderID: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    attachments: {
      type: [
        {
          url: { type: String, required: true },
          publicID: { type: String, required: true },
          resourceType: {
            type: String,
            enum: ["image", "raw", "video"],
            default: "raw",
          },
          name: { type: String, required: true },
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);
messageSchema.virtual("sender", {
  ref: "User",
  localField: "userID",
  foreignField: "_id",
  justOne: true,
});
messageSchema.index({ ticketID: 1, createdAt: 1 });

const MessageModel =
  mongoose.models.Message || mongoose.model("Message", messageSchema);

export default MessageModel;
