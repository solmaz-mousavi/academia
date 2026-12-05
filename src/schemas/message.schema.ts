import { z } from "zod";
import {
  objectIdSchema,
  requiredStringSchema,
} from "@/schemas";

export const createMessageSchema = z.object({
  userID: objectIdSchema,
  toUserID: objectIdSchema,
  message: requiredStringSchema,
});

export type createMessageInput = z.infer<typeof createMessageSchema>;
