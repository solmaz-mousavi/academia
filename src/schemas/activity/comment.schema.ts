import { z } from "zod";
import {
  requiredStringSchema,
  objectIdSchema,
  commentDocumentSchema,
} from "@/schemas";

// Server-side validation
export const commentSchema = z.object({
  userID: objectIdSchema,
  message: requiredStringSchema,
  documentID: objectIdSchema,
  documentName: commentDocumentSchema,
});

// Client-side validation
export const addCommentSchema = z.object({
  message: requiredStringSchema,
});

export type AddCommentInput = z.infer<typeof addCommentSchema>;
export type CommentInput = z.infer<typeof commentSchema>;