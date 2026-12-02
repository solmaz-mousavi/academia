import Navbar from "./navbar/navbar";
import HeaderLogo from "./headerLogo/headerLogo";
import HeaderAuth from "./headerAuth/headerAuth";
import MobileNavbar from "./navbar/mobileNavbar";

export default async function Header() {
  return (
    <section className="flex container-lg justify-between h-12.5 bg-black/15 backdrop-blur-lg fixed top-2.5 left-0 right-0 z-10">
      <div className="flex items-center">
        <MobileNavbar className="h-full xl:hidden"/>
        <HeaderAuth />
      </div>

      <Navbar className="hidden xl:flex" />
      <HeaderLogo />
    </section>
  );
}
