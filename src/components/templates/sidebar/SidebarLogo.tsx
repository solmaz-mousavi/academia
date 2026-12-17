import Link from "next/link";

export default function SidebarLogo({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="p-2 bg-primary w-full">
      <Link href="/">
        <div className="ps-4">
          <span className="text-4xl text-white font-black">A</span>
          
          {!collapsed && (
            <span
              className={`tracking-tight text-xl md:text-2xl pb-2 font-semibold leading-none text-white/80 hover:text-white`}
            >
              cademia
            </span>
          )}
        </div>
      </Link>

      <div className="h-4">
        {!collapsed && (
          <p
            className={`text-[10px] md:text-[11px] text-white/80 ps-4`}
          >
            online education & learning
          </p>
        )}
      </div>
    </div>
  );
}
