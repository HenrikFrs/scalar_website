import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

// Terms in German and English. Each section is a list of blocks: a
// string is a paragraph, an array is a bullet list
const sectionsDe = [
  {
    title: "1. Geltung",
    body: [
      "Diese AGB gelten für alle Verträge, mit denen Scalar für Unternehmen („Kunde“) neue Interessenten gewinnt. Sie gelten nur gegenüber Unternehmern, nicht gegenüber Verbrauchern. Umfang, Preise und Laufzeit regelt der jeweilige Vertrag. Er geht diesen AGB bei Widersprüchen vor. Abweichende Bedingungen des Kunden gelten nicht.",
    ],
  },
  {
    title: "2. Leistungen",
    body: [
      "Die Leistungen ergeben sich aus dem Vertrag. Für E-Mail nutzt Scalar eigene Versanddomains und Postfächer, nicht die Hauptdomain des Kunden. Für LinkedIn nutzt Scalar die Profile aus dem Team des Kunden und, soweit vereinbart, zusätzliche Profile von Scalar.",
      "Scalar schuldet keine bestimmte Anzahl an Antworten, Terminen oder Abschlüssen.",
    ],
  },
  {
    title: "3. Qualifizierte Termine",
    body: [
      "Ein „qualifizierter Termin“ ist ein von Scalar gebuchtes Gespräch, das tatsächlich stattfindet, mit einer Person aus einem Unternehmen der vereinbarten Zielgruppe und mit dem Angebot des Kunden als Thema. Die Parteien legen die Zielgruppe vor dem Start des Versands schriftlich fest (E-Mail genügt). Änderungen gelten für danach gebuchte Termine.",
      "Entspricht ein Interessent nicht dieser Definition, kann der Kunde den Termin vorher absagen. Abgesagte Termine und Termine, zu denen der Interessent nicht erscheint, werden nicht berechnet. Wird ein solcher Termin neu vereinbart und findet statt, wird er berechnet.",
    ],
  },
  {
    title: "4. Abrechnung",
    body: [
      "Jede Rechnung über qualifizierte Termine nennt Name, Position und Firma der Interessenten. Einwände kann der Kunde innerhalb von 3 Werktagen nach Erhalt der Rechnung per E-Mail erheben. Ein Einwand ist berechtigt, wenn der Termin nicht der Definition in Ziffer 3 entspricht. Berechtigte Einwände schreibt Scalar gut. Danach gilt die Rechnung als bestätigt.",
      "Bei Zahlungsverzug kann Scalar die Leistungen bis zum Zahlungseingang pausieren.",
    ],
  },
  {
    title: "5. Mitwirkung des Kunden",
    body: [
      "Der Kunde:",
      [
        "nimmt am Onboarding teil, beantwortet die Onboarding-Fragen und gibt Zielgruppe und Nachrichten zeitnah frei;",
        "stellt einen Buchungslink oder Kalenderzugang bereit und nimmt gebuchte Termine wahr oder verschiebt sie direkt mit dem Interessenten;",
        "bei E-Mail: erlaubt Scalar, Versanddomains mit dem Namen des Kunden zu registrieren und in seinem Namen zu versenden;",
        "bei LinkedIn: gewährt Zugang zu den vereinbarten Profilen aus seinem Team und holt dafür die Zustimmung der Profilinhaber ein.",
      ],
      "Verzögerungen auf Seiten des Kunden verschieben den Start des Versands, nicht die Gebühren.",
    ],
  },
  {
    title: "6. Plattformen und Zustellbarkeit",
    body: [
      "Scalar hält sich an die Versandlimits von E-Mail-Anbietern und LinkedIn und steigert das Volumen schrittweise. Anbieter und LinkedIn können Postfächer, Domains oder Konten nach eigenem Ermessen einschränken. Scalar haftet nicht für solche Einschränkungen, ersetzt in diesem Fall aber betroffene Postfächer oder Domains bzw. pausiert das betroffene Profil und reduziert dessen Volumen.",
    ],
  },
  {
    title: "7. Rechtliche Zulässigkeit",
    body: [
      "Der Kunde entscheidet, ob und welche Zielgruppe in seinem Namen angeschrieben wird. Dem Kunden ist bekannt, dass Werbung ohne vorherige Einwilligung des Empfängers, auch gegenüber Unternehmen, nach § 7 UWG und vergleichbaren Gesetzen anderer Länder unzulässig sein und zu Abmahnungen, Unterlassungsansprüchen und Schadensersatzforderungen führen kann. Eine rechtliche Prüfung der Kampagnen schuldet Scalar nicht.",
      "Der Kunde stellt Scalar von Ansprüchen Dritter frei, die aus der vereinbarten Ansprache entstehen, einschließlich angemessener Kosten der Rechtsverteidigung.",
      "Scalar nennt in jeder Nachricht den Absender, beachtet Widersprüche von Empfängern unverzüglich und schließt sie dauerhaft von weiterer Ansprache aus.",
    ],
  },
  {
    title: "8. Vertragsende",
    body: [
      "Termine, die vor Vertragsende gebucht wurden und innerhalb von 14 Tagen danach stattfinden, werden berechnet. Das Recht zur außerordentlichen Kündigung bleibt unberührt.",
    ],
  },
  {
    title: "9. Eigentum",
    body: [
      "Bei Vertragsende gehören dem Kunden alle Kontaktlisten, Nachrichten und optimierten Profiltexte, die für ihn erstellt wurden. Versanddomains mit dem Namen des Kunden überträgt Scalar auf Wunsch an den Kunden, andernfalls werden sie stillgelegt und nicht für Dritte genutzt. Von Scalar bereitgestellte Postfächer, Software und zusätzliche LinkedIn-Profile bleiben bei Scalar.",
    ],
  },
  {
    title: "10. Haftung",
    body: [
      "Der Kunde ist für die Richtigkeit der Inhalte verantwortlich, die er freigibt. Die Haftung von Scalar ist auf die Gebühren begrenzt, die der Kunde in den zwei Monaten vor dem Schadensfall gezahlt hat. Das gilt nicht bei Vorsatz, grober Fahrlässigkeit und bei Verletzung von Leben, Körper oder Gesundheit. Für entgangenen Gewinn und mittelbare Schäden haftet Scalar nicht, soweit gesetzlich zulässig.",
    ],
  },
  {
    title: "11. Datenschutz und Vertraulichkeit",
    body: [
      "Beide Parteien halten die anwendbaren Datenschutzvorschriften ein. Soweit erforderlich, schließen sie eine Vereinbarung zur Auftragsverarbeitung. Beide Parteien behandeln nicht öffentliche Geschäftsinformationen der anderen Partei vertraulich und nutzen sie nur zur Erfüllung des Vertrags.",
    ],
  },
  {
    title: "12. Schlussbestimmungen",
    body: [
      "Vertrag und AGB sind die vollständige Vereinbarung der Parteien. Änderungen bedürfen der Textform, E-Mail genügt. Ist eine Bestimmung unwirksam, bleibt der Rest wirksam. Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Gerichtsstand ist der Sitz von Scalar.",
    ],
  },
];

const sectionsEn = [
  {
    title: "1. Scope",
    body: [
      "These terms apply to all agreements under which Scalar generates new prospects for businesses (“Client”). They apply to businesses only, not to consumers. Scope, fees and term are set out in the respective agreement, which prevails over these terms in case of conflict. The Client’s own terms and conditions do not apply.",
    ],
  },
  {
    title: "2. Services",
    body: [
      "The services are set out in the agreement. For email, Scalar uses its own sending domains and mailboxes, not the Client’s main domain. For LinkedIn, Scalar uses profiles of the Client’s team and, where agreed, additional profiles provided by Scalar.",
      "Scalar does not guarantee any specific number of replies, meetings or deals.",
    ],
  },
  {
    title: "3. Qualified Meetings",
    body: [
      "A “qualified meeting” is a call booked by Scalar that actually takes place, with a person at a company within the agreed target group, and with the Client’s offer as the topic. The parties set out the target group in writing (email suffices) before sending starts. Changes apply to meetings booked afterwards.",
      "If a prospect does not match this definition, the Client may cancel the meeting in advance. Cancelled meetings and meetings the prospect does not attend are not charged. If such a meeting is rescheduled and takes place, it is charged.",
    ],
  },
  {
    title: "4. Invoicing",
    body: [
      "Each invoice for qualified meetings lists the name, position and company of the prospects. The Client may raise objections by email within 3 business days of receiving the invoice. An objection is justified if the meeting does not meet the definition in section 3. Scalar credits justified objections. After that, the invoice is deemed accepted.",
      "If payment is late, Scalar may pause its services until payment is received.",
    ],
  },
  {
    title: "5. Client Responsibilities",
    body: [
      "The Client:",
      [
        "takes part in onboarding, answers the onboarding questions and approves the target audience and messages promptly;",
        "provides a booking link or calendar access and attends booked meetings or reschedules them directly with the prospect;",
        "for email: allows Scalar to register sending domains containing the Client’s name and to send on the Client’s behalf;",
        "for LinkedIn: grants access to the agreed profiles of its team and obtains the consent of the profile owners.",
      ],
      "Delays on the Client’s side postpone the start of outreach, not the fees.",
    ],
  },
  {
    title: "6. Platforms and Deliverability",
    body: [
      "Scalar stays within the sending limits of email providers and LinkedIn and increases volume gradually. Providers and LinkedIn may restrict mailboxes, domains or accounts at their own discretion. Scalar is not liable for such restrictions but will replace affected mailboxes or domains, or pause the affected profile and reduce its volume.",
    ],
  },
  {
    title: "7. Legal Compliance",
    body: [
      "The Client decides whether and to which target group outreach is sent in its name. The Client is aware that advertising without the recipient’s prior consent, including to businesses, may be unlawful under Section 7 of the German Unfair Competition Act (UWG) and comparable laws of other countries, and may result in cease-and-desist letters, injunctions and damages claims. Scalar does not owe a legal review of the campaigns.",
      "The Client indemnifies Scalar against third-party claims arising from the agreed outreach, including reasonable legal defense costs.",
      "Scalar identifies the sender in every message, honors objections from recipients without undue delay and permanently excludes them from further outreach.",
    ],
  },
  {
    title: "8. End of Agreement",
    body: [
      "Meetings booked before the agreement ends and held within 14 days afterwards are charged. The right to terminate for cause remains unaffected.",
    ],
  },
  {
    title: "9. Ownership",
    body: [
      "When the agreement ends, the Client owns all contact lists, messages and optimized profile texts created for it. Sending domains containing the Client’s name are transferred to the Client on request; otherwise they are shut down and not used for third parties. Mailboxes, software and additional LinkedIn profiles provided by Scalar remain with Scalar.",
    ],
  },
  {
    title: "10. Liability",
    body: [
      "The Client is responsible for the accuracy of the content it approves. Scalar’s liability is limited to the fees the Client paid in the two months before the damage occurred. This does not apply to intent, gross negligence or injury to life, body or health. Scalar is not liable for lost profits or indirect damages, to the extent permitted by law.",
    ],
  },
  {
    title: "11. Data Protection and Confidentiality",
    body: [
      "Both parties comply with applicable data protection laws. Where required, they enter into a data processing agreement. Both parties keep the other party’s non-public business information confidential and use it only to perform the agreement.",
    ],
  },
  {
    title: "12. Final Provisions",
    body: [
      "The agreement and these terms constitute the entire agreement between the parties. Changes must be made in text form; email is sufficient. If any provision is invalid, the rest remains valid. These terms are governed by the laws of the Federal Republic of Germany, excluding the UN Convention on Contracts for the International Sale of Goods. Place of jurisdiction is Scalar’s registered place of business.",
    ],
  },
];

const content = {
  de: {
    back: "Zurück zur Startseite",
    home: "/de",
    title: "Allgemeine Geschäftsbedingungen",
    meta: "Henrik Freisleben („Scalar“) · Stand: 07.12.2026",
    switchLabel: "English version",
    switchHref: "/terms",
    sections: sectionsDe,
  },
  en: {
    back: "Back to Home",
    home: "/",
    title: "General Terms and Conditions",
    meta: "Henrik Freisleben (“Scalar”) · Version: December 7, 2026",
    switchLabel: "Deutsche Fassung",
    switchHref: "/agb",
    sections: sectionsEn,
  },
};

// German version at /agb, English at /terms
const AGB = ({ lang = "de" }) => {
  const t = content[lang];
  return (
    <div className="min-h-screen bg-background bg-noise text-foreground pt-32 pb-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      <div lang={lang} className="max-w-3xl mx-auto relative z-10">
        <Link
          to={t.home}
          className="inline-flex items-center ui-label text-muted hover:text-green transition-colors duration-300 mb-12"
        >
          <ArrowLeft size={14} className="mr-2" /> {t.back}
        </Link>

        <h1 className="type-h1 mb-4 text-heading">
          {t.title}
        </h1>

        <div className="type-body text-body max-w-none mt-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="ui-label text-green">{t.meta}</p>
            <Link
              to={t.switchHref}
              lang={lang === "de" ? "en" : "de"}
              className="ui-label text-muted hover:text-green transition-colors duration-300"
            >
              {t.switchLabel}
            </Link>
          </div>

          {t.sections.map((section) => (
            <section key={section.title} className="space-y-4">
              <h3 className="text-2xl font-normal font-serif text-heading mt-12 mb-4">
                {section.title}
              </h3>
              {section.body.map((block, i) =>
                Array.isArray(block) ? (
                  <ul key={i} className="list-disc pl-6 space-y-2">
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={i}>{block}</p>
                ),
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AGB;
