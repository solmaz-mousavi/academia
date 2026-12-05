import { BsCamera } from "react-icons/bs";

export default function NoCourseImage({ width = 15 }: { width?: number }) {
  return (
    <BsCamera
      className={`text-grayBackground font-extralight w-${width} h-${width} my-auto`}
    />
  );
}
