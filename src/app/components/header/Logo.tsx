"use client";

import { usePathname } from "next/navigation";

const homePathRe = /^\/(en|vi|ru)?\/?$/i;

const Logo = () => {
  // Only the home page is the current page for this link
  const isHome = homePathRe.test(usePathname() ?? "");

  return (
    // A full page load on purpose: the middleware sends "/" to the visitor's locale
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/"
      aria-current={isHome ? "page" : undefined}
      className="  4xl:text-lg z-50 mr-auto text-base font-extrabold"
    >
      <span className="[font-size:1.02em]">A</span>nna
      <span className="[font-size:1.02em]">B</span>urd.
    </a>
  );
};

export default Logo;
