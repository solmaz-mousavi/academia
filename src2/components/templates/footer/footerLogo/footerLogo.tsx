import Link from "next/link";
import Social from "../../../modules/social/social";

export default function FooterLogo() {
  return (
    <div className="w-full sm:w-1/2 xl:-w-75 p-5">
      <p className="uppercase tracking-tight text-2xl font-bold leading-none text-black/80">
        <Link href="/">academia</Link>
      </p>
      <p className="uppercase tracking-tight text-[11px] font-medium text-turquoise">
        online education & learning
      </p>

      <p className="desc my-4">
        A small river named Duden flows by their place and supplies it with the
        necessary regelialia.
      </p>

      <div className="flex gap-2">
        <Social />
      </div>
    </div>
  );
}
