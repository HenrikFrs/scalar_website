import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BreakdownRow,
  BreakdownSection,
  NumberField,
  SliderField,
} from "./ROICalculator";
import { Section, SectionHeader } from "./ui";
import {
  EMAILS_PER_DOMAIN,
  EMAILS_PER_INBOX_PER_DAY,
  EMAILS_PER_LEAD,
  INBOXES_PER_DOMAIN,
  SENDING_DAYS,
  getInfra,
} from "../lib/infra";

gsap.registerPlugin(ScrollTrigger);

// ROI calculator for the main page, in German or English, with a switch
// between LinkedIn and cold email. Same layout as the cold email page's
// calculator, but it shows the return only, not the investment. The
// LinkedIn state lives in useLinkedInModel, the cold email state in
// useColdEmailModel further down

// Connection requests one profile sends per week, kept well under LinkedIn's
// weekly limit so the accounts stay safe
const REQUESTS_PER_PROFILE_PER_WEEK = 100;
const WEEKS_PER_MONTH = 4.3;
export const REQUESTS_PER_PROFILE = Math.round(
  REQUESTS_PER_PROFILE_PER_WEEK * WEEKS_PER_MONTH,
);

// HeyReach Growth, monthly billing (heyreach.io/pricing, Nov 2026): billed
// per LinkedIn sender, with a lower rate for every sender from 10 senders on.
// Includes a dedicated proxy per sender. Prices are in USD
const HEYREACH_USD = { base: 79, volume: 59, volumeFrom: 10 };
// Fixed conversion for the calculator; update when the rate moves a lot
const USD_TO_EUR = 0.86;
export const heyreachPerSender = (senders) =>
  (senders >= HEYREACH_USD.volumeFrom
    ? HEYREACH_USD.volume
    : HEYREACH_USD.base) * USD_TO_EUR;

// The three tiers. The monthly base is the work fee plus software at cost.
// The work fee is the same flat amount in every tier and has no setup cost
// built in; the setup is free
const WORK_FEE_EUR = 1000;
export const TIERS = [
  {
    key: "solo",
    name: "Solo",
    profiles: 3,
    workFee: WORK_FEE_EUR,
    minTerm: 2,
    // Only the entry tier shows a price; the others are quoted in the call
    showPrice: true,
  },
  {
    key: "growth",
    name: "Growth",
    profiles: 10,
    workFee: WORK_FEE_EUR,
    minTerm: 2,
  },
  {
    key: "scale",
    name: "Scale",
    // Custom: as many profiles as the client needs
    profiles: null,
    workFee: WORK_FEE_EUR,
    minTerm: 3,
  },
];

// Range of the profile slider in the calculator
const MIN_PROFILES = 3;
const MAX_PROFILES = 20;

// Same fee per attended meeting in every tier
export const FEE_PER_MEETING = 150;

// Number formats per language: German "1.290 €" and "30 %", English
// "€1,290" and "30%"
const LOCALES = { de: "de-DE", en: "en-GB" };
export const formatters = (lang = "de") => {
  const locale = LOCALES[lang];
  const de = lang === "de";
  const num = (n, digits) =>
    n.toLocaleString(locale, { maximumFractionDigits: digits });
  return {
    locale,
    fmt: (n) =>
      n.toLocaleString(locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
    fmtInt: (n) => n.toLocaleString(locale),
    fmtMoney: (n) => (de ? `${num(n, 0)} €` : `€${num(n, 0)}`),
    fmtPct: (n) => (de ? `${num(n, 1)} %` : `${num(n, 1)}%`),
    // Whole-number percentages straight from the sliders
    pct: (n) => (de ? `${n} %` : `${n}%`),
  };
};

const copy = {
  de: {
    title: "Rechne es mit",
    accent: "deinen Zahlen durch",
    description:
      "Trage deine Kampagnenwerte und Geschäftszahlen ein und sieh, was ein Monat Kampagnen langfristig einbringt.",
    profiles: "LinkedIn-Profile",
    profilesDisplay: (p, r) => `${p} Profile · ${r} Anfragen / Monat`,
    profilesTip: (w) =>
      `Wie viele LinkedIn-Profile insgesamt Anfragen senden: 3 im Paket Solo, 10 in Growth, in Scale so viele wie du brauchst. Jedes Profil sendet etwa ${w} Vernetzungsanfragen pro Woche, deutlich unter dem Limit von LinkedIn.`,
    accept: "Annahmequote",
    acceptDisplay: (p, c) => `${p} · ${c} Vernetzungen / Monat`,
    acceptTip:
      "Wie viel Prozent der Vernetzungsanfragen angenommen werden. Ein starkes Profil und eine präzise Zielgruppe heben diesen Wert.",
    interest: "Interessenten",
    interestDisplay: (p) => `${p} der Vernetzungen`,
    interestTip:
      "Wie viel Prozent der neuen Vernetzungen Interesse an einem Gespräch zeigen. Der Wert hängt vor allem vom Angebot ab: wie klar es ist, ob es konkrete Ergebnisse und Referenzen gibt und ob du eine Garantie oder Risikoumkehr anbietest.",
    booking: "Buchungsrate",
    bookingDisplay: (p, n) => `${p} · ${n} gebuchte Termine`,
    bookingTip: "Wie viel Prozent der Interessenten einen Termin buchen.",
    show: "Show-Rate",
    showDisplay: (p, n) => `${p} · ${n} wahrgenommene Termine`,
    showTip:
      "Wie viel Prozent der gebuchten Termine auch stattfinden. Schnelle Antworten und Terminerinnerungen heben diesen Wert.",
    close: "Abschlussquote",
    closeTip:
      "Wie viel Prozent der wahrgenommenen Termine du zu zahlenden Kunden machst.",
    ltv: "Durchschnittlicher Kundenwert",
    ltvTip:
      "Der gesamte Rohertrag, den ein Kunde über die ganze Zusammenarbeit bringt, mit allen Zahlungen. Rechne auch Empfehlungen ein: Empfiehlt jeder vierte Kunde einen weiteren, schlag 25 % deines durchschnittlichen Auftragswerts oben drauf.",
    connections: "Vernetzungen",
    meetings: "Termine",
    newClients: "Neue Kunden",
    perMonth: "/ Monat",
    summary: (r, m, c) => (
      <>
        Aus {r} Vernetzungsanfragen werden jeden Monat{" "}
        <span className="text-heading">{m} wahrgenommene Termine</span> und{" "}
        <span className="text-heading">{c} neue Kunden</span>.
      </>
    ),
    monthBrings: "Jeder Monat bringt",
    how: "Wie wird das berechnet?",
    channel: "Kanal",
    requests: "Vernetzungsanfragen",
    booked: "Gebuchte Termine",
    attended: "Wahrgenommene Termine",
    revenue: "Langfristiger Umsatz",
    footnote: (w, weeks, m) =>
      `Jedes Profil sendet ${w} Vernetzungsanfragen pro Woche, bei ${weeks} Wochen also ${m} pro Monat.`,
  },
  en: {
    title: "Run the numbers",
    accent: "with your own figures",
    description:
      "Enter your campaign rates and business numbers and see what one month of campaigns brings in over time.",
    profiles: "LinkedIn profiles",
    profilesDisplay: (p, r) => `${p} profiles · ${r} requests / month`,
    profilesTip: (w) =>
      `How many LinkedIn profiles send requests in total: 3 on the Solo plan, 10 on Growth, as many as you need on Scale. Each profile sends about ${w} connection requests per week, well under LinkedIn's limit.`,
    accept: "Acceptance rate",
    acceptDisplay: (p, c) => `${p} · ${c} connections / month`,
    acceptTip:
      "The share of connection requests that get accepted. A strong profile and precise targeting raise this number.",
    interest: "Interested prospects",
    interestDisplay: (p) => `${p} of connections`,
    interestTip:
      "The share of new connections who show interest in a conversation. It depends mostly on the offer: how clear it is, whether there are concrete results and references, and whether you offer a guarantee or risk reversal.",
    booking: "Booking rate",
    bookingDisplay: (p, n) => `${p} · ${n} booked meetings`,
    bookingTip: "The share of interested prospects who book a meeting.",
    show: "Show rate",
    showDisplay: (p, n) => `${p} · ${n} attended meetings`,
    showTip:
      "The share of booked meetings that actually take place. Fast replies and meeting reminders raise this number.",
    close: "Close rate",
    closeTip: "The share of attended meetings you turn into paying customers.",
    ltv: "Average customer value",
    ltvTip:
      "The total gross profit a customer brings over the whole relationship, across all payments. Include referrals too: if one in four customers refers another, add 25% to your average deal value.",
    connections: "Connections",
    meetings: "Meetings",
    newClients: "New customers",
    perMonth: "/ month",
    summary: (r, m, c) => (
      <>
        Every month, {r} connection requests turn into{" "}
        <span className="text-heading">{m} attended meetings</span> and{" "}
        <span className="text-heading">{c} new customers</span>.
      </>
    ),
    monthBrings: "Every month brings in",
    how: "How is this calculated?",
    channel: "Channel",
    requests: "Connection requests",
    booked: "Booked meetings",
    attended: "Attended meetings",
    revenue: "Long-term revenue",
    footnote: (w, weeks, m) =>
      `Each profile sends ${w} connection requests per week, so at ${weeks} weeks that's ${m} per month.`,
  },
};

// Calculator inputs and everything derived from them
export const useLinkedInModel = () => {
  const [profiles, setProfiles] = useState(10);
  const [acceptRate, setAcceptRate] = useState(30);
  const [interestRate, setInterestRate] = useState(5);
  const [bookingRate, setBookingRate] = useState(40);
  const [showRate, setShowRate] = useState(85);
  const [closeRate, setCloseRate] = useState(25);
  const [ltv, setLtv] = useState(30000);

  const requests = profiles * REQUESTS_PER_PROFILE;
  const connections = requests * (acceptRate / 100);
  const interestedLeads = connections * (interestRate / 100);
  const bookedMeetings = interestedLeads * (bookingRate / 100);
  const attendedMeetings = bookedMeetings * (showRate / 100);
  const closed = attendedMeetings * (closeRate / 100);
  const totalPipeline = closed * ltv;

  return {
    profiles,
    setProfiles,
    acceptRate,
    setAcceptRate,
    interestRate,
    setInterestRate,
    bookingRate,
    setBookingRate,
    showRate,
    setShowRate,
    closeRate,
    setCloseRate,
    ltv,
    setLtv,
    requests,
    connections,
    interestedLeads,
    bookedMeetings,
    attendedMeetings,
    closed,
    totalPipeline,
  };
};

// Cold email: the same return-only view, with the volume coming from
// sending domains instead of LinkedIn profiles. Close rate and customer
// value are shared with the LinkedIn tab, since they describe the business
const emailCopy = {
  de: {
    volume: "Versendete E-Mails",
    volumeDisplay: (d, m) => `${d} / Tag · ${m} / Monat`,
    volumeNote: (dom, inb) => `Braucht ${dom} Domains mit ${inb} Postfächern.`,
    volumeTip: (perLead, leads) =>
      `Wie viele Cold Emails die Kampagnen insgesamt versenden. Jeder Kontakt bekommt ${perLead} E-Mails, so erreichst du ${leads} Kontakte pro Monat.`,
    performance: "Kampagnen-Performance",
    performanceDisplay: (tier, n) => `${tier} · 1 Interessent / ${n} Kontakte`,
    tiers: ["Stark", "Durchschnitt", "Unterdurchschnittlich"],
    performanceTip:
      "Wie viele Kontakte es für einen Interessenten braucht. Starke Kampagnen schaffen 1 auf 600 oder besser, durchschnittliche etwa 1 auf 750, schwache 1 auf 950 oder mehr. Die Performance hängt vor allem vom Angebot ab: wie stark der Product-Market-Fit ist, ob es überzeugende Referenzen gibt, ob das Angebot konkrete, messbare Ergebnisse verspricht und ob es eine Garantie oder Risikoumkehr gibt.",
    reached: "Kontakte",
    summary: (e, l, m, c) => (
      <>
        Aus {e} E-Mails an {l} Kontakte werden jeden Monat{" "}
        <span className="text-heading">{m} wahrgenommene Termine</span> und{" "}
        <span className="text-heading">{c} neue Kunden</span>.
      </>
    ),
    emails: "Versendete E-Mails",
    reachedRow: "Erreichte Kontakte",
    perLead: (n) => `÷ ${n} pro Kontakt`,
    onePer: (n) => `1 pro ${n}`,
    footnote: (inb, perDay, days, perDomain) =>
      `Jede Domain hat ${inb} Postfächer mit je ${perDay} E-Mails pro Tag an ${days} Versandtagen, also ${perDomain} E-Mails pro Monat.`,
  },
  en: {
    volume: "Emails sent",
    volumeDisplay: (d, m) => `${d} / day · ${m} / month`,
    volumeNote: (dom, inb) => `Needs ${dom} domains with ${inb} inboxes.`,
    volumeTip: (perLead, leads) =>
      `The total number of cold emails your campaigns send. Each contact gets ${perLead} emails, so this reaches ${leads} contacts per month.`,
    performance: "Campaign performance",
    performanceDisplay: (tier, n) => `${tier} · 1 lead / ${n} contacts`,
    tiers: ["Strong", "Average", "Below average"],
    performanceTip:
      "How many contacts it takes to generate one interested lead. Strong campaigns see 1 in 600 or better, average ones around 1 in 750, weak ones 1 in 950 or more. Performance depends mostly on the offer: how strong the product-market fit is, whether there are convincing case studies, whether the offer makes specific, measurable claims and whether there is a guarantee or risk reversal.",
    reached: "Contacts",
    summary: (e, l, m, c) => (
      <>
        Every month, {e} emails to {l} contacts turn into{" "}
        <span className="text-heading">{m} attended meetings</span> and{" "}
        <span className="text-heading">{c} new customers</span>.
      </>
    ),
    emails: "Emails sent",
    reachedRow: "Contacts reached",
    perLead: (n) => `÷ ${n} per contact`,
    onePer: (n) => `1 per ${n}`,
    footnote: (inb, perDay, days, perDomain) =>
      `Each domain has ${inb} inboxes sending ${perDay} emails a day over ${days} sending days, so ${perDomain} emails per month.`,
  },
};

// Contacts per interested lead, upper bound of each tier (lower is better)
const PERFORMANCE_TIERS = [600, 900, Infinity];

const useColdEmailModel = ({ closeRate, ltv }) => {
  const [messagesSent, setMessagesSent] = useState(10000 * SENDING_DAYS);
  const [contactsPerLead, setContactsPerLead] = useState(750);
  const [bookingRate, setBookingRate] = useState(40);
  const [showRate, setShowRate] = useState(85);

  const leadsReached = messagesSent / EMAILS_PER_LEAD;
  const interestedLeads = leadsReached / Math.max(contactsPerLead, 1);
  const bookedMeetings = interestedLeads * (bookingRate / 100);
  const attendedMeetings = bookedMeetings * (showRate / 100);
  const closed = attendedMeetings * (closeRate / 100);

  return {
    messagesSent,
    setMessagesSent,
    contactsPerLead,
    setContactsPerLead,
    bookingRate,
    setBookingRate,
    showRate,
    setShowRate,
    leadsReached,
    interestedLeads,
    bookedMeetings,
    attendedMeetings,
    closed,
    totalPipeline: closed * ltv,
    ...getInfra(leadsReached),
  };
};

// Cold email is the main offer, so its tab comes first and opens by default
const CHANNELS = [
  { key: "email", label: "Cold Email" },
  { key: "linkedin", label: "LinkedIn" },
];

const LinkedInROI = ({ model, lang = "de" }) => {
  const r = copy[lang];
  const e = emailCopy[lang];
  const { locale, fmt, fmtInt, fmtMoney, fmtPct, pct } = formatters(lang);
  const sectionRef = useRef(null);
  const [channel, setChannel] = useState("email");
  const {
    profiles,
    setProfiles,
    acceptRate,
    setAcceptRate,
    interestRate,
    setInterestRate,
    closeRate,
    setCloseRate,
    ltv,
    setLtv,
    requests,
    connections,
  } = model;
  const email = useColdEmailModel({ closeRate, ltv });
  const isEmail = channel === "email";
  // Funnel numbers of the selected channel
  const active = isEmail ? email : model;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".roi-element", {
        y: 30,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const tier =
    e.tiers[
      PERFORMANCE_TIERS.findIndex((max) => email.contactsPerLead <= max)
    ];

  const channelInputs = isEmail ? (
    <>
      <SliderField
        label={e.volume}
        value={email.messagesSent}
        display={e.volumeDisplay(
          fmtInt(Math.round(email.messagesSent / SENDING_DAYS)),
          fmtInt(email.messagesSent),
        )}
        min={1000 * SENDING_DAYS}
        max={20000 * SENDING_DAYS}
        step={100 * SENDING_DAYS}
        onChange={email.setMessagesSent}
        note={e.volumeNote(email.domains, fmtInt(email.inboxes))}
        tooltip={e.volumeTip(EMAILS_PER_LEAD, fmtInt(email.leadsReached))}
      />
      <SliderField
        label={e.performance}
        value={email.contactsPerLead}
        display={e.performanceDisplay(tier, fmtInt(email.contactsPerLead))}
        min={100}
        max={1500}
        step={50}
        onChange={email.setContactsPerLead}
        tooltip={e.performanceTip}
      />
    </>
  ) : (
    <>
      <SliderField
        label={r.profiles}
        value={profiles}
        display={r.profilesDisplay(profiles, fmtInt(requests))}
        min={MIN_PROFILES}
        max={MAX_PROFILES}
        step={1}
        onChange={setProfiles}
        tooltip={r.profilesTip(REQUESTS_PER_PROFILE_PER_WEEK)}
      />
      <SliderField
        label={r.accept}
        value={acceptRate}
        display={r.acceptDisplay(
          pct(acceptRate),
          fmtInt(Math.round(connections)),
        )}
        min={5}
        max={60}
        step={1}
        onChange={setAcceptRate}
        tooltip={r.acceptTip}
      />
      <SliderField
        label={r.interest}
        value={interestRate}
        display={r.interestDisplay(fmtPct(interestRate))}
        min={1}
        max={20}
        step={0.5}
        onChange={setInterestRate}
        tooltip={r.interestTip}
      />
    </>
  );

  const stats = [
    isEmail
      ? { label: e.reached, value: fmtInt(email.leadsReached) }
      : { label: r.connections, value: fmtInt(Math.round(connections)) },
    { label: r.interest, value: fmt(active.interestedLeads) },
    { label: r.meetings, value: fmt(active.attendedMeetings) },
    { label: r.newClients, value: fmt(active.closed) },
  ];

  const funnelRows = isEmail ? (
    <>
      <BreakdownRow label={e.emails} value={fmtInt(email.messagesSent)} />
      <BreakdownRow
        label={e.reachedRow}
        detail={e.perLead(EMAILS_PER_LEAD)}
        value={fmtInt(email.leadsReached)}
      />
      <BreakdownRow
        label={r.interest}
        detail={e.onePer(fmtInt(email.contactsPerLead))}
        value={fmt(email.interestedLeads)}
      />
    </>
  ) : (
    <>
      <BreakdownRow
        label={r.requests}
        detail={`${profiles} × ${REQUESTS_PER_PROFILE}`}
        value={fmtInt(requests)}
      />
      <BreakdownRow
        label={r.connections}
        detail={`× ${pct(acceptRate)}`}
        value={fmtInt(Math.round(connections))}
      />
      <BreakdownRow
        label={r.interest}
        detail={`× ${fmtPct(interestRate)}`}
        value={fmt(model.interestedLeads)}
      />
    </>
  );

  return (
    <Section id="roi" ref={sectionRef} className="text-body">
      <SectionHeader
        className="roi-element"
        eyebrow="ROI"
        title={r.title}
        accent={r.accent}
        description={r.description}
      />

      <div className="frame-body">
        <div className="roi-element border border-borderLight w-full">
          {/* Channel switch: LinkedIn or cold email */}
          <div
            role="tablist"
            aria-label={r.channel}
            className="grid grid-cols-2 border-b border-borderLight divide-x divide-borderLight"
          >
            {CHANNELS.map(({ key, label }) => {
              const selected = channel === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setChannel(key)}
                  className={`py-4 type-small font-medium transition-colors duration-200 ${
                    selected
                      ? "bg-surface2 text-heading shadow-[inset_0_-2px_0_rgb(var(--brand))]"
                      : "text-muted hover:text-heading"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="flex flex-col gap-7 p-6 md:p-8 lg:border-r border-borderLight">
              {channelInputs}
              <SliderField
                label={r.booking}
                value={active.bookingRate}
                display={r.bookingDisplay(
                  pct(active.bookingRate),
                  fmt(active.bookedMeetings),
                )}
                min={0}
                max={100}
                step={1}
                onChange={active.setBookingRate}
                tooltip={r.bookingTip}
              />
              <SliderField
                label={r.show}
                value={active.showRate}
                display={r.showDisplay(
                  pct(active.showRate),
                  fmt(active.attendedMeetings),
                )}
                min={0}
                max={100}
                step={1}
                onChange={active.setShowRate}
                tooltip={r.showTip}
              />
              <SliderField
                label={r.close}
                value={closeRate}
                display={pct(closeRate)}
                min={0}
                max={100}
                step={1}
                onChange={setCloseRate}
                tooltip={r.closeTip}
              />
              <NumberField
                label={r.ltv}
                value={ltv}
                min={0}
                max={500000}
                step={500}
                onChange={setLtv}
                suffix="€"
                locale={locale}
                tooltip={r.ltvTip}
              />
            </div>

            <div className="border-t lg:border-t-0 border-borderLight flex flex-col">
              <div className="grid grid-cols-2 border-b border-borderLight">
                {stats.map(({ label, value }, i) => (
                  <div
                    key={label}
                    className={`flex flex-col gap-1 p-6 md:p-8 border-borderLight ${
                      i % 2 === 0 ? "border-r" : ""
                    } ${i < 2 ? "border-b" : ""}`}
                  >
                    <span className="ui-label text-muted">{label}</span>
                    <span className="type-stat text-heading tabular-nums mt-2">
                      {value}
                      <span className="type-small text-muted ml-1.5">
                        {r.perMonth}
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col flex-1 justify-center gap-5 p-6 md:p-8">
                <p className="type-lead text-body">
                  {isEmail
                    ? e.summary(
                        fmtInt(email.messagesSent),
                        fmtInt(email.leadsReached),
                        fmt(email.attendedMeetings),
                        fmt(email.closed),
                      )
                    : r.summary(
                        fmtInt(requests),
                        fmt(model.attendedMeetings),
                        fmt(model.closed),
                      )}
                </p>
                <div className="flex flex-col items-start gap-5">
                  <p className="font-serif text-2xl md:text-[28px] leading-tight tracking-[-0.02em] text-heading">
                    {r.monthBrings}{" "}
                    <span className="text-brand">
                      {fmtMoney(active.totalPipeline)}
                    </span>
                  </p>
                  <div className="relative group flex-shrink-0">
                    <span className="ui-label text-muted cursor-default underline underline-offset-4 decoration-dotted hover:text-brand transition-colors duration-300">
                      {r.how}
                    </span>
                    <div className="absolute bottom-full left-0 mb-2 w-[22rem] max-w-[calc(100vw-4.5rem)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                      <div className="bg-surface3 border border-borderLight shadow-xl px-4 py-4 text-xs leading-relaxed flex flex-col gap-4">
                        <BreakdownSection title="Pipeline">
                          {funnelRows}
                          <BreakdownRow
                            label={r.booked}
                            detail={`× ${pct(active.bookingRate)}`}
                            value={fmt(active.bookedMeetings)}
                          />
                          <BreakdownRow
                            label={r.attended}
                            detail={`× ${pct(active.showRate)}`}
                            value={fmt(active.attendedMeetings)}
                          />
                          <BreakdownRow
                            label={r.newClients}
                            detail={`× ${pct(closeRate)}`}
                            value={fmt(active.closed)}
                          />
                          <BreakdownRow
                            label={r.revenue}
                            detail={`× ${fmtMoney(ltv)}`}
                            value={fmtMoney(active.totalPipeline)}
                            strong
                          />
                        </BreakdownSection>

                        <p className="text-[11px] text-body leading-relaxed border-t border-borderMid pt-3">
                          {isEmail
                            ? e.footnote(
                                INBOXES_PER_DOMAIN,
                                EMAILS_PER_INBOX_PER_DAY,
                                SENDING_DAYS,
                                fmtInt(EMAILS_PER_DOMAIN),
                              )
                            : r.footnote(
                                REQUESTS_PER_PROFILE_PER_WEEK,
                                fmt(WEEKS_PER_MONTH),
                                REQUESTS_PER_PROFILE,
                              )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default LinkedInROI;
