import { z } from "zod";
import { requiredStringSchema, passwordSchema } from "@/schemas";

export const signinSchema = z.object({
  username: requiredStringSchema,
  password: passwordSchema,
});

export type SigninInput = z.infer<typeof signinSchema>;
