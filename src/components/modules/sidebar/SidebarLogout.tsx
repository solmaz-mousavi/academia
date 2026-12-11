"use client";
import { LuLogOut } from "react-icons/lu";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

export default function SidebarLogout({ collapsed }: { collapsed: boolean }) {
  const router = useRouter();
  const signout = () => {
    axios
      .post("/api/auth/signout")
      .then((res) => {
        if (res.status === 200) {
          router.refresh();
          toast.success("You have logged out successfully.");
        } else {
          toast.error("Something went wrong.");
        }
      })
      .catch(() => {
        toast.error("Something went wrong.");
      });
  };
  return (
    <div className="border-t border-white/50 p-3">
      <button
        className="flex w-full items-center gap-3 cursor-pointet rounded-lg px-3 py-3 text-red-600 transition"
        onClick={signout}
      >
        <LuLogOut className="size-5 shrink-0" />
        {!collapsed && <span>Logout</span>}
      </button>
    </div>
  );
}
