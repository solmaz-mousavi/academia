import { z } from "zod";
import {
  objectIdSchema,
  commentDocumentSchema,
  positiveNumberSchema,
} from "@/schemas";

export const rateSchema = z.object({
  userID: objectIdSchema,
  score: positiveNumberSchema,
  documentID: objectIdSchema,
  documentName: commentDocumentSchema,
});

export type RateInput = z.infer<typeof rateSchema>;
