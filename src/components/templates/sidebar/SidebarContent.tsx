import { LuChevronLeft, LuX } from "react-icons/lu";
import { accountItems, menuItems } from "@/data/userPanel";
import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction } from "react";
import SidebarLogout from "./SidebarLogout";
import MenuGroup from "./MenuGroup";
import { SidebarContentProps } from "@/types/components/sidebar.type";

export default function SidebarContent({
  collapsed,
  setCollapsed,
  setMobileOpen,
}: SidebarContentProps) {
  const pathname = usePathname();
  return (
    <>


      {/* desktop collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`hidden lg:flex cursor-pointer items-center justify-center text-primary card-solid rounded-full absolute top-13 -right-5 shadow-lg size-10 z-8`}
        aria-label="Toggle sidebar"
      >
        <LuChevronLeft
          className={`size-5 transition-transform ${
            collapsed ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* sidebar content */}
      <nav className="relative flex-1 space-y-6 overflow-y-auto px-3 pt-10 pb-4">
        <MenuGroup
          title="MAIN MENU"
          items={menuItems}
          pathname={pathname}
          collapsed={collapsed}
          onNavigate={() => setMobileOpen(false)}
        />

        <MenuGroup
          title="ACCOUNT"
          items={accountItems}
          pathname={pathname}
          collapsed={collapsed}
          onNavigate={() => setMobileOpen(false)}
        />
      </nav>

      {/* Logout */}
      <SidebarLogout collapsed={collapsed} />
    </>
  );
}
