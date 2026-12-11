import { z } from "zod";
import { requiredStringSchema, optionalStringSchema } from "@/schemas";

export const contactSchema = z.object({
  name: requiredStringSchema,
  email: requiredStringSchema,
  phone: optionalStringSchema,
  message: requiredStringSchema,
});

export type ContactInput = z.infer<typeof contactSchema>;
