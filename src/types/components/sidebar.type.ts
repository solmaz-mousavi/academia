import { Dispatch, SetStateAction } from "react";
import { NavbarType } from "./header.type";
import { TeacherType } from "../user/user.type";

export type MenuGroupProps = {
  title: string;
  items: NavbarType[];
  pathname: string;
  collapsed: boolean;
  onNavigate: () => void;
};

export type MobileToggleProps = {
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
};

export type SidebarContentProps = {
  collapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
};
export type TeacherInfoProps = {
  teacher: TeacherType;
  className?: string;
};
