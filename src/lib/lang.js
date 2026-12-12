import { useLocation } from "react-router-dom";

// The site is English by default; German lives under /de, plus /agb (the
// German terms)
export const langOf = (pathname) =>
  pathname === "/de" || pathname.startsWith("/de/") || pathname === "/agb"
    ? "de"
    : "en";

export const useLang = () => langOf(useLocation().pathname);

// The same page in the other language. Pages that exist in only one
// language switch to the other language's home page
const PAIRS = [
  ["/de", "/"],
  ["/agb", "/terms"],
  ["/de/roi-calculator", "/roi-calculator"],
];
export const otherLangPath = (pathname) => {
  for (const [de, en] of PAIRS) {
    if (pathname === de) return en;
    if (pathname === en) return de;
  }
  return langOf(pathname) === "en" ? "/de" : "/";
};
