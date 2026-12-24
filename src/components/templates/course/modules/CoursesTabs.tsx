"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CoursesTabs({
  courseID,
}: {
  courseID: string;
}) {
  const tabs = [
    { label: "Comments", href: `/courses/${courseID}/comments` },
    { label: "Notes", href: `/courses/${courseID}/notes` },
    { label: "Attachments", href: `/courses/${courseID}/attachments` },
  ];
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
