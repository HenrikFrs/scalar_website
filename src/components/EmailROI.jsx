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

// Cold email ROI calculator for the main page, in German or English. Same
// layout as the cold email page's calculator, but it shows the return only,
// not the investment

// Number formats per language: German "1.290 €" and "30 %", English
// "€1,290" and "30%"
const LOCALES = { de: "de-DE", en: "en-GB" };
const formatters = (lang = "de") => {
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
    volume: "Versendete E-Mails",
    volumeDisplay: (d, m) => `${d} / Tag · ${m} / Monat`,
    volumeNote: (dom, inb) => `Braucht ${dom} Domains mit ${inb} Postfächern.`,
    volumeTip: (perLead, leads) =>
      `Wie viele Cold Emails die Kampagnen insgesamt versenden. Jeder Kontakt bekommt ${perLead} E-Mails, so erreichst du ${leads} Kontakte pro Monat.`,
    performance: "Kampagnen-Performance",
    performanceDisplay: (n) => `1 Interessent / ${n} Kontakte`,
    performanceTip:
      "Wie viele Kontakte es für einen Interessenten braucht. Im DACH-Raum sind die Postfächer weniger überlaufen: Dort schafft eine durchschnittliche Kampagne etwa 1 auf 200, eine starke 1 auf 150 oder besser. In den USA liegt der Durchschnitt eher bei 1 auf 750. Die Performance hängt vor allem vom Angebot ab: wie stark der Product-Market-Fit ist, ob es überzeugende Referenzen gibt, ob das Angebot konkrete, messbare Ergebnisse verspricht und ob es eine Garantie oder Risikoumkehr gibt.",
    interest: "Interessenten",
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
    reached: "Kontakte",
    meetings: "Termine",
    newClients: "Neue Kunden",
    perMonth: "/ Monat",
    summary: (e, l, m, c) => (
      <>
        Aus {e} E-Mails an {l} Kontakte werden jeden Monat{" "}
        <span className="text-heading">{m} wahrgenommene Termine</span> und{" "}
        <span className="text-heading">{c} neue Kunden</span>.
      </>
    ),
    monthBrings: "Jeder Monat bringt",
    how: "Wie wird das berechnet?",
    emails: "Versendete E-Mails",
    reachedRow: "Erreichte Kontakte",
    perLead: (n) => `÷ ${n} pro Kontakt`,
    onePer: (n) => `1 pro ${n}`,
    booked: "Gebuchte Termine",
    attended: "Wahrgenommene Termine",
    revenue: "Langfristiger Umsatz",
    footnote: (inb, perDay, days, perDomain) =>
      `Jede Domain hat ${inb} Postfächer mit je ${perDay} E-Mails pro Tag an ${days} Versandtagen, also ${perDomain} E-Mails pro Monat.`,
  },
  en: {
    title: "Run the numbers",
    accent: "with your own figures",
    description:
      "Enter your campaign rates and business numbers and see what one month of campaigns brings in over time.",
    volume: "Emails sent",
    volumeDisplay: (d, m) => `${d} / day · ${m} / month`,
    volumeNote: (dom, inb) => `Needs ${dom} domains with ${inb} inboxes.`,
    volumeTip: (perLead, leads) =>
      `The total number of cold emails your campaigns send. Each contact gets ${perLead} emails, so this reaches ${leads} contacts per month.`,
    performance: "Campaign performance",
    performanceDisplay: (n) => `1 lead / ${n} contacts`,
    performanceTip:
      "How many contacts it takes to generate one interested lead. Inboxes in Germany, Austria and Switzerland are far less crowded: an average campaign there sees around 1 in 200, a strong one 1 in 150 or better. In the US, average is closer to 1 in 750. Performance depends mostly on the offer: how strong the product-market fit is, whether there are convincing case studies, whether the offer makes specific, measurable claims and whether there is a guarantee or risk reversal.",
    interest: "Interested prospects",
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
    reached: "Contacts",
    meetings: "Meetings",
    newClients: "New customers",
    perMonth: "/ month",
    summary: (e, l, m, c) => (
      <>
        Every month, {e} emails to {l} contacts turn into{" "}
        <span className="text-heading">{m} attended meetings</span> and{" "}
        <span className="text-heading">{c} new customers</span>.
      </>
    ),
    monthBrings: "Every month brings in",
    how: "How is this calculated?",
    emails: "Emails sent",
    reachedRow: "Contacts reached",
    perLead: (n) => `÷ ${n} per contact`,
    onePer: (n) => `1 per ${n}`,
    booked: "Booked meetings",
    attended: "Attended meetings",
    revenue: "Long-term revenue",
    footnote: (inb, perDay, days, perDomain) =>
      `Each domain has ${inb} inboxes sending ${perDay} emails a day over ${days} sending days, so ${perDomain} emails per month.`,
  },
};

// Contacts per interested lead the performance slider can pick, from 1 in 50
// to 1 in 1,000. The steps widen as the numbers grow, so the DACH range
// (around 1 in 200) gets enough of the track next to the US range (around 1
// in 750): 50–300 in steps of 10, 300–600 in 25, 600–1,000 in 50
const PERFORMANCE_STOPS = [
  ...Array.from({ length: 26 }, (_, i) => 50 + i * 10),
  ...Array.from({ length: 12 }, (_, i) => 325 + i * 25),
  ...Array.from({ length: 8 }, (_, i) => 650 + i * 50),
];
const DEFAULT_CONTACTS_PER_LEAD = 500;

// Calculator inputs and everything derived from them
const useColdEmailModel = () => {
  const [messagesSent, setMessagesSent] = useState(5000 * SENDING_DAYS);
  const [contactsPerLead, setContactsPerLead] = useState(
    DEFAULT_CONTACTS_PER_LEAD,
  );
  const [bookingRate, setBookingRate] = useState(40);
  const [showRate, setShowRate] = useState(85);
  const [closeRate, setCloseRate] = useState(25);
  const [ltv, setLtv] = useState(50000);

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
    closeRate,
    setCloseRate,
    ltv,
    setLtv,
    leadsReached,
    interestedLeads,
    bookedMeetings,
    attendedMeetings,
    closed,
    totalPipeline: closed * ltv,
    ...getInfra(leadsReached),
  };
};

const EmailROI = ({ lang = "de" }) => {
  const t = copy[lang];
  const { locale, fmt, fmtInt, fmtMoney, pct } = formatters(lang);
  const sectionRef = useRef(null);
  const m = useColdEmailModel();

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


  const stats = [
    { label: t.reached, value: fmtInt(m.leadsReached) },
    { label: t.interest, value: fmt(m.interestedLeads) },
    { label: t.meetings, value: fmt(m.attendedMeetings) },
    { label: t.newClients, value: fmt(m.closed) },
  ];

  return (
    <Section id="roi" ref={sectionRef} className="text-body">
      <SectionHeader
        className="roi-element"
        eyebrow="ROI"
        title={t.title}
        accent={t.accent}
        description={t.description}
      />

      <div className="frame-body">
        <div className="roi-element border border-borderLight w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="flex flex-col gap-7 p-6 md:p-8 lg:border-r border-borderLight">
              <SliderField
                label={t.volume}
                value={m.messagesSent}
                display={t.volumeDisplay(
                  fmtInt(Math.round(m.messagesSent / SENDING_DAYS)),
                  fmtInt(m.messagesSent),
                )}
                min={0}
                max={10000 * SENDING_DAYS}
                step={100 * SENDING_DAYS}
                onChange={m.setMessagesSent}
                note={t.volumeNote(m.domains, fmtInt(m.inboxes))}
                tooltip={t.volumeTip(EMAILS_PER_LEAD, fmtInt(m.leadsReached))}
              />
              <SliderField
                label={t.performance}
                value={PERFORMANCE_STOPS.indexOf(m.contactsPerLead)}
                display={t.performanceDisplay(fmtInt(m.contactsPerLead))}
                min={0}
                max={PERFORMANCE_STOPS.length - 1}
                step={1}
                onChange={(i) => m.setContactsPerLead(PERFORMANCE_STOPS[i])}
                tooltip={t.performanceTip}
              />
              <SliderField
                label={t.booking}
                value={m.bookingRate}
                display={t.bookingDisplay(
                  pct(m.bookingRate),
                  fmt(m.bookedMeetings),
                )}
                min={0}
                max={100}
                step={1}
                onChange={m.setBookingRate}
                tooltip={t.bookingTip}
              />
              <SliderField
                label={t.show}
                value={m.showRate}
                display={t.showDisplay(
                  pct(m.showRate),
                  fmt(m.attendedMeetings),
                )}
                min={0}
                max={100}
                step={1}
                onChange={m.setShowRate}
                tooltip={t.showTip}
              />
              <SliderField
                label={t.close}
                value={m.closeRate}
                display={pct(m.closeRate)}
                min={0}
                max={100}
                step={1}
                onChange={m.setCloseRate}
                tooltip={t.closeTip}
              />
              <NumberField
                label={t.ltv}
                value={m.ltv}
                min={0}
                max={500000}
                step={500}
                onChange={m.setLtv}
                suffix="€"
                locale={locale}
                tooltip={t.ltvTip}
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
                        {t.perMonth}
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col flex-1 justify-center gap-5 p-6 md:p-8">
                <p className="type-lead text-body">
                  {t.summary(
                    fmtInt(m.messagesSent),
                    fmtInt(m.leadsReached),
                    fmt(m.attendedMeetings),
                    fmt(m.closed),
                  )}
                </p>
                <div className="flex flex-col items-start gap-5">
                  <p className="font-serif text-2xl md:text-[28px] leading-tight tracking-[-0.02em] text-heading">
                    {t.monthBrings}{" "}
                    <span className="text-brand">
                      {fmtMoney(m.totalPipeline)}
                    </span>
                  </p>
                  <div className="relative group flex-shrink-0">
                    <span className="ui-label text-muted cursor-default underline underline-offset-4 decoration-dotted hover:text-brand transition-colors duration-300">
                      {t.how}
                    </span>
                    <div className="absolute bottom-full left-0 mb-2 w-[22rem] max-w-[calc(100vw-4.5rem)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                      <div className="bg-surface3 border border-borderLight shadow-xl px-4 py-4 text-xs leading-relaxed flex flex-col gap-4">
                        <BreakdownSection title="Pipeline">
                          <BreakdownRow
                            label={t.emails}
                            value={fmtInt(m.messagesSent)}
                          />
                          <BreakdownRow
                            label={t.reachedRow}
                            detail={t.perLead(EMAILS_PER_LEAD)}
                            value={fmtInt(m.leadsReached)}
                          />
                          <BreakdownRow
                            label={t.interest}
                            detail={t.onePer(fmtInt(m.contactsPerLead))}
                            value={fmt(m.interestedLeads)}
                          />
                          <BreakdownRow
                            label={t.booked}
                            detail={`× ${pct(m.bookingRate)}`}
                            value={fmt(m.bookedMeetings)}
                          />
                          <BreakdownRow
                            label={t.attended}
                            detail={`× ${pct(m.showRate)}`}
                            value={fmt(m.attendedMeetings)}
                          />
                          <BreakdownRow
                            label={t.newClients}
                            detail={`× ${pct(m.closeRate)}`}
                            value={fmt(m.closed)}
                          />
                          <BreakdownRow
                            label={t.revenue}
                            detail={`× ${fmtMoney(m.ltv)}`}
                            value={fmtMoney(m.totalPipeline)}
                            strong
                          />
                        </BreakdownSection>

                        <p className="text-[11px] text-body leading-relaxed border-t border-borderMid pt-3">
                          {t.footnote(
                            INBOXES_PER_DOMAIN,
                            EMAILS_PER_INBOX_PER_DAY,
                            SENDING_DAYS,
                            fmtInt(EMAILS_PER_DOMAIN),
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

export default EmailROI;
