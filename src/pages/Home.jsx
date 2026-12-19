import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { MagneticButton } from "../components/Header";
import HeroGrid from "../components/HeroGrid";
import { Section, SectionBorder, SectionHeader } from "../components/ui";
import { CAL_SECTION_ID } from "../lib/cal";
import { SystemSteps } from "../components/System";
import CampaignResults from "../components/CampaignResults";
import LiveReplies from "../components/LiveReplies";
import Testimonials from "../components/Testimonials";
import {
  CopyVisual,
  DomainsVisual,
  ThreadVisual,
  MeetingVisual,
  ListVisual,
} from "../components/SystemVisuals";
import { home } from "../content/home";

gsap.registerPlugin(ScrollTrigger);

// The main page: cold email outreach for B2B, in English at / and in
// German at /de. All copy lives in content/home.js. The navbar
// and footer come from App, so the legal pages share them

// Scrolls to the booking calendar at the bottom of the page
const scrollToBooking = () => {
  const target = document.getElementById(CAL_SECTION_ID);
  if (!target) return;
  if (window.lenis) window.lenis.scrollTo(target, { offset: -80 });
  else target.scrollIntoView({ behavior: "smooth" });
};

// Fades a section's [data-reveal] children up once it scrolls into view
const useReveal = (ref) => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [ref]);
};

// Selected clients, shown as muted logos at the bottom of the hero.
// Logos live in public/clients and are toned down to one muted grey.
// `light` marks a white logo, which is darkened first. A client without a
// logo file yet shows its name instead
const clients = [
  { name: "StrongSuit", logo: "clients/strongsuit.svg", height: "h-7 md:h-8" },
  { name: "Count", logo: "clients/count.png", height: "h-7 md:h-8" },
  {
    name: "Kontaktkompass",
    logo: "clients/kontaktkompass.svg",
    height: "h-12 md:h-14",
    light: true,
  },
  { name: "Ronin", logo: "clients/ronin.png", height: "h-6 md:h-7" },
];

// Sits at the bottom of the hero so it reads as part of it: the same boxes
// as the page's other grids, filled with the page colour so the hero grid
// only shows above them. The section rule closes them off below
const ClientLogos = ({ label }) => (
  <div className="relative z-10 bg-background border-t border-borderLight">
    <p className="ui-label text-muted text-center py-6 md:py-8">{label}</p>
    <ul className="grid grid-cols-2 md:grid-cols-4 border-t border-borderLight [&>li]:border-borderLight [&>li:nth-child(odd)]:border-r md:[&>li]:border-r md:[&>li:last-child]:border-r-0 [&>li:nth-child(-n+2)]:border-b md:[&>li:nth-child(-n+2)]:border-b-0">
      {clients.map(({ name, logo, height, light }) => (
        <li
          key={name}
          className="h-20 md:h-28 flex items-center justify-center px-4"
        >
          <img
            src={`${import.meta.env.BASE_URL}${logo}`}
            alt={name}
            className={`client-logo ${light ? "is-light" : ""} ${height} w-auto max-w-full`}
          />
        </li>
      ))}
    </ul>
  </div>
);

// The hero grid fades out around the headline. The hero is taller than the
// first screen (the client logos sit below it), so the fade is centred on
// the first screen rather than on the whole hero, leaving the grid fully
// visible between the button and the logos. Sizes match the default fade
const FIRST_SCREEN = "(100svh - 73px)";
const HERO_GRID_FADE = `radial-gradient(ellipse 60% calc(${FIRST_SCREEN} * 0.62) at 50% calc(${FIRST_SCREEN} / 2), transparent 40%, #000 100%)`;
const HERO_GRID_MASK = {
  maskImage: HERO_GRID_FADE,
  WebkitMaskImage: HERO_GRID_FADE,
};

const Hero = ({ t, cta }) => {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-element", {
        y: 24,
        opacity: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.1,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="pt-[66px] md:pt-[73px]">
      <div className="shell">
        <div className="frame relative overflow-hidden flex flex-col">
          <HeroGrid style={HERO_GRID_MASK} />
          {/* Fills the first screen, so the client logos below only show on scroll */}
          <div className="relative z-10 w-full min-h-[calc(100svh-66px)] md:min-h-[calc(100svh-73px)] flex flex-col items-center justify-center text-center px-[var(--ci)] py-20">
            <span className="hero-element pill-tag mb-6">{t.tag}</span>
            <h1 className="type-h1 text-[34px] sm:text-[40px] md:text-[56px] lg:text-[72px] leading-none text-heading">
              <span className="hero-element block text-balance">
                {t.title}
              </span>
            </h1>

            <p className="hero-element mt-6 type-lead text-body max-w-xl">
              {t.lead}
            </p>

            <MagneticButton
              variant="primary"
              className="hero-element mt-8"
              onClick={scrollToBooking}
            >
              {cta}
            </MagneticButton>
          </div>
          <ClientLogos label={t.clients} />
        </div>
      </div>
      <SectionBorder />
    </section>
  );
};

// The client's side of the work: three steps, then we run everything
const Onboarding = ({ t, id }) => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <Section id={id} ref={ref}>
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        description={t.description}
      />
      <div className="frame-body">
        <div data-reveal className="box-grid">
          {t.steps.map((step) => (
            <div key={step.day} className="p-6 md:p-8 flex flex-col gap-2">
              <span className="type-stat text-foreground mb-6">{step.day}</span>
              <p className="type-title-lg text-heading">{step.title}</p>
              {step.bullets ? (
                <ul className="flex flex-col gap-2 mt-1">
                  {step.bullets.map((b) => (
                    <li key={b} className="type-body text-body flex gap-2.5">
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        className="mt-[5px] flex-shrink-0 text-foreground"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="type-body text-body">{step.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

// The system, built like the cold email page's: alternating rows with a
// diagram, each opening a pop-up with the details
const System = ({ t, id }) => {
  const v = t.visuals;
  const visuals = {
    infrastructure: () => <DomainsVisual {...v.infrastructure} />,
    targeting: () => <ListVisual {...v.targeting} />,
    messaging: () => <CopyVisual {...v.messaging} />,
    reply: () => <ThreadVisual {...v.reply} />,
    meetings: () => <MeetingVisual {...v.meetings} />,
  };

  return (
    <Section id={id} className="text-body">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        description={t.description}
      />
      <SystemSteps
        steps={t.steps}
        visuals={visuals}
        details={t.details}
        detailLabels={t.detailLabels}
        moreLabel={t.moreLabel}
        showMore={false} // "Learn more" pop-ups hidden for now
      />
    </Section>
  );
};

// Everything we do, as two columns of deliverables under the system
// section, like slategtm.com: no boxes, just a thin divider between the
// items of each column. The first half of the items fills the left column
const Services = ({ t, id }) => {
  const ref = useRef(null);
  useReveal(ref);
  const half = Math.ceil(t.items.length / 2);
  const columns = [t.items.slice(0, half), t.items.slice(half)];

  return (
    <Section id={id} ref={ref}>
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        accent={t.accent}
        description={t.description}
      />
      <div
        data-reveal
        className="frame-body grid grid-cols-1 md:grid-cols-2 md:gap-x-16 px-6 md:px-[var(--ci)]"
      >
        {columns.map((items, c) => (
          <ul
            key={c}
            className={`divide-y divide-borderLight ${
              c === 1 ? "border-t border-borderLight md:border-t-0" : ""
            }`}
          >
            {items.map((item) => (
              <li key={item.title} className="flex gap-3 py-6">
                <Check
                  size={16}
                  strokeWidth={1.75}
                  className="mt-1 flex-shrink-0 text-brand"
                  aria-hidden="true"
                />
                <p className="type-body text-body">
                  <span className="font-medium text-heading">
                    {item.title}.
                  </span>{" "}
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </Section>
  );
};

const PANEL_EASE = "0.35s cubic-bezier(0.4, 0, 0.2, 1)";

const FAQ = ({ t }) => {
  const [openIdx, setOpenIdx] = useState(0);
  const ref = useRef(null);
  useReveal(ref);

  return (
    <Section id="faq" ref={ref}>
      <div className="frame-header grid grid-cols-1 gap-y-12 min-[810px]:gap-y-16 min-[1200px]:grid-cols-[minmax(0,460px)_minmax(0,1fr)] min-[1200px]:gap-x-[120px]">
        <SectionHeader
          align="left"
          className="!p-0 md:!items-start"
          eyebrow="FAQ"
          title={t.title}
          description={t.description}
        />
        <div data-reveal className="flex flex-col min-w-0">
          {t.items.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const Icon = isOpen ? Minus : Plus;
            return (
              <div
                key={faq.q}
                className="border-b border-borderLight overflow-hidden"
              >
                <button
                  className="w-full py-6 flex items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="type-title text-heading">{faq.q}</span>
                  <Icon
                    size={18}
                    strokeWidth={1.5}
                    className={`flex-shrink-0 ${isOpen ? "text-brand" : "text-foreground"}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className="grid"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    marginTop: isOpen ? "-8px" : "0",
                    opacity: isOpen ? 1 : 0,
                    transition: `grid-template-rows ${PANEL_EASE}, margin-top ${PANEL_EASE}, opacity ${PANEL_EASE}`,
                  }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="pb-6 max-w-[600px] type-body text-body">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

const Home = ({ lang = "en" }) => {
  const t = home[lang];
  // Section ids in this language, by role: system, process
  const [system, process] = t.nav.map(({ id }) => id);
  const ids = { system, process };

  // Layout effect, so the tab title is right before the first paint
  useLayoutEffect(() => {
    const prev = document.title;
    document.title = t.title;
    return () => {
      document.title = prev;
    };
  }, [t.title]);

  return (
    <>
      <Hero t={t.hero} cta={t.cta} />
      <System t={t.system} id={ids.system} />
      <Onboarding t={t.onboarding} id={ids.process} />
      <CampaignResults
        items={t.results.items}
        eyebrow={t.results.eyebrow}
        title={t.results.title}
        accent={t.results.accent}
        compact
      />
      {/* Without `replies`, it shows the cold email replies */}
      <LiveReplies {...t.replies} />
      <Testimonials {...t.testimonials} />
      <FAQ t={t.faq} />
    </>
  );
};

export default Home;
