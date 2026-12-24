"use client";
import { BreadCrumpProps } from "@/types/components/header.type";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsArrowRight } from "react-icons/bs";
import { LuHouse } from "react-icons/lu";

export default function BreadCrump({
  breadCrumpReplace,
  className = "",
}: BreadCrumpProps) {
  const pathname = usePathname();
  let pathnameValue = pathname;

  if (breadCrumpReplace) {
    breadCrumpReplace.forEach((item) => {
      pathnameValue = pathnameValue.replace(item.value, item.replace);
    });
  }
  const pathnameArray = pathname.split("/");
  const pathnameValueArray = pathnameValue.split("/");

  return (
    <div
      className={`text-sm md:text-base text-foreground/60 font-bold flex items-center flex-wrap gap-2 ${className}`}
    >
      <Link href="/">
        <div className="flex items-center gap-2">
          <LuHouse /> home
        </div>
      </Link>
      <BsArrowRight />
      {pathnameArray.map(
        (item, index) =>
          item && (
            <div key={item} className="flex items-center gap-2">
              <Link href={pathnameArray.slice(0, index + 1).join("/")}>
                {pathnameValueArray[index]}
              </Link>
              {pathnameArray.length - 1 !== index && <BsArrowRight />}
            </div>
          ),
      )}
    </div>
  );
}
