import { z } from "zod";
import {
  requiredStringSchema,
  objectIdSchema,
  optionalStringSchema,
} from "@/schemas";

export const createArticleSchema = z.object({
  title: requiredStringSchema,
  image: optionalStringSchema,
  description: optionalStringSchema,
  categoryID: objectIdSchema,
  authorID: objectIdSchema,
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
