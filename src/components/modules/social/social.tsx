import { social } from "@/data/social";
import Link from "next/link";

export default function Social({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-1 ${className}`}>
      {social &&
        social.map((item) => (
          <div key={item.id} className="bg-primary rounded-full p-2.5">
            <Link
              href={item.href}
              className="text-base font-bold text-background"
            >
              <item.icon />
            </Link>
          </div>
        ))}
    </div>
  );
}
