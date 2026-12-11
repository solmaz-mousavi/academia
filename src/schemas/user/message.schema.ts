import z from "zod";

export const addMessageSchema = z.object({
  message: z.string().trim().min(1).max(3000),
});
