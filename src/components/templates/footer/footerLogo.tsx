import Link from "next/link";
import { Social } from "@/components/modules/social";

export default function FooterLogo() {
  return (
    <div className="w-full sm:w-1/2 xl:w-1/4 p-3">
      <p className="uppercase tracking-tight text-2xl font-bold leading-none text-foreground/80">
        <Link href="/">academia</Link>
      </p>
      <p className="uppercase tracking-tight text-[11px] font-medium text-primary">
        online education & learning
      </p>

      <p className="description my-4">
        A small river named Duden flows by their place and supplies it with the
        necessary regelialia.
      </p>

      <div className="flex gap-2">
        <Social />
      </div>
    </div>
  );
}
