import { z } from "zod";
import {
  objectIdSchema,
  likeDocumentSchema,
  likeDislikeSchema,
} from "@/schemas";

// Server-side validation
export const reactionSchema = z.object({
  userID: objectIdSchema,
  documentID: objectIdSchema,
  documentName: likeDocumentSchema,
  reaction: likeDislikeSchema,
});

// Client-side validation
export const addReactionSchema = z.object({
  reaction: likeDislikeSchema,
});

export type ReactionInput = z.infer<typeof reactionSchema>;
export type AddReactionInput = z.infer<typeof addReactionSchema>;