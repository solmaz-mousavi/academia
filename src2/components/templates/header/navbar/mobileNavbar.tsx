import { getUserInfo } from "@/utils/getUserInfo";
import { navbarData } from "@/data/navbar";
import { FaBars } from "react-icons/fa";
import DropDown from "./dropDown";

export default async function MobileNavbar({
  className,
}: {
  className?: string;
}) {
  const user = await getUserInfo();
  let adminPanelMenu = null;
  if (user && user.role === "ADMIN") {
    adminPanelMenu = {
      _id: crypto.randomUUID(),
      title: "Admin Panel",
      route: "/adminpanel",
    };
  }

  return (
    <nav className={`group relative ${className}`}>
      <DropDown
        links={[...navbarData, adminPanelMenu]}
        className={`w-50 rounded-b-md top-12.5`}
      >
        <FaBars className="h-12.5 text-xl text-white/80 hover:text-white cursor-pointer" />
      </DropDown>
    </nav>
  );
}
