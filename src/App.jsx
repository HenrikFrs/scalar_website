import React, { useEffect, useLayoutEffect } from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import Lenis from "lenis";
import { Navbar } from "./components/Header";
import Footer from "./components/Footer";
import SiteFooter from "./components/SiteFooter";
import Home from "./pages/Home";
import ColdEmail from "./pages/ColdEmail";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import AGB from "./pages/AGB";
import ROI from "./pages/ROI";
import CookieBanner from "./components/CookieBanner";
import { home, navLinks } from "./content/home";
import { otherLangPath, useLang } from "./lib/lang";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    window.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      window.lenis = null;
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <Router basename="/">
      <Layout />
    </Router>
  );
}

// Every page shares the main page's navbar and footer in the current
// language, except the archived cold email page, which keeps its own
const Layout = () => {
  const { pathname, hash } = useLocation();
  const lang = useLang();
  const t = home[lang];
  const isColdEmail = pathname.startsWith("/cold-email");

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    // overflow-x-clip, not hidden: hidden would break the sticky sections
    <div className="min-h-screen bg-background bg-noise text-body relative isolate overflow-x-clip">
      {isColdEmail ? (
        <Navbar />
      ) : (
        <Navbar
          links={navLinks(lang)}
          ctaLabel={t.cta}
          homeHref={t.home}
          langSwitch={{ ...t.switchLang, href: otherLangPath(pathname) }}
        />
      )}
      <main>
        <Routes>
          <Route path="/" element={<Home lang="en" />} />
          <Route path="/de" element={<Home lang="de" />} />
          {/* The old address of the English main page */}
          <Route path="/en" element={<Navigate to={`/${hash}`} replace />} />
          <Route path="/cold-email" element={<ColdEmail />} />
          {/* Not linked anywhere on the site */}
          <Route path="/roi-calculator" element={<ROI lang="en" />} />
          <Route path="/de/roi-calculator" element={<ROI lang="de" />} />
          {/* The old address of the LinkedIn page */}
          <Route path="/linkedin" element={<Navigate to={`/${hash}`} replace />} />
          <Route path="/imprint" element={<Impressum />} />
          <Route path="/privacy-policy" element={<Datenschutz />} />
          <Route path="/agb" element={<AGB lang="de" />} />
          <Route path="/terms" element={<AGB lang="en" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {isColdEmail ? <Footer /> : <SiteFooter lang={lang} />}
      <CookieBanner lang={lang} />
    </div>
  );
};

export default App;
