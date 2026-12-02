import { z } from "zod";

export type ValidationResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      errors: z.ZodFlattenedError<T>["fieldErrors"];
    };

export const validate = <T extends z.ZodType>(
  schema: T,
  data: unknown
): ValidationResult<z.output<T>> => {
  const result = schema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  return {
    success: true,
    data: result.data,
  };
};