import Navbar from "./navbar/Navbar";
import HeaderLogo from "./header-logo/HeaderLogo";
import HeaderAuth from "./header-auth/HeaderAuth";
import MobileNavbar from "./navbar/MobileNavbar";
import DropDown from "./navbar/DropDown";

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
