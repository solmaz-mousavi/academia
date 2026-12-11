import { z } from "zod";
import {
  requiredStringSchema,
  optionalStringSchema,
  positiveNumberSchema,
  objectIdSchema,
} from "@/schemas";

export const addLessonSchema = z.object({
  title: requiredStringSchema,
  order: positiveNumberSchema,
  description: optionalStringSchema,
  video: requiredStringSchema,
  duration: positiveNumberSchema,
  attachment: optionalStringSchema,
  topicID: objectIdSchema,
});

export type AddLessonInput = z.infer<typeof addLessonSchema>;
