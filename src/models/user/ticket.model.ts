import mongoose, { Schema } from "mongoose";

const ticketSchema = new Schema(
  {
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    category: {
      type: String,
      enum: ["GENERAL", "ACCOUNT", "COURSE", "PAYMENT", "TECHNICAL", "OTHER"],
      required: true,
    },

    priority: {
      type: String,
      enum: ["LOW", "NORMAL", "HIGH"],
      default: "NORMAL",
    },

    status: {
      type: String,
      enum: ["OPEN", "IN_PROGRESS", "ANSWERED", "CLOSED"],
      default: "OPEN",
    },

    userID: {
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
ticketSchema.virtual("messages", {
  ref: "Message",
  localField: "_id",
  foreignField: "ticketID",
});

ticketSchema.index({ userID: 1, createdAt: -1 });
ticketSchema.index({ status: 1, createdAt: -1 });

const TicketModel =
  mongoose.models.Ticket || mongoose.model("Ticket", ticketSchema);

export default TicketModel;
