import { hexco } from "@/configs/fonts";

export default function PanelTitle({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="container py-10">
      <h2
        className={`${hexco.className} text-white text-2xl md:text-5xl lg:text-5xl font-bold tracking-tight text-wrap`}
      >
        {title}
      </h2>
      {description && <p className="text-white/80">{description}</p>}
    </div>
  );
}
