import { NavbarType } from "@/types/shared/navbar.type";
import Link from "next/link";

export function MenuGroup({
  title,
  items,
  pathname,
  collapsed,
  onNavigate,
}: {
     title:string;
  items:NavbarType[];
  pathname:string;
  collapsed:boolean;
  onNavigate: ()=> void;
}) {
  return (
    <div className="space-y-2">
      {!collapsed && (
        <p className="px-3 text-base text-white font-bold">
          {title}
        </p>
      )}

      {items.map((item) => {
        const Icon = item.icon;
        const active =
          pathname === item.route ||
          pathname.startsWith(`${item.route}/`);

        return (
          <Link
            key={item.route}
            href={item.route}
            onClick={onNavigate}
            title={collapsed ? item.title : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-3 transition ${
              active
                ? "text-white font-bold bg-white/15 border border-white/30 rounded-md shadow-sm"
                : "text-white/70 hover:text-white hover:font-bold"
            }`}
          >
            <Icon className="size-5 shrink-0" />

            {!collapsed && (
              <span className="truncate">{item.title}</span>
            )}
          </Link>
        );
      })}
    </div>
  );
}