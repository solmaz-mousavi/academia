import { z } from "zod";
import {
  requiredStringSchema,
  objectIdSchema,
  optionalStringSchema,
} from "@/schemas";

export const addArticleSchema = z.object({
  title: requiredStringSchema,
  image: optionalStringSchema,
  description: optionalStringSchema,
  categoryID: objectIdSchema,
  authorID: objectIdSchema,
});

export type AddArticleInput = z.infer<typeof addArticleSchema>;
