import Image from "next/image";
import { intro } from "@/data/intro";
import IntroThumb from "./introThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";

export default function Intro() {
  return (
    <section className="bg-background">
      <div className="container flex-center flex-col lg:flex-row min-h-150">
        <div className="w-full sm:w-1/2 sm:min-w-100 h-full relative overflow-hidden flex-center">
          <Image
            src="/images/home/bg2.png"
            alt="academia"
            width={500}
            height={750}
            sizes="1000px"
            className=""
          />
        </div>

        <div className="px-6 w-full sm:w-1/2" data-aos="fadeInUp">
          <SectionTitle
            topTitle="learn anything"
            mainTitle="Benefits About Online Learning Expertise"
          />

          {intro && intro.map((item) => <IntroThumb key={item.id} {...item} />)}
        </div>
      </div>
    </section>
  );
}
