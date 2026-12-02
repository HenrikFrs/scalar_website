import React from "react";
import { useLocation } from "react-router-dom";
import { CalEmbed, FooterLink } from "./Footer";
import HeroGrid from "./HeroGrid";
import { Section } from "./ui";
import { CAL_SECTION_ID, CAL_URL } from "../lib/cal";
import { otherLangPath } from "../lib/lang";
import { home, navLinks } from "../content/home";

// Footer of every page except /cold-email: the booking calendar, then
// brand, section links, legal links and the language switch
const SiteFooter = ({ lang }) => {
  const t = home[lang];
  const f = t.footer;
  const { pathname } = useLocation();

  return (
    <footer className="text-body">
      <Section>
        <div className="p-4">
          <div className="relative overflow-hidden rounded-[16px] border border-borderLight">
            <HeroGrid />
            <div
              id={CAL_SECTION_ID}
              className="relative px-4 md:px-[var(--ci)] py-20 md:py-28 flex flex-col items-center text-center scroll-mt-20"
            >
              <h2 className="type-h1 text-heading text-balance max-w-4xl">
                {f.title} <span className="text-muted">{f.accent}</span>
              </h2>
              <p className="mt-5 type-body text-body max-w-xl">
                {f.description}
              </p>
              <CalEmbed theme="light" label={t.cta} />
              <p className="mt-5 type-small text-muted">
                {f.calFallback}{" "}
                <a
                  href={CAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-body"
                >
                  {f.calOpen}
                </a>
              </p>
            </div>
          </div>
        </div>
      </Section>

      <div className="shell">
        <div className="frame p-4">
          <div className="rounded-[8px] border border-borderLight p-4 md:p-8 flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            <div className="flex flex-col gap-6 md:w-80">
              <a href={t.home} className="flex items-center gap-2 w-fit">
                <img
                  src={`${import.meta.env.BASE_URL}logo18-white.svg`}
                  alt="Scalar Logo"
                  className="brand-logo h-6"
                />
                <span className="font-brand font-normal text-[20px] leading-none tracking-[-0.02em] translate-y-px text-foreground">
                  Scalar
                </span>
              </a>
              <p className="type-body text-body">{f.tagline}</p>
            </div>
            <nav className="flex flex-wrap gap-x-4 gap-y-2">
              {navLinks(lang).map((link) => (
                <FooterLink key={link.label} {...link} />
              ))}
            </nav>
          </div>

          <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-4 px-4 md:px-8 pt-6 pb-2">
            <p className="type-small text-muted">
              &copy; {new Date().getFullYear()} Scalar. {f.rights}
            </p>
            <div className="flex flex-wrap gap-6">
              {f.legal.map((link) => (
                <FooterLink key={link.href} {...link} />
              ))}
              <FooterLink
                label={t.switchLang.title}
                href={otherLangPath(pathname)}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
