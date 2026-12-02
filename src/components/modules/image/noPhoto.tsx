import { MdOutlineNoPhotography } from "react-icons/md";

export default function NoPhoto({ width = 20 }: { width?: number }) {
  return (
    <MdOutlineNoPhotography
      className={`text-turquoise font-extralight w-${width} h-${width}`}
    />
  );
}
