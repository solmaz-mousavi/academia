import { IconType } from "react-icons/lib";

export type NavbarType = {
  _id: string;
  title: string;
  icon: IconType;
  route: string;
};

export type DropDownProps = {
  className?: string;
  children: React.ReactNode;
};

export type HeaderUserInfoProps = {
  username: string;
  image?: string;
};
export type NavbarLinkProps = {
  href: string;
  closeMenuHandler?: () => void;
  children: React.ReactNode;
  className?: string;
};

export type BreadCrumpReplace = { value: string; replace: string };

export type BreadCrumpProps = {
  breadCrumpReplace?: BreadCrumpReplace[];
  className?: string;
};

export type PageTitleProps = {
  title: string;
  breadCrumpReplace?: BreadCrumpReplace[];
  className?: string;
  children?:React.ReactNode;
  Icon?:IconType;
};
export type PanelTitleProps = {
  title: string;
  description?: string;
  className?: string;
};

export type SectionTitleProps = {
  topTitle?: string;
  mainTitle?: string;
  className?: string;
};

export type SmTitleProps = {
  title?: string;
  className?: string;
  children?: React.ReactNode;
};
export type HeaderUserSmThumbProps = {
  image?: string;
  username: string;
  route: string;
  className?: string;
};
