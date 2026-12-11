import { z } from "zod";
import {
  requiredStringSchema,
  optionalStringSchema,
  positiveNumberSchema,
  objectIdSchema,
} from "@/schemas";

export const addTopicSchema = z.object({
  title: requiredStringSchema,
  order: positiveNumberSchema,
  description: optionalStringSchema,
  courseID: objectIdSchema,
});

export type AddTopicInput = z.infer<typeof addTopicSchema>;
