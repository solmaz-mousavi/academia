import HeaderUserInfo from "./headerUserInfo";
import NavbarLink from "../navbar/navbarLink";
import { MdLogin } from "react-icons/md";
import { getUserInfo } from "@/services/user/user.service";

export default async function HeaderAuth() {
  const user = await getUserInfo();

  return (
    <div className="px-0 xl:px-3">
      {user ? (
        <HeaderUserInfo username={user.username} image={user.image} />
      ) : (
        <NavbarLink href="/signin">
          <MdLogin className="text-2xl" /> Login
        </NavbarLink>
      )}
    </div>
  );
}
