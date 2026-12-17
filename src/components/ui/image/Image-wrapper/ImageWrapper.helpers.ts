import { ImageFilterType } from "@/types/shared/ImageWrapper.types";

export const filterMap: Record<ImageFilterType, (intensity: number) => React.CSSProperties> = {
  none: () => ({}),

  dark: (intensity) => ({
    backgroundColor: `rgba(0, 0, 0, ${intensity / 100})`,
  }),

  light: (intensity) => ({
    backgroundColor: `rgba(255, 255, 255, ${intensity / 100})`,
  }),

  blur: (intensity) => ({
    backdropFilter: `blur(${(intensity / 100) * 10}px)`,
  }),

  grayscale: (intensity) => ({
    filter: `grayscale(${intensity}%)`,
  }),

  sepia: (intensity) => ({
    filter: `sepia(${intensity}%)`,
  }),
    gradient: () => ({
    background: `linear-gradient(to top, #000000c1 0%,  rgb(0 0 0 / 50%) 50%,  transparent 100%)`,
  }),
};