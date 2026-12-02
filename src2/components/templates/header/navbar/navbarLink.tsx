"use clinet"
import Link from "next/link";

export default function NavbarLink({
  href,
	closeMenuHandler,
  children,
	className,
}: {
  href: string;
	closeMenuHandler?: ()=> void;
  children: React.ReactNode;
	className?:string;
}) {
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
