import Subscribe from "./Subscribe";
import Contact from "./Contact";
import QuickLink from "./QuickLink";
import FooterLogo from "./FooterLogo";
import RecentArticles from "./RecentArticles";

export default function Footer() {
  return (
    <div>
      <Subscribe />
      <div className="container py-7">
        <div className="flex justify-between flex-wrap xl:flex-nowrap">
          <FooterLogo />
          <Contact />
          <QuickLink />
          <RecentArticles />
        </div>
      </div>
    </div>
  );
}
