import { social } from "@/data/social";
import Link from "next/link";

export default function Social() {
  return (
    <>
      {social &&
        social.map((item) => (
          <div key={item.id} className="bg-turquoise rounded-full p-2.5">
            <Link href={item.href} className="text-base font-bold text-white">
              <item.icon />
            </Link>
          </div>
        ))}
    </>
  );
}
