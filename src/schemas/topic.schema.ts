import { z } from "zod";
import {
  requiredStringSchema,
  optionalStringSchema,
  positiveNumberSchema,
  objectIdSchema,
} from "@/schemas";

export const createTopicSchema = z.object({
  title: requiredStringSchema,
  order: positiveNumberSchema,
  description: optionalStringSchema,
  courseID: objectIdSchema,
});

export type CreateTopicInput = z.infer<typeof createTopicSchema>;
