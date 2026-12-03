import Navbar from "./navbar/navbar";
import HeaderLogo from "./headerLogo/headerLogo";
import HeaderAuth from "./headerAuth/headerAuth";
import MobileNavbar from "./navbar/mobileNavbar";

export default function Header() {
  return (
    <section className="flex container-lg justify-between h-12.5 fixed top-2.5 left-0 right-0 z-10">
      <div className="absolute inset-0 bg-black/15 backdrop-blur-md pointer-events-none -z-1" />
      <div className="flex items-center">
        <MobileNavbar className="h-full xl:hidden"/>
        <HeaderAuth />
      </div>

      <Navbar className="hidden xl:flex" />
      <HeaderLogo />
    </section>
  );
}
