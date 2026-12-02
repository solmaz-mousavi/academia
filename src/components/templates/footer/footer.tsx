import Subscribe from "./subscribe/subscribe";
import Contact from "./contact/contact";
import QuickLink from "./quickLink/quickLink";
import FooterLogo from "./footerLogo/footerLogo";
import RecentArticles from "./recentArticles/recentArticles";

export default function Footer() {
  return (
    <div>
      <Subscribe />
      <div className="container-lg py-7">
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
