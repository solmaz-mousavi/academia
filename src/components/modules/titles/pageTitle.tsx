import { hexco } from "@/configs/fonts";
import BreadCrump from "./BreadCrump";
import {  PageTitleProps } from "@/types/components/header.type";

export default function PageTitle({
  title,
  breadCrumpReplace,
    className = "",
}: PageTitleProps) {
  return (
    <div className={`bg-blue pt-20 h-50 ${className}`}>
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
      </div>
    </div>
  );
}


//bg-[url(/images/home/bg_2.png)] bg-top-right bg-cover