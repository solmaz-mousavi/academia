"use clinet"
import Link from "next/link";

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
  return (
    <Link
      href={href}
      className={`navbar-link px-4 ${className}`}
			onClick={closeMenuHandler}
    >
      {children}
    </Link>
  );
}
