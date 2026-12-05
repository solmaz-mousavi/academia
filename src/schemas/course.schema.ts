 import { z } from "zod";
 import {
   requiredStringSchema,
   objectIdSchema,
   optionalStringSchema,
   positiveNumberSchema,
 } from "@/schemas";
 
 export const createCourseSchema = z.object({
   title: requiredStringSchema,
   price:positiveNumberSchema,
   description: optionalStringSchema,
   image: optionalStringSchema,
   categoryID: objectIdSchema,
   teacherID: objectIdSchema,
 });
 
 export type CreateCourseInput = z.infer<typeof createCourseSchema>;
 