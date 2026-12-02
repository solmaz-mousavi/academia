import { FaLaptopCode } from "react-icons/fa6";

export default function NoCourseImage({ width = 15 }: { width?: number }) {
  return (
    <FaLaptopCode
      className={`text-turquoise font-extralight w-${width} h-${width}`}
    />
  );
}
