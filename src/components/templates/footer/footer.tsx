import Subscribe from "./subscribe";
import Contact from "./contact";
import QuickLink from "./quickLink";
import FooterLogo from "./footerLogo";
import RecentArticles from "./recentArticles";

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
