import { Inter } from "next/font/google";
import localfont from "next/font/local";

export const inter = Inter({
  variable: "--font-google-inter",
  subsets: ["latin"],
  style: "normal",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const hexco = localfont({
  src: [{ path: "../../public/fonts/HEXCO.ttf", style: "normal", weight: "500" }],
  display: "swap",
  variable: "--font-local-hexco",
});
