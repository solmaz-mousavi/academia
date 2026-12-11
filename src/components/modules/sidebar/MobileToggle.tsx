import React, { Dispatch, SetStateAction } from "react";
import { LuMenu } from "react-icons/lu";

export default function MobileToggle({
  setMobileOpen,
}: {
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-sm border border-gray/40 bg-pureBackground p-2 shadow lg:hidden"
        aria-label="Open menu"
      >
        <LuMenu className="size-6" />
      </button>
    </div>
  );
}
