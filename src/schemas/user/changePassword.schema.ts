import z from "zod";
import { passwordSchema, requiredStringSchema } from "../shared/common.schema";

export const changePasswordSchema = z
  .object({
    currentPassword: requiredStringSchema,
    newPassword: passwordSchema,
    confirmPassword: requiredStringSchema,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password.",
    path: ["newPassword"],
  });

export type ChangePasswordInput = z.infer<
  typeof changePasswordSchema
>;