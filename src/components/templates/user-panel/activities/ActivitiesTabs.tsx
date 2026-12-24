"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Comments", href: "/userpanel/activities/comments" },
  { label: "Rates", href: "/userpanel/activities/rates" },
  { label: "Reactions", href: "/userpanel/activities/reactions" },
];

export default function ActivitiesTabs() {
  const pathname = usePathname();

  return (
    <div className="ps-5 flex items-center">
      {tabs.map((tab) => {
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`px-6 py-1 text-foreground/60 cursor-pointer ${
              pathname === tab.href ? "rounded-t-md bg-pure-background" : ""
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
