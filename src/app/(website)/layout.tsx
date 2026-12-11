import Footer from "@/components/templates/footer/footer";
import Header from "@/components/templates/header/header";
import React from "react";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Header />
      <div id="main-wrapper">{children}</div>
      <Footer />
    </div>
  );
}
