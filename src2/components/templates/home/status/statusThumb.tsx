import CounterUp from "@/components/modules/counterUp/CounterUp";
import Image from "next/image";

export default function StatusThumb({
  title,
  number,
  image,
}: {
  title: string;
  number: number;
  image: string;
}) {
  return (
    <div className="flex justify-start items-center gap-5 py-10 px-4 w-65">
      {image && (
        <Image
          src={image}
          alt={title}
          width={60}
          height={60}
          className="w-15 h-15"
        />
      )}
      <div>
        <CounterUp number={number} className="text-white text-5xl font-bold" />
        <h4 className="uppercase font-normal text-base/snug text-gray-dark text-wrap">
          {title}
        </h4>
      </div>
    </div>
  );
}
