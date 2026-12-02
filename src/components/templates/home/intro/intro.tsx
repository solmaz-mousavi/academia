import Image from "next/image";
import { intro } from "@/data/intro";
import IntroThumb from "./introThumb";
import SectionTitle from "@/components/modules/titles/sectionTitle";

export default function Intro() {
  return (
    <section className="bg-bg">
      <div className="container-lg flex-center flex-col lg:flex-row min-h-150">
        <Image
          src="/images/home/intro.jpg"
          alt="academia"
          width={1000}
          height={1500}
          className="w-full sm:w-1/2 sm:min-w-100"
        />

        <div className="px-6" data-aos="fadeInUp">
          <SectionTitle topTitle="learn anything" mainTitle="Benefits About Online Learning Expertise" />

          {intro && intro.map((item) => <IntroThumb key={item.id} {...item} />)}
        </div>
      </div>
    </section>
  );
}
