"use client";
import { useEffect, useRef, useState } from "react";
import { FaBars } from "react-icons/fa";

type DropDownProps = {
  className?: string;
  children: React.ReactNode;
};

export default function DropDown({ className = "", children }: DropDownProps) {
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
    <div className={`relative ${className}`} ref={menuRef}>
      <button
        type="button"
        className="navbar-link flex items-center px-4"
        onClick={() => setShowMenu((prev) => !prev)}
        aria-expanded={showMenu}
      >
        <FaBars className="h-12.5 text-xl text-white/80 hover:text-white cursor-pointer" />
      </button>

      {showMenu && (
        <div
          className="blur-background absolute -z-1 rounded-b-sm"
          data-aos="fade-down"
          data-aos-distance="30"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) {
              setShowMenu(false);
            }
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
