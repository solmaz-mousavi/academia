"use client";
import { useEffect, useRef, useState } from "react";
import NavbarLink from "./navbarLink";
import { NavbarDataType } from "../../../../types/navbar.type";
import { FaArrowRight } from "react-icons/fa";

type DropDownProps = {
  links: (NavbarDataType | null)[];
  className?: string;
  children: React.ReactNode;
};

export default function DropDown({
  links,
  className = "",
  children,
}: DropDownProps) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        className="navbar-link flex items-center px-4"
        onClick={() => setShowMenu((prev) => !prev)}
        aria-expanded={showMenu}
      >
        {children}
      </button>

      {showMenu && (
        <div
          className={`bg-black/15 backdrop-blur-md border border-gray absolute -z-1 ${className}`}
          data-aos="fade-down"
          data-aos-distance="30"
        >
          {links.map((link) =>
            link?.route ? (
              <NavbarLink
                key={link._id}
                href={link.route}
                closeMenuHandler={() => setShowMenu(false)}
                className="border border-white/10"
              >
                {link.title}
              </NavbarLink>
            ) : link?.pages ? (
              <DropDown
                key={link._id}
                links={link.pages}
                className="w-full rounded-b-md rounded-tr-md left-50 top-0"
              >
                {link.title} <FaArrowRight />
              </DropDown>
            ) : null,
          )}
        </div>
      )}
    </div>
  );
}
