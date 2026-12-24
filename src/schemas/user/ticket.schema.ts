import { z } from "zod";
import { attachmentSchema } from "../shared/common.schema";

export const addTicketSchema = z.object({
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(120, "Subject cannot exceed 120 characters"),

  category: z.enum([
    "GENERAL",
    "ACCOUNT",
    "COURSE",
    "PAYMENT",
    "TECHNICAL",
    "OTHER",
  ]).default("GENERAL"),

  priority: z.enum(["LOW", "NORMAL", "HIGH"]).default("NORMAL"),

  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(5000, "Message cannot exceed 5000 characters"),

  attachments: z
    .array(attachmentSchema)
    .max(5, "You can upload up to 5 files")
    .default([]),
});

export type AddTicketInput = z.input<typeof addTicketSchema>;
export type AddTicketOutput = z.output<typeof addTicketSchema>;

export const addMessageSchema = z
  .object({
    ticketID: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ticket ID"),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(5000, "Message cannot exceed 5000 characters"),

  attachments: z
    .array(attachmentSchema)
    .max(5, "You can upload up to 5 files")
    .default([]),
  })
  .refine(
    (data) => data.message.length > 0 || data.attachments.length > 0,
    {
      message: "Message or attachment is required",
      path: ["message"],
    },
  );

export type AddMessageInput = z.infer<
  typeof addMessageSchema
>;