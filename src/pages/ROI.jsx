import React, { useLayoutEffect } from "react";
import EmailROI from "../components/EmailROI";

// The cold email ROI calculator on its own page, at /roi-calculator and
// /de/roi-calculator. Nothing on the site links here: the address is
// shared directly
const TITLES = {
  de: "Scalar | ROI-Rechner",
  en: "Scalar | ROI calculator",
};

const ROI = ({ lang = "en" }) => {
  // Layout effect, so the tab title is right before the first paint
  useLayoutEffect(() => {
    const prev = document.title;
    document.title = TITLES[lang];
    return () => {
      document.title = prev;
    };
  }, [lang]);

  return (
    // Room for the fixed navbar, as in the main page's hero
    <div className="pt-[66px] md:pt-[73px]">
      <EmailROI lang={lang} />
    </div>
  );
};

export default ROI;
