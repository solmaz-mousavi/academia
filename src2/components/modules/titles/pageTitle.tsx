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
    <div className="bg-[url(/images/home/bg_2.png)] bg-top-right bg-cover">
      <div
        className="flex justify-center items-center flex-col bg-black/60 sm:bg-transparent h-80 pt-15"
        data-aos="fade-up"
        data-aos-easing="ease-out"
        data-aos-duration="800"
      >
        <h1
          className={`${hexco.className} text-white/70 text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight text-wrap`}
        >
          {title}
        </h1>
        <BreadCrump breadCrumpReplace={breadCrumpReplace} />
      </div>
    </div>
  );
}
