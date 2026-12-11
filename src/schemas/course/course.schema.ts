 import { z } from "zod";
 import {
   requiredStringSchema,
   objectIdSchema,
   optionalStringSchema,
   positiveNumberSchema,
 } from "@/schemas";
 
 export const addCourseSchema = z.object({
   title: requiredStringSchema,
   price:positiveNumberSchema,
   description: optionalStringSchema,
   image: optionalStringSchema,
   categoryID: objectIdSchema,
   teacherID: objectIdSchema,
 });
 
 export type AddCourseInput = z.infer<typeof addCourseSchema>;
 