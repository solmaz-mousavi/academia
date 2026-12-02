"use client";
import { useEffect, useState } from "react";
import NavbarLink from "./navbarLink";
import { NavbarDataType } from "../../../../types/navbar.type";
import { usePathname } from "next/navigation";
import { FaArrowRight } from "react-icons/fa";

export default function DropDown({
  links,
  className,
  children,
}: {
  links: (NavbarDataType | null)[];
  className?: string;
  children: React.ReactNode;
}) {
  const [showMenu, setShowMenu] = useState(false);

  const showMenuHandler = () => {
    setShowMenu(true);
    document
      .getElementById("main-wrapper")
      ?.addEventListener("click", closeMenuHandler);
  };
  const closeMenuHandler = () => {
    setShowMenu(false);
    document
      .getElementById("main-wrapper")
      ?.removeEventListener("click", closeMenuHandler);
  };

  const pathname = usePathname();
  useEffect(() => {
    setShowMenu(false);
  }, [pathname]);

  return (
    <div className={`relative`}>
      <div
        className="navbar-link flex items-center px-4"
        onClick={showMenuHandler}
      >
        {children}
      </div>
      {showMenu ? (
        <div
          className={`bg-gray-dark/70 border border-gray ${
            showMenu ? "opacity-100 visible" : "opacity-0 invisible"
          } absolute ${className}`}
          data-aos="fade-in"
        >
          {links.map((link) =>
            link && link.route ? (
              <NavbarLink
                key={link._id}
                href={link.route}
                closeMenuHandler={() => setShowMenu(false)}
                className="border border-white/10"
              >
                {link.title}
              </NavbarLink>
            ) : (
              link &&
              link.pages && (
                <DropDown
                  key={link._id}
                  links={link.pages}
                  className={`w-full rounded-b-md rounded-tr-md left-50 top-0`}
                >
                  {link.title} <FaArrowRight />
                </DropDown>
              )
            )
          )}
        </div>
      ) : (
        <></>
      )}
    </div>
  );
}
