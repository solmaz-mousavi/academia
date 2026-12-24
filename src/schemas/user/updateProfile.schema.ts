import z from "zod";
import { imageSchema, optionalEmailSchema, optionalPhoneSchema, optionalStringSchema, requiredStringSchema } from "../shared/common.schema";

export const updateProfileSchema = z.object({
  username: requiredStringSchema,
  email: optionalEmailSchema,
  phone: optionalPhoneSchema,
  bio: optionalStringSchema,
  education: optionalStringSchema,
  image: imageSchema,
});

export const uploadProfileSchema = z.object({
  image: imageSchema,
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UploadProfileInput = z.infer<typeof uploadProfileSchema>;