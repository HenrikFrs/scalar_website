import { useLocation } from "react-router-dom";

// The site is German by default; English lives under /en, plus /terms
// (the English AGB). /cold-email is an English page kept for later.
export const langOf = (pathname) =>
  pathname === "/en" ||
  pathname.startsWith("/en/") ||
  pathname === "/terms" ||
  pathname.startsWith("/cold-email")
    ? "en"
    : "de";

export const useLang = () => langOf(useLocation().pathname);

// The same page in the other language. Pages that exist in only one
// language switch to the other language's home page
const PAIRS = [
  ["/", "/en"],
  ["/agb", "/terms"],
];
export const otherLangPath = (pathname) => {
  for (const [de, en] of PAIRS) {
    if (pathname === de) return en;
    if (pathname === en) return de;
  }
  return langOf(pathname) === "en" ? "/" : "/en";
};
