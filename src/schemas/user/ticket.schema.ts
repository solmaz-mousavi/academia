import { z } from "zod";

export const addTicketSchema = z.object({
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(120, "Subject must be less than 120 characters"),

  category: z.enum([
    "GENERAL",
    "ACCOUNT",
    "COURSE",
    "PAYMENT",
    "TECHNICAL",
    "OTHER",
  ]),

  message: z
    .string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(3000, "Message must be less than 3000 characters"),
});

export type AddTicketInput = z.infer<typeof addTicketSchema>;
