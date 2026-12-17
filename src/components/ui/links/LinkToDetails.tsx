import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { IconType } from "react-icons/lib";

export default function LinkToDetails({
  title,
  route,
  Icon = BsArrowRight,
  className = "",
}: {
  title: string;
  route: string;
  Icon?: IconType;
  className?: string;
}) {
  return (
    <Link href={route} className={`flex items-center gap-2 ${className}`}>
      <p className="label font-semibold">{title}</p>
      {Icon && <Icon />}
    </Link>
  );
}
