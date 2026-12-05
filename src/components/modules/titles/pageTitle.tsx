import { hexco } from "@/configs/fonts";
import BreadCrump, { BreadCrumpReplace } from "./breadCrump";

export default function PageTitle({
  title,
  breadCrumpReplace,
}: {
  title: string;
  breadCrumpReplace?: BreadCrumpReplace[];
}) {
  return (
    <div className="student-background pt-20 h-50">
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