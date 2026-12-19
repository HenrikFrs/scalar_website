// Copy for the main page in English (/) and German (/de), plus the site
// navigation and footer that every page except /cold-email shares.
// Both languages have the same shape; components pick one with `lang`.

export const home = {
  de: {
    title: "Scalar | Cold-Email-Outreach für B2B",
    home: "/de",
    nav: [
      { label: "System", id: "system" },
      { label: "Ablauf", id: "ablauf" },
      { label: "FAQ", id: "faq" },
    ],
    cta: "Strategiegespräch buchen",
    // Shown in the navbar and footer to switch to the other language
    switchLang: { label: "EN", title: "English version" },

    hero: {
      tag: "Für B2B-Sales-Teams",
      // Soft hyphens (­), so the long compounds can break on phones
      title: "Erfolgs­basierte Termin-Engine für B2B-Neu­kunden­gewinnung.",
      lead: "Wir finden die Entscheider, starten die Gespräche, fassen nach und buchen warme Leads in deinen Kalender. Du zahlst nur pro qualifiziertem Sales-Call, der auch stattfindet.",
      clients: "Ausgewählte Kunden",
    },

    results: {
      eyebrow: "Kampagnenergebnisse",
      title: "Echte Kampagnen,",
      accent: "echte Zahlen",
      items: [
        {
          stat: "227 positive Antworten und 84 Sales-Calls",
          image: "campaign_results1.png",
          width: 1466,
          height: 182,
          alt: "Kampagnen-Dashboard: 46.918 E-Mails an 24.194 Leads, 2.543 Antworten bei 10,51 % Antwortrate und 227 positive Antworten.",
        },
        {
          stat: "86 positive Antworten und 31 Sales-Calls",
          image: "campaign_results2.png",
          width: 1467,
          height: 184,
          alt: "Kampagnen-Dashboard: 33.694 E-Mails an 21.636 Leads, 570 Antworten bei 2,63 % Antwortrate und 86 positive Antworten.",
        },
      ],
    },

    onboarding: {
      eyebrow: "Ablauf",
      title: "In zwei Wochen",
      accent: "live",
      description:
        "Vom Onboarding-Formular bis zur ersten Kampagne vergehen 14 Tage: so lange brauchen neue Postfächer zum Aufwärmen. Nach 30 Tagen steht fest, welche Variante am besten funktioniert.",
      steps: [
        {
          day: "Tag 1",
          title: "Onboarding-Formular ausfüllen",
          description:
            "Zehn Minuten. Du sagst uns, an wen du verkaufst, was du verkaufst und welche Bestandskunden wir ausschließen sollen. Am selben Tag richten wir deine Versand-Infrastruktur ein und das 14-tägige Warmup beginnt.",
        },
        {
          day: "Tag 14",
          title: "Freigeben und live gehen",
          description:
            "Im Onboarding-Call gehen wir alles gemeinsam durch: die aufgewärmte Infrastruktur, die geprüfte Zielliste und die ersten Varianten. Nach deiner Freigabe gehen die Kampagnen live und wir beginnen, die Varianten zu validieren.",
        },
        {
          day: "Tag 30",
          title: "Den Sieger ausbauen",
          description:
            "Die beste Variante steht fest und bekommt ab jetzt den Großteil des Volumens. Mit dem Rest testen wir neue Varianten, die sie schlagen sollen.",
        },
      ],
    },

    system: {
      eyebrow: "Das System",
      title: "Ein klarer Prozess, von der Zielgruppe",
      accent: "bis zum Termin",
      description:
        "Vier Schritte, jeder darauf ausgelegt, dass die richtigen Menschen dein Angebot sehen und darauf antworten.",
      detailLabels: {
        why: "Warum das wichtig ist",
        how: "So lösen wir es",
        close: "Schließen",
      },
      moreLabel: "Mehr erfahren",
      steps: [
        {
          category: "Zielgruppe",
          label: "Die richtigen Entscheider zum richtigen Zeitpunkt",
          illustration: "targeting",
          checklist: [
            "Listen aus aktuellen Signalen: offene Stellen, Neubesetzungen, Finanzierungsrunden, Expansion",
            "Jeder Kontakt gegen dein Idealkundenprofil geprüft",
            "Bestandskunden und Ausschlüsse von der Liste genommen",
          ],
        },
        {
          category: "Message-Market-Fit",
          label: "Mehrwert ab der ersten Nachricht",
          illustration: "messaging",
          checklist: [
            "Dein Angebot so positioniert, dass es sofort Mehrwert bietet",
            "Mehrere Varianten laufen parallel, die beste bekommt das Volumen",
            "Zielgruppe und Ansprache werden jede Woche nachgeschärft",
          ],
        },
        {
          category: "Infrastruktur",
          label: "Eine zuverlässige Versand-Infrastruktur",
          illustration: "infrastructure",
          checklist: [
            "Versandvolumen auf mehrere Domains und Postfächer verteilt",
            "Zwei Wochen vor dem Start aufgewärmt",
            "Tägliche Überwachung der Performance, schwache Postfächer werden ersetzt",
          ],
        },
        {
          category: "Speed-to-Lead",
          label: "Antwort in Minuten, nicht in Tagen",
          illustration: "reply",
          checklist: [
            "Wir antworten innerhalb von 15 Minuten",
            "Jede Nachricht von einem echten Menschen geschrieben",
            "Nachfassen bis zu einem klaren Nein oder einem Termin im Kalender",
          ],
        },
      ],
      // Props for the diagrams in SystemVisuals
      visuals: {
        infrastructure: {
          sending: "Versendet",
          paused: "Pausiert",
          replaced: "Ersetzt",
          label:
            "Eigene Versand-Domains mit je zwei Postfächern, die die E-Mails versenden",
        },
        targeting: {
          sources: ["Folgen Wettbewerb", "Reagieren auf Posts", "Stellen dafür aus", "Lookalikes"],
          list: "Deine Liste",
          label:
            "Menschen, gefunden über Signale und Lookalikes deiner besten Kunden, gesammelt in einer Liste",
        },
        messaging: {
          subject: "Betreff",
          subjectText: "Eure 3 offenen SDR-Stellen",
          greeting: "Hallo Dana,",
          personalText: "Northwind hat gerade drei offene SDR-Stellen.",
          personal: "Personalisiert",
          variant: "Variante",
          label:
            "Eine E-Mail mit personalisiertem Einstieg, getestet in zwei Varianten; Variante B antwortet besser und ist ausgewählt",
        },
        reply: {
          themText: ["Klingt interessant. Wie würde das", "bei uns aussehen?"],
          us: "Du",
          usText: ["Gerne zeige ich es dir.", "Passt Donnerstag um 14 Uhr?"],
          gapLabel: "Beantwortet in 12 Min.",
          label: "Ein Interessent antwortet und bekommt zwölf Minuten später eine Rückmeldung",
        },
      },
      // Pop-up copy, keyed by illustration
      details: {
        infrastructure: {
          why: [
            "Zielgruppe und Nachricht sind egal, wenn niemand die E-Mail sieht. Landet sie nicht im Posteingang, bringen die beste Liste und der beste Text keine einzige Antwort.",
            "E-Mail-Anbieter wie Google und Microsoft entscheiden anhand der Reputation des Absenders, wo eine E-Mail landet. Sie schauen, wie alt die Domain ist, ob sie schon E-Mails versendet hat, wie viele E-Mails von derselben Domain und demselben Postfach kommen und wie oft Empfänger sie als Spam melden.",
            "Wer von einer brandneuen Domain ohne Vorgeschichte sendet, zu viel über eine Domain oder ein Postfach verschickt oder zu oft gemeldet wird, landet im Spam-Ordner. Und selbst mit gutem Text und starkem Angebot melden manche Menschen jede E-Mail von Fremden. Überschreitet eine Domain diese Grenze, ist sie verbrannt: Alles, was sie danach sendet, wird herausgefiltert.",
          ],
          what: [
            "Neue Domains unter deiner Marke, damit Cold Email nie die Reputation deiner Hauptdomain berührt",
            "Viele Domains statt einer, damit die anderen weiter senden, wenn die Reputation einer Domain leidet",
            "3 Postfächer pro Domain, damit sich das Volumen verteilt und weder Domain noch Postfach zu viel sendet",
            "Postfächer bei Google Workspace und Microsoft 365, damit jede E-Mail von einem etablierten Anbieter kommt",
            "Authentifizierungs-Einträge korrekt eingerichtet, damit Anbieter prüfen können, dass jede E-Mail wirklich von dir kommt",
            "14 Tage Warmup für jedes Postfach, damit jedes schon eine Versandhistorie hat, bevor die erste Cold Email rausgeht",
            "Höchstens 10 E-Mails pro Postfach und Tag, damit jeder Absender wie ein Mensch wirkt und nicht wie ein Massenversender",
            "Tägliche Kontrolle von Warmup-Reputation, Bounce-Rate und Antwortrate, damit wir nie von verbrannten Domains weitersenden",
          ],
        },
        targeting: {
          why: [
            "Die beste Nachricht bringt nichts, wenn sie bei Menschen ankommt, die dein Angebot nicht brauchen. Und jede E-Mail an die falsche Person riskiert eine Spam-Meldung, die der Reputation deiner Domains schadet.",
            "Die meisten Kampagnen verlassen sich allein auf die Filter von LinkedIn. Positionen, Branchen und Unternehmensgrößen sind dort aber selbst angegeben und oft ungenau. Am Ende steht eine große Liste voller Kontakte, die nicht passen.",
            "Und selbst ein passender Kontakt ist nicht immer gerade offen für ein Gespräch. Eine statische Liste weiß nicht, was sich in einem Unternehmen gerade verändert. Wer im richtigen Moment schreibt, etwa wenn ein Team wächst oder neues Budget da ist, bekommt deutlich eher eine Antwort.",
          ],
          what: [
            "Listen aus Signalen, die heute zutreffen: eine offene Stelle, eine Neubesetzung, eine Finanzierungsrunde, eine Expansion. Veraltete, statische Listen kommen zuletzt",
            "Die Entscheider in deinem Markt identifiziert, über Branche, Position und Unternehmensgröße",
            "Jeder Kontakt gegen dein Idealkundenprofil geprüft, bevor er angeschrieben wird",
            "Bestandskunden, Wettbewerber und alle, die du ausschließen willst, von der Liste genommen",
            "Die Liste nach Zielgruppen aufgeteilt, damit jede Gruppe eine Ansprache bekommt, die zu ihr passt",
          ],
          summary:
            "So erreichst du deinen ganzen Markt, und niemand bekommt eine Nachricht, die nicht zu ihm passt.",
        },
        messaging: {
          why: [
            "Cold Email ist ein Kanal, nicht mehr. Er bringt dein Angebot vor die richtigen Entscheider. Ob sie zugreifen, entscheidet das Angebot selbst.",
            "Und es ist ein kalter Kanal: Die Menschen, die wir anschreiben, haben noch nie von dir gehört. Sie kennen dich nicht, vertrauen dir noch nicht und suchen gerade nicht nach dir. Dein Angebot muss deshalb schon in der ersten Nachricht so klingen, dass man kaum Nein sagen kann.",
          ],
          what: [
            "Wir positionieren dein Angebot für kalte Interessenten: klar, konkret und mit sofortigem Mehrwert",
            "Entweder stellen wir dein Hauptangebot direkt vor, oder wir entwickeln mit dir ein Mikro-Angebot als Einstieg. Es ist leicht anzunehmen, bringt mehr Interessenten in den Funnel und führt sie später zu deinem Hauptangebot",
            "Mehrere Varianten laufen von Anfang an parallel. Die beste bekommt das Volumen, die schwächsten werden ersetzt",
            "Jede Woche schärfen wir Zielgruppe und Ansprache anhand der Ergebnisse nach",
          ],
          summary:
            "Der Hebel: Sobald der Message-Market-Fit steht, machst du aus völlig kalten Kontakten günstig und wiederholbar Kunden. Du kannst deinen gesamten Markt bespielen, ohne viel Geld in bezahlte Werbung zu stecken oder jahrelang eine Marke auf Social Media aufzubauen.",
        },
        reply: {
          why: [
            "Interesse hat ein kurzes Verfallsdatum. Wer auf eine Nachricht antwortet, denkt genau in diesem Moment über dein Angebot nach. Eine Stunde später sitzt er im nächsten Meeting, am nächsten Tag hat er es vergessen.",
            "Die Forschung dazu ist eindeutig. In der Lead Response Management Study (Oldroyd, MIT) war die Chance, einen Interessenten zu erreichen, bei einer Reaktion innerhalb von 5 Minuten 100-mal höher als nach 30 Minuten. Die Chance, ihn als Lead zu qualifizieren, war 21-mal höher.",
            "Trotzdem lassen sich die meisten Unternehmen Zeit. Eine Untersuchung der Harvard Business Review unter mehr als 2.000 Unternehmen ergab eine durchschnittliche Reaktionszeit von 42 Stunden. Wer innerhalb einer Stunde reagierte, qualifizierte fast siebenmal so häufig einen Lead wie Unternehmen, die länger brauchten.",
          ],
          what: [
            "Jede Antwort bekommt innerhalb von 15 Minuten eine Rückmeldung, solange das Interesse noch frisch ist",
            "Jede Antwort liest und beantwortet ein echter Mensch, in deinem Ton, nie ein Autoresponder",
            "Jeder Interessent wird nachgefasst, bis es ein klares Ja oder Nein gibt",
            "Termine landen direkt in deinem Kalender, mit Erinnerungen vorab, damit die Leute auch erscheinen",
          ],
          summary:
            "Komplett Done-for-You: Du kümmerst dich um kein Postfach und keine einzige Nachricht. Du lernst den Interessenten erst kennen, wenn der Termin in deinem Kalender steht.",
        },
      },
    },

    // Everything that's included, shown under the system section
    services: {
      eyebrow: "Leistungen",
      title: "Was wir alles",
      accent: "für dich übernehmen",
      description:
        "Du bringst das Angebot mit und hältst die Termine. Alles, was dafür nötig ist, erledigen wir.",
      items: [
        {
          title: "Versand-Infrastruktur",
          description:
            "Neue Domains unter deiner Marke mit je 3 Postfächern bei Google Workspace oder Microsoft 365, 14 Tage aufgewärmt. Deine Hauptdomain bleibt unberührt.",
        },
        {
          title: "List-Building und Verifizierung",
          description:
            "Kontakte aus aktuellen Signalen, jeder gegen dein Idealkundenprofil geprüft und jede E-Mail-Adresse verifiziert.",
        },
        {
          title: "Recherche und Copy",
          description:
            "So viele Nachrichtenvarianten, wie das Volumen zulässt, auf Basis echter Marktrecherche. Jede personalisiert und von dir freigegeben.",
        },
        {
          title: "Iteration und Reporting",
          description:
            "Jede Woche werten wir alle Zahlen aus und testen neue Varianten gegen die beste. Dazu ein wöchentlicher Report und ein monatliches Strategiegespräch.",
        },
        {
          title: "Reply-Management und Terminbuchung",
          description:
            "Antwort in 15 Minuten von einem echten Menschen und Follow-ups bis zu einem klaren Ja oder Nein. Termine landen direkt in deinem Kalender.",
        },
      ],
    },

    replies: {
      eyebrow: "Live-Antworten",
      title: "Was Entscheider",
      accent: "zurückschreiben",
      description:
        "Positive Antworten aus Live-Kampagnen, die wir für Kunden und für uns selbst fahren. So zitiert, wie sie geschrieben wurden, auf Englisch, ohne Namen und Signaturen.",
      followUpLabel: "Folgeantwort",
      showAllLabel: (n) => `Alle ${n} Antworten zeigen`,
      showFewerLabel: "Weniger Antworten zeigen",
    },

    testimonials: {
      eyebrow: "Kundenstimmen",
      title: "Was unsere Kunden",
      accent: "über uns sagen",
    },
    faq: {
      title: "Häufige Fragen",
      description: "Alles, was du vor dem Start wissen solltest.",
      items: [
        {
          q: "Gefährdet das meine Hauptdomain?",
          a: "Nein. Wir richten komplett neue Domains und Postfächer unter deinem Namen ein, die nur für den Versand genutzt werden. Sie laufen unabhängig von deiner bestehenden Infrastruktur, deine Hauptdomain bleibt also unberührt.",
        },
        {
          q: "Wie viel Aufwand habe ich?",
          a: "Sehr wenig: das Onboarding-Formular, die Freigabe von Zielliste und Nachrichten, und die Termine selbst. Alles dazwischen übernehmen wir.",
        },
        {
          q: "Wann kommen die ersten Termine?",
          a: "Neue Postfächer brauchen 14 Tage Warmup, die Kampagnen gehen also an Tag 14 live. Die ersten positiven Antworten kommen meist schon am ersten Versandtag, die ersten Termine kurz darauf.",
        },
        {
          q: "Was kostet das?",
          a: "Ein Preis pro wahrgenommenem Termin, dazu die Technik zum Einkaufspreis: Domains, Postfächer und Kontaktdaten, passend zu deinem Versandvolumen. Der Preis pro Termin hängt von deinem Zielmarkt und deiner Auftragsgröße ab, die genauen Zahlen klären wir im Gespräch.",
        },
        {
          q: "Gibt es eine Mindestlaufzeit?",
          a: "Nein. Die Zusammenarbeit ist monatlich kündbar, ohne Bindung.",
        },
        {
          q: "Warum gibt es keine Termingarantie?",
          a: "Weil das Preismodell sie überflüssig macht. Du zahlst nie im Voraus für Termine, die noch nicht stattgefunden haben. Findet kein Termin statt, zahlst du dafür auch nichts.",
        },
        {
          q: "Kann ich alles live sehen?",
          a: "Ja. Du bekommst vollen Zugriff auf das Versand-Tool und siehst jede versendete E-Mail, jede Antwort und jede Kennzahl in Echtzeit. Keine Blackbox.",
        },
        {
          q: "Was gehört am Ende mir?",
          a: "Alles: die Kontaktdaten, alle Texte und die gesamte Infrastruktur, inklusive Domains, Postfächern, Versand-Tool und Buchungskalender. Willst du es irgendwann intern weiterführen oder mit jemand anderem arbeiten, gehört alles dir.",
        },
        {
          q: "Was zählt als qualifizierter Termin?",
          a: "Das entscheidest du. Passt ein Interessent nicht zu deinem Idealkunden, nimmst du den Termin einfach nicht an und zahlst nichts. Du zahlst nur für Termine, die du wahrnehmen willst.",
        },
        {
          q: "Kann ich die Nachrichten vorher freigeben?",
          a: "Ja. Jede Nachrichtenvariante geht erst raus, wenn du sie freigegeben hast.",
        },
      ],
    },

    footer: {
      title: "Finde heraus, ob Scalar zu",
      accent: "dir passt.",
      description:
        "In 30 Minuten klären wir, wer deine Käufer sind, wie wir sie per Cold Email erreichen und wie die Zahlen aussehen. Den Plan behältst du, ob wir zusammenarbeiten oder nicht.",
      calFallback: "Kalender lädt nicht?",
      calOpen: "Auf cal.com öffnen",
      tagline: "Pipeline zum Mitnehmen. Bezahlt wird pro Termin.",
      rights: "Alle Rechte vorbehalten.",
      legal: [
        { label: "Impressum", href: "/imprint" },
        { label: "Datenschutz", href: "/privacy-policy" },
        { label: "AGB", href: "/agb" },
      ],
    },
  },

  en: {
    title: "Scalar | Cold email outreach for B2B",
    home: "/",
    nav: [
      { label: "System", id: "system" },
      { label: "Timeline", id: "process" },
      { label: "FAQ", id: "faq" },
    ],
    cta: "Book a strategy call",
    switchLang: { label: "DE", title: "Deutsche Version" },

    hero: {
      tag: "For B2B sales teams",
      title: "A performance-based meeting engine for B2B client acquisition.",
      lead: "We find the decision-makers, start the conversations, follow up and book warm leads into your calendar. You only pay per qualified sales call that shows up.",
      clients: "Selected clients",
    },

    results: {
      eyebrow: "Campaign results",
      title: "Real campaigns,",
      accent: "real numbers",
      items: [
        {
          stat: "227 positive replies and 84 sales calls",
          image: "campaign_results1.png",
          width: 1466,
          height: 182,
          alt: "Campaign dashboard: 46,918 emails sent to 24,194 leads, 2,543 replies at a 10.51% reply rate, and 227 positive replies.",
        },
        {
          stat: "86 positive replies and 31 sales calls",
          image: "campaign_results2.png",
          width: 1467,
          height: 184,
          alt: "Campaign dashboard: 33,694 emails sent to 21,636 leads, 570 replies at a 2.63% reply rate, and 86 positive replies.",
        },
      ],
    },

    onboarding: {
      eyebrow: "The timeline",
      title: "Live in",
      accent: "two weeks",
      description:
        "First campaign live in 14 days, a clear winner by day 30.",
      steps: [
        {
          day: "Day 1",
          title: "Fill out the onboarding form",
          bullets: [
            "10-minute onboarding form",
            "Who you sell to, what you sell, who to exclude",
            "Infrastructure set up, warmup starts",
          ],
        },
        {
          day: "Day 14",
          title: "Approve and go live",
          bullets: [
            "Onboarding call to review everything",
            "You approve the list and first variants",
            "Campaigns go live",
          ],
        },
        {
          day: "Day 30",
          title: "Scale the winner",
          bullets: [
            "The best variant is clear",
            "It gets most of the volume",
            "New variants are tested against it",
          ],
        },
      ],
    },

    system: {
      eyebrow: "How it works",
      title: "A repeatable process for",
      accent: "qualified meetings every week",
      description:
        "We handle everything from finding the right people to booking the call. You just show up to the meeting.",
      detailLabels: {
        why: "Why it matters",
        how: "How we solve it",
        close: "Close",
      },
      moreLabel: "Learn more",
      steps: [
        {
          category: "Signals",
          label: "We find the right people at the right time",
          illustration: "targeting",
          checklist: [
            "Signals first: people following or engaging with you and your competitors, hiring for what you sell or visiting your website",
            "The rest: companies closest to your ideal customer",
            "Every website screened for fit before first contact",
          ],
        },
        {
          category: "Copy",
          label: "We write each email for the person getting it",
          illustration: "messaging",
          checklist: [
            "Every message looks different",
            "Personalization that ties back to your pitch",
            "Variants always run in parallel, the winner gets most of the volume",
          ],
        },
        {
          category: "Infrastructure",
          label: "We make sure your emails land in the inbox",
          illustration: "infrastructure",
          checklist: [
            "Sending volume distributed across multiple domains and inboxes",
            "Warmed two weeks before launch",
            "Checking your sending domains daily and replacing any that run into trouble",
          ],
        },
        {
          category: "Replies",
          label: "We reply in minutes, while interest is high",
          illustration: "reply",
          checklist: [
            "We reply within 15 minutes",
            "Follow-ups until there's a clear answer",
            "Your team can see every conversation",
          ],
        },
        {
          category: "Meetings",
          label: "Meetings land, feedback flows back",
          illustration: "meetings",
          checklist: [
            "Booked on your calendar, not ours",
            "Targeting and copy refined every week, based on results and lead quality",
            "A weekly report on what's working and what isn't",
          ],
        },
      ],
      visuals: {
        infrastructure: {
          label:
            "Separate sending domains, each with two inboxes that send the emails",
        },
        targeting: {
          sources: ["Follow competitors", "Engage with posts", "Hiring for it", "Lookalikes"],
          list: "Your list",
          label:
            "People found through signals and lookalikes of your best customers, gathered into one list",
        },
        messaging: {
          label:
            "An email with a personalized opening, tested as two variants; variant B replies better and is selected",
        },
        reply: {
          label: "A prospect replies and gets an answer twelve minutes later",
        },
      },
      details: {
        infrastructure: {
          why: [
            "Targeting and messaging don't matter if nobody sees the email. If it never reaches the inbox, the best list and the best copy still get zero replies.",
            "Email providers like Google and Microsoft decide where an email lands based on the sender's reputation. They look at how old the domain is, whether it has a sending history, how many emails go out from the same domain and inbox, and how often recipients report its emails.",
            "Send from a brand-new domain with no history, send too much from one domain or inbox, or get reported too often, and the emails end up in the spam folder. And even with great copy and a strong offer, some people will always report an email from a stranger. Once a domain crosses that line, it's burnt: everything it sends gets filtered out from then on.",
          ],
          what: [
            "New branded domains, so cold email never touches your main domain's reputation",
            "Many domains instead of one, so if one domain's reputation takes a hit, the rest keep sending",
            "3 inboxes per domain, so the volume is spread out and no single domain or inbox sends too much",
            "Inboxes on Google Workspace and Microsoft 365, so every email comes from an established provider",
            "Authentication records set up correctly, so providers can verify every email really comes from you",
            "A 14-day warmup for every inbox, so each one has a sending history before the first cold email",
            "No more than 10 emails per inbox a day, so every sender looks like a person, not a bulk sender",
            "Daily checks of warmup reputation, bounce rate and reply rate, so we never keep sending from burnt domains",
          ],
        },
        targeting: {
          why: [
            "The best message is worthless if it reaches people who don't need your offer. And every email sent to the wrong person risks a spam report that hurts your domains' reputation.",
            "Most campaigns rely on LinkedIn's filters alone. But job titles, industries and company sizes there are self-reported and often inaccurate. You end up with a big list full of contacts that don't fit.",
            "And even a contact who fits isn't always open to a conversation right now. A static list doesn't know what's changing inside a company. If you write at the right moment, say when a team is growing or new budget is available, you're far more likely to get a reply.",
          ],
          what: [
            "Lists built from signals that are true today: an open role, a new hire, a funding round, an expansion. Outdated, static lists come last",
            "The decision-makers in your market identified by industry, role and company size",
            "Every contact checked against your ideal customer profile before we reach out",
            "Existing customers, competitors and anyone you want excluded removed from the list",
            "The list split into segments, so each group gets messaging that fits it",
          ],
          summary:
            "This way you reach your whole market, and nobody gets a message that doesn't fit them.",
        },
        messaging: {
          why: [
            "Cold email is a channel, nothing more. It puts your offer in front of the right decision-makers. Whether they bite depends on the offer itself.",
            "And it's a cold channel: the people we message have never heard of you. They don't know you, don't trust you yet and aren't looking for you. So from the very first message, your offer has to be hard to say no to.",
          ],
          what: [
            "We position your offer for cold prospects: clear, concrete and with immediate value",
            "Either we present your core offer directly, or we build an entry-level micro-offer with you. It's easy to say yes to, brings more prospects into the funnel and leads them to your core offer later",
            "Several variants run in parallel from day one. The best one gets the volume, the weakest are replaced",
            "Every week we sharpen targeting and messaging based on the results",
          ],
          summary:
            "The leverage: once message-market fit is in place, you turn completely cold contacts into customers, cheaply and repeatably. You can work your entire market without pouring money into paid ads or spending years building a brand on social media.",
        },
        reply: {
          why: [
            "Interest has a short shelf life. Someone who replies to a message is thinking about your offer at that very moment. An hour later they're in their next meeting; the next day they've forgotten about it.",
            "The research is clear. In the Lead Response Management Study (Oldroyd, MIT), the odds of reaching a prospect were 100 times higher when responding within 5 minutes than after 30 minutes. The odds of qualifying them as a lead were 21 times higher.",
            "Still, most companies take their time. A Harvard Business Review study of more than 2,000 companies found an average response time of 42 hours. Companies that responded within an hour were nearly seven times as likely to qualify a lead as those that took longer.",
          ],
          what: [
            "Every reply gets a response within 15 minutes, while the interest is still fresh",
            "Every reply is read and answered by a real person, in your tone, never by an autoresponder",
            "Every interested prospect is followed up until there's a clear yes or no",
            "Meetings are booked straight into your calendar, with reminders beforehand so people show up",
          ],
          summary:
            "Completely done-for-you: you don't manage an inbox or write a single message. You meet the prospect once the meeting is in your calendar.",
        },
      },
    },

    services: {
      eyebrow: "Services",
      title: "Everything we",
      accent: "handle for you",
      description:
        "You bring the offer and take the meetings. We do everything it takes to get them.",
      items: [
        {
          title: "Sending infrastructure",
          description:
            "New branded domains with 3 Google Workspace or Microsoft 365 inboxes each, warmed for 14 days. Your main domain is never touched.",
        },
        {
          title: "List building and verification",
          description:
            "Contacts from current signals, each checked against your ideal customer profile, with every email address verified.",
        },
        {
          title: "Research and copy",
          description:
            "As many message variants as the volume allows, built on real market research. Each one personalized and approved by you.",
        },
        {
          title: "Iteration and reporting",
          description:
            "Every week we review all the numbers and test new variants against the best one. Plus a weekly report and a monthly strategy call.",
        },
        {
          title: "Reply management and booking",
          description:
            "A response within 15 minutes from a real person, and follow-ups until there's a clear yes or no. Meetings land directly in your calendar.",
        },
      ],
    },

    replies: {
      eyebrow: "Live replies",
      title: "What decision-makers",
      accent: "write back",
      description:
        "Positive replies from live campaigns we run for clients and for ourselves. Quoted as written, without names or signatures.",
      followUpLabel: "Follow-up",
      showAllLabel: (n) => `Show all ${n} replies`,
      showFewerLabel: "Show fewer replies",
    },

    testimonials: {
      eyebrow: "Testimonials",
      title: "Our clients get results and",
      accent: "enjoy the process",
    },
    faq: {
      title: "Frequently asked questions",
      description: "Everything you should know before you start.",
      items: [
        {
          q: "Will this burn my main domain?",
          a: "No. We set up completely new branded domains and inboxes under your name that are only used for sending. They run independently of your main infrastructure, so your primary domain is never touched.",
        },
        {
          q: "How much work is it for me?",
          a: "Very little: the onboarding form, approving the target list and messages, and the meetings themselves. We handle everything in between.",
        },
        {
          q: "When do the first meetings come in?",
          a: "New inboxes need a 14-day warmup, so campaigns go live on day 14. The first positive replies usually come in on the first day of sending, the first booked meetings shortly after.",
        },
        {
          q: "What does it cost?",
          a: "A fee per attended meeting, plus the tech at cost: domains, inboxes and contact data, scaled to your sending volume. The fee per meeting depends on your target market and deal size, so we work out the exact numbers on the call.",
        },
        {
          q: "Is there a minimum term?",
          a: "No. We work month to month, so there's no lock-in.",
        },
        {
          q: "Why is there no meeting guarantee?",
          a: "Because the pricing makes one unnecessary. You never pay in advance for meetings that haven't happened yet. If no meeting takes place, you don't pay for it.",
        },
        {
          q: "Can I see everything live?",
          a: "Yes. You get full access to the sending tool and can see every email sent, every reply and every campaign metric in real time. No black box.",
        },
        {
          q: "What do I own at the end?",
          a: "Everything: the contact data, all the copy and the whole infrastructure, including the domains, inboxes, sending tool and booking calendar. If you ever want to take it in-house or work with someone else, it's all yours.",
        },
        {
          q: "What counts as a qualified meeting?",
          a: "You decide. If a prospect doesn't match your ideal customer, you simply don't take the meeting and pay nothing. You only pay for meetings you want to take.",
        },
        {
          q: "Can I approve the messages beforehand?",
          a: "Yes. No message variant goes out until you've approved it.",
        },
      ],
    },

    footer: {
      title: "Find out if Scalar is",
      accent: "right for you.",
      description:
        "In 30 minutes we work out who your buyers are, how we reach them by cold email and what the numbers look like. You keep the plan, whether we work together or not.",
      calFallback: "Calendar not loading?",
      calOpen: "Open it on cal.com",
      tagline: "Pipeline, delivered. You pay per meeting.",
      rights: "All rights reserved.",
      legal: [
        { label: "Imprint", href: "/imprint" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms", href: "/terms" },
      ],
    },
  },
};

// Nav links point at the sections of the page in that language
export const navLinks = (lang) =>
  home[lang].nav.map(({ label, id }) => ({
    label,
    href: `${home[lang].home}#${id}`,
  }));
