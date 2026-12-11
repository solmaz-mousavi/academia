
import { z } from "zod";

export const addTicketSchema = z.object({
  subject: z.string().trim().min(3).max(120),
  category: z.enum([
    "GENERAL",
    "ACCOUNT",
    "COURSE",
    "PAYMENT",
    "TECHNICAL",
    "OTHER",
  ]),
  message: z.string().trim().min(5).max(3000),
});
