import { NavbarDataType } from "@/types/navbar.type";

export const navbarData: NavbarDataType[] = [
  { _id: "695e75ec89092c6d0a89", title: "Home", route: "/" },
  { _id: "695e760189092c6d0a89", title: "Courses", route: "/courses" },
  { _id: "695e82be53590557492e", title: "Team", route: "/team" },
  {
    _id: "695f0b4351003557492e",
    title: "General Pages",
    pages: [
      { _id: "695e82c053590557492e", title: "Journal", route: "/journal" },
      { _id: "69591f0b4351003a8066", title: "About", route: "/about" },
      { _id: "6939cc170abd9cfb36bf", title: "Contact", route: "/contact" },
    ],
  },
];
