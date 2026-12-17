import { MenuGroupProps } from "@/types/components/sidebar.type";
import Link from "next/link";

export default function MenuGroup({
  title,
  items,
  pathname,
  collapsed,
  onNavigate,
}: MenuGroupProps) {
  return (
    <div className="space-y-2">
      {!collapsed && (
        <p className="px-3 text-base text-foreground/60 font-bold">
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
                ? "text-foreground/60 font-bold bg-primary/10 rounded-md"
                : "text-foreground/60 hover:text-primary hover:font-bold"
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