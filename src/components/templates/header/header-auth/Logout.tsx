"use client";
import { MdLogout } from "react-icons/md";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";

export default function Logout() {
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
    <div title="logout">
      <MdLogout
        className="text-2xl text-foreground/70 ml-2 xl:ml-0 cursor-pointer"
        title="logout"
        onClick={signout}
      />
    </div>
  );
}
