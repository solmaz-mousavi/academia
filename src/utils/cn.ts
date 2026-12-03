import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(...inputs));
};

// export const getComponentStyles = <
//   T extends Record<string, string>
// >(
//   styles: T,
//   ...customStyles: (Partial<Record<keyof T, string>> | undefined)[]
// ) => {
//   return (key: keyof T) => cn(styles[key], ...customStyles.map((style) => style?.[key]));
// };

