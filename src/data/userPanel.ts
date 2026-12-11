import { NavbarType } from "@/types/shared/navbar.type";
import {
  LuLayoutDashboard,
  LuBookOpen,
  LuHeart,
  LuMessageSquare,
  LuUserRound,
  LuBell,
  LuSettings,
  LuHouse,
} from "react-icons/lu";

export const menuItems: NavbarType[] = [
  {
    _id: "695e75ec55552c6d0a89",
    title: "Home",
    route: "/",
    icon: LuHouse,
  },
  {
    _id: "695e75ec89092c6d0a89",
    title: "Dashboard",
    route: "/userpanel/dashboard",
    icon: LuLayoutDashboard,
  },
  {
    _id: "695e760189092c6d0a89",
    title: "My Courses",
    route: "/userpanel/courses",
    icon: LuBookOpen,
  },
  {
    _id: "695e82c053590557492e",
    title: "Activities",
    route: "/userpanel/activities",
    icon: LuHeart,
  },
  {
    _id: "69591f0b4351003a8066",
    title: "My Comments",
    route: "/userpanel/comments",
    icon: LuMessageSquare,
  },
];

export const accountItems: NavbarType[] = [
  {
    _id: "695e75ec89092c6d0a22",
    title: "My Profile",
    route: "/userpanel/profile",
    icon: LuUserRound,
  },
  {
    _id: "695e760189092c6d0a33",
    title: "Tickets",
    route: "/userpanel/tickets",
    icon: LuBell,
  },
  {
    _id: "695e82be535905574922",
    title: "Settings",
    route: "/userpanel/settings",
    icon: LuSettings,
  },
];
