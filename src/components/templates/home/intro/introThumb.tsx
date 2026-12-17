import SmTitle from "@/components/modules/titles/SmTitle";
import { IntroThumbProps } from "@/types/components/intro.type";
import Image from "next/image";

export default function IntroThumb({
  title,
  desc,
  image,
}:IntroThumbProps) {
  return (
    <div className="card-solid rounded-b-sm flex flex-col sm:flex-row justify-center items-start py-7 px-7 m-2.5 ">
      <Image
        src={image}
        alt="academia"
        width={56}
        height={56}
        className="w-14 h-14"
      />

      <div className="pl-0 sm:pl-5">
				<SmTitle title={title} />
        <p className="text-gray text-sm md:text-base">{desc}</p>
      </div>
    </div>
  );
}
