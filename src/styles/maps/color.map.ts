import { ColorType } from "@/types";

export const bgColorMap : Record<ColorType, string> = {
    primary: "bg-primary text-white",
    background: "bg-background text-foreground",
    foreground: "bg-foreground text-background",

    grayForeground: "bg-grayForeground text-foreground",
    gray: "bg-gray text-foreground",
    grayBackground: "bg-grayBackground text-foreground",

    error: "bg-error text-white",
    success: "bg-success text-white",
    warning: "bg-warning text-[#333]",
}