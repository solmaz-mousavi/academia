"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavbarLinkProps = {
  href: string;
	closeMenuHandler?: ()=> void;
  children: React.ReactNode;
	className?:string;
};

export default function NavbarLink({
  href,
	closeMenuHandler,
  children,
	className = "",
}: NavbarLinkProps) {
    const pathname = usePathname();
    const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      className={`navbar-link relative px-4 h-8 my-auto ${active ? "active-navbar-link" : ""} ${className}`}
			onClick={closeMenuHandler}
    >
      {children}
    </Link>
  );
}
