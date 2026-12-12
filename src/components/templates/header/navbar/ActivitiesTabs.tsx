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
    <div className=" p-4 flex items-center">
      {tabs.map((tab) => {
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`px-6 py-4 navbar-link ${
              pathname === tab.href ? "active-navbar-link" : ""
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
