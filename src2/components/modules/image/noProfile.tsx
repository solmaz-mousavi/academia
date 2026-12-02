import { FaUser } from "react-icons/fa6";

export default function NoProfile({ width = 20, className }: { width?: number; className?:string }) {
  return <FaUser className={`text-turquoise w-${width} h-${width} ${className}`} />;
}
