import { navbarData } from "@/data/navbar";
import NavbarLink from "./navbarLink";
import { getUserInfo } from "@/services/user/user.service";

export default async function Navbar({ className }: { className?: string }) {
  const user = await getUserInfo();

  return (
    <nav className={className}>
      {navbarData.map((item) => (
        <NavbarLink key={item._id} href={item.route}>
          {item.title}
        </NavbarLink>
      ))}

      {user && user.role === "ADMIN" && (
        <NavbarLink href="/adminpanel">Admin Panel</NavbarLink>
      )}
    </nav>
  );
}
