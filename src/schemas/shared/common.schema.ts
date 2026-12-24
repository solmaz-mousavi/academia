import { z } from "zod";

export const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");

export const arrayOfObjectIdSchema = z.array(
  z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID"),
);

export const optionalObjectIdSchema = objectIdSchema.optional();

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must not exceed 128 characters");

export const emailSchema = z
  .string()
  .trim()
  .pipe(z.email("Invalid email address"));

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[1-9]\d{7,14}$/, "Invalid phone number");

export const optionalEmailSchema = z
  .string()
  .trim()
  .pipe(z.union([z.literal(""), z.email("Invalid email address")]));

export const optionalPhoneSchema = z
  .string()
  .trim()
  .pipe(
    z.union([
      z.literal(""),
      z.string().regex(/^\+?[1-9]\d{7,14}$/, "Invalid phone number"),
    ]),
  );

export const requiredImageSchema = z
  .custom<FileList>()
  .refine((files) => files.length > 0, "Image is required")
  .refine(
    (files) => files[0]?.type.startsWith("image/"),
    "Only image files are allowed",
  );

export const optionalImageSchema = z
  .custom<FileList>()
  .refine(
    (files) => files[0]?.type.startsWith("image/"),
    "Only image files are allowed",
  );

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const requiredStringSchema = z
  .string()
  .trim()
  .min(1, "This field is required");

export const optionalStringSchema = z.string().trim().optional();

export const positiveNumberSchema = z.coerce
  .number()
  .positive("Value must be greater than zero");

export const nonNegativeNumberSchema = z.coerce
  .number()
  .min(0, "Value cannot be negative");

export const positiveIntegerSchema = z.coerce
  .number()
  .int("Value must be an integer")
  .positive("Value must be greater than zero");

export const booleanSchema = z.boolean();

export const urlSchema = z.string().trim().pipe(z.url("Invalid URL"));

export const dateSchema = z.coerce.date();

export const imageSchema = z
  .object({
    secure_url: z.string().url(),
    public_id: z.string().min(1),
    resource_type: z.literal("image"),
  })
  .nullable()
  .optional();

// Enum helper
export const enumSchema = <T extends [string, ...string[]]>(values: T) =>
  z.enum(values);

export const roleSchema = enumSchema([
  "ADMIN",
  "STUDENT",
  "TEACHER",
  "SUPPORT",
]);

export const commentDocumentSchema = enumSchema(["ARTICLE", "COURSE"]);

export const likeDocumentSchema = enumSchema(["ARTICLE", "COURSE", "COMMENT"]);

export const likeDislikeSchema = enumSchema(["LIKE", "DISLIKE"]).optional();

export const attachmentSchema = z.object({
  url: z.string().url(),
  publicID: z.string().min(1),
  resourceType: z.enum(["image", "raw", "video"]).default("raw"),
  name: z.string().min(1),
});