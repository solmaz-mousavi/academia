import { z } from "zod";
import { requiredStringSchema } from "@/schemas";

export const deleteAccountSchema = z.object({
  password: requiredStringSchema,
});

export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;