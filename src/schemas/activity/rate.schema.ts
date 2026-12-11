import { z } from "zod";
import {
  objectIdSchema,
  commentDocumentSchema,
} from "@/schemas";

// Server-side validation
export const rateSchema = z.object({
  userID: objectIdSchema,
  score: z.number().positive("Value must be greater than zero"),
  documentID: objectIdSchema,
  documentName: commentDocumentSchema,
});

// Client-side validation
export const addRateSchema = z.object({
  score: z.number().positive("Value must be greater than zero"),
});

export type RateInput = z.infer<typeof rateSchema>;
export type AddRateInput = z.infer<typeof addRateSchema>;
