"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function LogoutAll() {
  const router = useRouter();
  const logoutAll = async () => {
    try {
      await axios.post("/api/user/logout-all");

      toast.success("Your profile updated successfully.");
      router.push("/userpanel");
      router.refresh();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };
  return (
    <div>
      <button
        className="btn-light px-6 py-2 my-10"
        onClick={logoutAll}
      >
        Logout from all devices
      </button>
    </div>
  );
}
