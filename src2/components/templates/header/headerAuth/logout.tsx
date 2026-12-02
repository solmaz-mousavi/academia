"use client";
import { MdLogout } from "react-icons/md";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

export default function Logout() {
  const route = useRouter();
  const signout = () => {
    axios
      .get("/api/auth/signout")
      .then((res) => {
        if (res.status === 200) {
          route.refresh();
          toast.success("you have logged out successfully.");
        } else {
          toast.error("something went wrong.");
        }
      })
      .catch(() => {
        toast.error("something went wrong.");
      });
  };
  return (
    <div>
      <MdLogout
        className="text-2xl text-white/70 ml-2 xl:ml-0"
        title="logout"
        onClick={signout}
      />
    </div>
  );
}
