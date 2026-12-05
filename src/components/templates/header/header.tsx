import Navbar from "./navbar/navbar";
import HeaderLogo from "./headerLogo/headerLogo";
import HeaderAuth from "./headerAuth/headerAuth";
import MobileNavbar from "./navbar/mobileNavbar";
import DropDown from "./navbar/dropDown";

export default function Header() {
  return (
    <section className="blur-background flex container-lg justify-between h-12.5 fixed top-2.5 left-0 right-0 z-10">
      <div className="flex items-center">
        <DropDown className="xl:hidden">
          <MobileNavbar />
        </DropDown>
        <HeaderAuth />
      </div>

      <Navbar className="hidden xl:flex" />
      <HeaderLogo />
    </section>
  );
}
