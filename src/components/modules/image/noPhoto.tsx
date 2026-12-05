import { MdOutlineNoPhotography } from "react-icons/md";

export default function NoPhoto({ className = "" }: { className?: string }) {
  return (
    <MdOutlineNoPhotography
      className={`text-foreground/40 font-extralight ${className}`}
    />
  );
}
