import z from "zod";

export const addMessageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(3000, "Message must be less than 3000 characters"),
});

export type AddMessageInput = z.infer<
  typeof addMessageSchema
>;
