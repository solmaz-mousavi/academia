import { navbarData } from "@/data/navbar";
import { LuSettings } from "react-icons/lu";
import NavbarLink from "./NavbarLink";
import { getUserInfo } from "@/services/user/user.service";

export default async function MobileNavbar({
  className,
}: {
  className?: string;
}) {
  const user = await getUserInfo();

  return (
    <nav className={`w-50 ${className}`}>
      {navbarData.map(
        (item) =>
          item && (
            <NavbarLink
              key={item._id}
              href={item.route}
              className="border border-foreground/10"
            >
              <div className="flex items-center gap-2">
                <item.icon />
                {item.title}
              </div>
            </NavbarLink>
          ),
      )}
      {user && user.role === "ADMIN" && (
        <NavbarLink href="/adminpanel" className="border border-foreground/10">
          <div className="flex items-center gap-2">
            <LuSettings />
            Admin Panel
          </div>
        </NavbarLink>
      )}
    </nav>
  );
}
