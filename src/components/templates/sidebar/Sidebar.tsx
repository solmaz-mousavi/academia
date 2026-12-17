"use client";
import { SidebarContent, MobileToggle } from "@/components/templates/sidebar";
import { useState } from "react";
import { LuX } from "react-icons/lu";
import SidebarLogo from "./SidebarLogo";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="h-full">
      {/* mobile siodebar */}
      <MobileToggle setMobileOpen={setMobileOpen} />

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />

          <button
            onClick={() => setMobileOpen(false)}
            className="absolute right-4 top-5 lg:hidden"
            aria-label="Close menu"
          >
            <LuX className="size-6" />
          </button>

          <aside className="absolute inset-y-0 left-0 flex w-70 flex-col bg-pureBackground shadow-xl">
            <SidebarContent
              collapsed={collapsed}
              setCollapsed={setCollapsed}
              setMobileOpen={setMobileOpen}
            />
          </aside>
        </div>
      )}

      {/* desktop sidebar */}
      <aside
        className={`hidden lg:block card-solid rounded-none min-h-screen h-full transition-all duration-300 relative ${
          collapsed ? "w-19" : "w-65"
        }`}
      >
        <SidebarLogo collapsed={collapsed} />
        <SidebarContent
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          setMobileOpen={setMobileOpen}
        />
      </aside>
    </div>
  );
}
