import { z } from "zod";
import { objectIdSchema } from "@/schemas";


// Server-side validation
export const courseProgressSchema = z.object({
  userID: objectIdSchema,
  courseID: objectIdSchema,
  lessonID: objectIdSchema,
});

// Client-side validation
export const addCourseProgressSchema = z.object({
  courseID: objectIdSchema,
  lessonID: objectIdSchema,
});

export type CourseProgressInput = z.infer<typeof courseProgressSchema>;
export type AddCourseProgressInput = z.infer<typeof addCourseProgressSchema>;
