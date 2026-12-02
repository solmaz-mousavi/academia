import { z } from "zod";
import { requiredStringSchema, optionalStringSchema } from "@/schemas";

export const createCategorySchema = z.object({
  title: requiredStringSchema,
  image: optionalStringSchema,
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
