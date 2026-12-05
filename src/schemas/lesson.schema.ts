import { z } from "zod";
import {
  requiredStringSchema,
  optionalStringSchema,
  positiveNumberSchema,
  objectIdSchema,
} from "@/schemas";

export const createLessonSchema = z.object({
  title: requiredStringSchema,
  order: positiveNumberSchema,
  description: optionalStringSchema,
  video: requiredStringSchema,
  duration: positiveNumberSchema,
  attachment: optionalStringSchema,
  topicID: objectIdSchema,
});

export type CreateLessonInput = z.infer<typeof createLessonSchema>;
