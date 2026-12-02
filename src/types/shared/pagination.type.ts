import { paginationSchema } from "@/schemas/shared/pagination";
import { z } from "zod";

export type Pagination = z.infer<typeof paginationSchema>;