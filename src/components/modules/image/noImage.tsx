import { BsCamera } from "react-icons/bs";

export default function NoImage({ className = "" }: { className?: string }) {
  return (
    <BsCamera
      className={`text-grayBackground font-extralight size-15 my-auto ${className}`}
    />
  );
}
