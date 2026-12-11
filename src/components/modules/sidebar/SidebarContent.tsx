import { LuChevronLeft } from "react-icons/lu";
import { accountItems, menuItems } from "@/data/userPanel";
import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction } from "react";
import SidebarLogout from "./SidebarLogout";
import MenuGroup from "./MenuGroup";

export default function SidebarContent ({
  collapsed,
  setCollapsed,
  setMobileOpen,
}: {
  collapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const pathname = usePathname();
  return (
    <>
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={`hidden lg:flex items-center justify-center text-white blur-background after:rounded-full absolute top-5 -right-5 rounded-full shadow-md size-10 z-8`}
        aria-label="Toggle sidebar"
      >
        <LuChevronLeft
          className={`size-5 transition-transform ${
            collapsed ? "rotate-180" : ""
          }`}
        />
      </button>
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
};
