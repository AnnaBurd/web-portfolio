"use client";

import { usePathname } from "next/navigation";

const homePathRe = /^\/(en|vi|ru)?\/?$/i;

const Logo = () => {
  // Only the home page is the current page for this link
  const isHome = homePathRe.test(usePathname() ?? "");

  return (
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
