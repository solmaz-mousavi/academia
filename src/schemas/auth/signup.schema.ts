import { z } from "zod";
import {
  requiredStringSchema,
  emailSchema,
  passwordSchema,
  phoneSchema,
  optionalStringSchema,
} from "../shared/common.schema";

export const signupSchema = z.object({
  username: requiredStringSchema,
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema,
  image: optionalStringSchema,
  bio: optionalStringSchema,
  education: optionalStringSchema,
});

export type SignupInput = z.infer<typeof signupSchema>;
