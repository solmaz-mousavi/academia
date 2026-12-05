import { z } from "zod";
import {
  requiredStringSchema,
  objectIdSchema,
  commentDocumentSchema,
  optionalObjectIdSchema,
} from "@/schemas";

export const commentSchema = z.object({
  userID: objectIdSchema,
  message: requiredStringSchema,
  documentID: objectIdSchema,
  documentName: commentDocumentSchema,
  replyTo: optionalObjectIdSchema,
});

export type CommentInput = z.infer<typeof commentSchema>;
