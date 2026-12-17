import { hexco } from "@/configs/fonts";
import { PanelTitleProps } from "@/types/components/header.type";

export default function PanelTitle({
  title,
  description,
    className = "",
}: PanelTitleProps) {
  return (
    <div className={`pb-5 ${className}`}>
      <h2
        className={`${hexco.className} text-foreground/60 text-xl md:text-3xl lg:text-4xl font-bold tracking-tight text-wrap`}
      >
        {title}
      </h2>
      {description && <p className="textforeground/60">{description}</p>}
    </div>
  );
}
