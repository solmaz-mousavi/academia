import { NavbarType } from "@/types/components/header.type";
import {
  LuHouse,
  LuGraduationCap,
  LuNotebookPen,
  LuInfo,
  LuMail,
  LuUsersRound,
} from "react-icons/lu";

export const navbarData: NavbarType[] = [
  { _id: "695e75ec89092c6d0a89", title: "Home", icon: LuHouse, route: "/" },
  {
    _id: "695e760189092c6d0a89",
    title: "Courses",
    icon: LuGraduationCap,
    route: "/courses",
  },
  {
    _id: "695e82be53590557492e",
    title: "Team",
    icon: LuUsersRound,
    route: "/team",
  },
  {
    _id: "695e82c053590557492e",
    title: "Journal",
    icon: LuNotebookPen,
    route: "/journal",
  },
  {
    _id: "69591f0b4351003a8066",
    title: "About",
    icon: LuInfo,
    route: "/about",
  },
  {
    _id: "6939cc170abd9cfb36bf",
    title: "Contact",
    icon: LuMail,
    route: "/contact",
  },
];
