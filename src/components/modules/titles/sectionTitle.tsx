import { SectionTitleProps } from "@/types/components/header.type";

export default function SectionTitle({
  topTitle,
  mainTitle,
  className="",
}: SectionTitleProps) {
  return (
    <div className={`pt-10 ${className}`}>
      {topTitle && (
        <h4 className="text-primary uppercase text-lg font-bold tracking-wide text-center px-2">
          {topTitle}
        </h4>
      )}
      {mainTitle && (
        <h3 className="text-foreground/95 mb-8 text-2xl md:text-3xl font-semibold text-center px-2">
          {mainTitle}
        </h3>
      )}
    </div>
  );
}
