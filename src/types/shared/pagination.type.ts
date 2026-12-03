import { paginationSchema } from "@/schemas";
import { z } from "zod";

export type Pagination = z.infer<typeof paginationSchema>;