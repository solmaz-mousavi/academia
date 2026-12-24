import { hexco } from "@/configs/fonts";
import BreadCrump from "./BreadCrump";
import { PageTitleProps } from "@/types/components/header.type";
import CurveBackground from "../background/CurveBackground";

export default function PageTitle({
  title,
  breadCrumpReplace,
  className = "",
  children,
  Icon,
}: PageTitleProps) {
  return (
    <div
      className={`relative overflow-hidden bg-primary/10 pt-20 min-h-50 pb-10 ${className}`}
    >
      {Icon ? (
        <>
          <Icon className="absolute size-125 right-0 top-0 text-primary/10 -rotate-45" />
          <Icon className="absolute size-100 -bottom-30 right-0 text-primary/10 rotate-12" />
        </>
      ) : (
        <CurveBackground />
      )}

      <div
        className="container bg-black/60 sm:bg-transparent"
        data-aos="fade-up"
        data-aos-easing="ease-out"
        data-aos-duration="800"
      >
        <h1
          className={`${hexco.className} text-foreground/80 text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight text-wrap`}
        >
          {title}
        </h1>
        <BreadCrump breadCrumpReplace={breadCrumpReplace} />
        {children}
      </div>
    </div>
  );
}
