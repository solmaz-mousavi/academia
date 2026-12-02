import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";

export default function LinkToDetails({
  title,
  route,
  className,
}: {
  title: string;
  route: string;
  className?: string;
}) {
  return (
    <Link
      href={route}
      className={`flex justify-center items-center gap-2 ${className}`}
    >
      <p className="text-sm">{title}</p>
      <BsArrowRight />
    </Link>
  );
}
