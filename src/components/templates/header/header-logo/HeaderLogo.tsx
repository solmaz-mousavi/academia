import Link from "next/link";

export default function HeaderLogo() {
  return (
    <div className="uppercase tracking-tight text-right pr-4 pt-2 md:pt-1 bg-primary relative w-45 md:w-50 after:content-[''] after:absolute after:-left-6.25 after:top-0 after:bottom-0 after:w-6.25 after:h-full after:bg-transparent after:border-b-50 after:border-b-primary after:border-l-25 after:border-l-transparent">
      <p className="text-xl md:text-2xl font-semibold leading-none text-foreground/80 hover:text-foreground">
        <Link href="/">academia</Link>
      </p>
      <p className="text-[10px] md:text-[11px] text-foreground/80">
        online education & learning
      </p>
    </div>
  );
}
