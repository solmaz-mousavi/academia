import { z } from "zod";
import {
  requiredStringSchema,
  passwordSchema,
  optionalEmailSchema,
  optionalPhoneSchema,
} from "../shared/common.schema";

export const signupSchema = z
  .object({
    username: requiredStringSchema,
    email: optionalEmailSchema,
    phone: optionalPhoneSchema,
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupInput = z.infer<typeof signupSchema>;
