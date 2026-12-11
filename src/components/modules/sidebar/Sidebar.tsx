"use client";
import MobileToggle from "@/components/modules/sidebar/MobileToggle";
import { SidebarContent } from "@/components/modules/sidebar/SidebarContent";
import { useState } from "react";
import { LuX } from "react-icons/lu";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      {/* Mobile Toggle */}
      <MobileToggle setMobileOpen={setMobileOpen} />

      {/* Desktop Sidebar */}
      <aside
        className={`blur-background hidden min-h-screen h-full shrink-0 flex-col transition-all duration-300 lg:flex relative ${
          collapsed ? "w-19" : "w-65"
        }`}
      >
        <SidebarContent
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          setMobileOpen={setMobileOpen}
        />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />

          <aside className="absolute inset-y-0 left-0 flex w-70 flex-col bg-pureBackground shadow-xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-4 top-5"
              aria-label="Close menu"
            >
              <LuX className="size-6" />
            </button>

            <SidebarContent
              collapsed={collapsed}
              setCollapsed={setCollapsed}
              setMobileOpen={setMobileOpen}
            />
          </aside>
        </div>
      )}
    </>
  );
}
