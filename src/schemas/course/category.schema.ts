import { z } from "zod";
import { requiredStringSchema, optionalStringSchema } from "@/schemas";

export const addCategorySchema = z.object({
  title: requiredStringSchema,
  image: optionalStringSchema,
});

export type AddCategoryInput = z.infer<typeof addCategorySchema>;
