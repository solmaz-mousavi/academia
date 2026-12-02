import { getUserInfo } from "@/utils/getUserInfo";
import { navbarData } from "@/data/navbar";
import NavbarLink from "./navbarLink";
import DropDown from "./dropDown";
import { FaArrowDown } from "react-icons/fa";

export default async function Navbar({ className }: { className?: string }) {
  const user = await getUserInfo();

  return (
    <nav className={className}>
      {navbarData &&
        navbarData.map((item) =>
          item.route ? (
            <NavbarLink key={item._id} href={item.route}>
              {item.title}
            </NavbarLink>
          ) : item.pages ? (
            <DropDown
              key={item._id}
              links={item.pages}
              className={`w-full rounded-b-md left-3 top-12.5`}
            >
              {item.title} <FaArrowDown />
            </DropDown>
          ) : (
            <></>
          )
        )}

      {user && user.role === "ADMIN" && (
        <NavbarLink href="/adminpanel">Admin Panel</NavbarLink>
      )}
    </nav>
  );
}
