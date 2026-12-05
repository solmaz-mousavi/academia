import { z } from "zod";
import {
  objectIdSchema,
  likeDocumentSchema,
} from "@/schemas";

export const likeSchema = z.object({
  userID: objectIdSchema,
  documentID: objectIdSchema,
  documentName: likeDocumentSchema,
});

export type LikeInput = z.infer<typeof likeSchema>;
