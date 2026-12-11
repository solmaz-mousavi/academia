import { z } from "zod";
import { requiredStringSchema, emailSchema } from "@/schemas";

export const subscribeSchema = z.object({
  email: requiredStringSchema.pipe(emailSchema),
});

export type SubscribeInput = z.infer<typeof subscribeSchema>;
