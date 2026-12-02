// Copy for the main page in German (/) and English (/en), plus the site
// navigation and footer that every page except /cold-email shares.
// Both languages have the same shape; components pick one with `lang`.

export const home = {
  de: {
    title: "Scalar | LinkedIn-Outreach für B2B im DACH-Raum",
    home: "/",
    nav: [
      { label: "System", id: "system" },
      { label: "Leistungen", id: "leistungen" },
      { label: "Ablauf", id: "ablauf" },
      { label: "ROI", id: "roi" },
      { label: "FAQ", id: "faq" },
    ],
    cta: "Strategiegespräch buchen",
    // Shown in the navbar and footer to switch to the other language
    switchLang: { label: "EN", title: "English version" },

    hero: {
      tag: "Für B2B-Sales-Teams",
      title: "Erfolgsbasierte Termin-Engine für B2B-Neukundengewinnung.",
      lead: "Wir finden die Entscheider, starten die Gespräche, fassen nach und buchen warme Leads in deinen Kalender. Dein Sales-Team hält nur die Meetings.",
      clients: "Ausgewählte Kunden",
    },

    onboarding: {
      eyebrow: "Ablauf",
      title: "In einer Woche",
      accent: "live",
      description:
        "Vom Onboarding-Formular bis zur ersten Kampagne vergehen fünf bis sieben Tage. Nach 30 Tagen steht fest, welche Variante am besten funktioniert.",
      steps: [
        {
          day: "Tag 1",
          title: "Onboarding-Formular ausfüllen",
          description:
            "Zehn Minuten. Du sagst uns, an wen du verkaufst, was du verkaufst und welche Bestandskunden wir ausschließen sollen.",
        },
        {
          day: "Tag 5–7",
          title: "Freigeben und live gehen",
          description:
            "Im Onboarding-Call gehen wir alles gemeinsam durch: optimierte Profile, geprüfte Zielliste und die ersten Varianten. Nach deiner Freigabe gehen die Kampagnen live und wir beginnen, die Varianten zu validieren.",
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
        "Wir arbeiten über die Profile deines Teams, denn Entscheider sprechen lieber mit einem Menschen als mit einer Marke.",
      detailLabels: {
        why: "Warum das wichtig ist",
        how: "So lösen wir es",
        close: "Schließen",
      },
      moreLabel: "Mehr erfahren",
      steps: [
        {
          category: "Profile",
          label: "Profile, die Gespräche auslösen",
          illustration: "profile",
          checklist: [
            "Headline und Info-Bereich auf deinen Idealkunden ausgerichtet",
            "In Sekunden klar, wem du hilfst und warum sich ein Gespräch lohnt",
            "Volumen steigt schrittweise, sicher unter den Limits von LinkedIn, mit einem der führenden Sequencer am Markt",
          ],
        },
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
        profile: {
          parts: ["Headline", "Info", "Referenzen"],
          visits: "Profilbesuche",
          label:
            "LinkedIn-Profile, deren Headline, Info-Bereich und Referenzen auf den Idealkunden ausgerichtet sind",
        },
        targeting: {
          legend: { fit: "Passt", out: "Passt nicht", dnc: "Ausgeschlossen" },
          label:
            "Jeder Entscheider im Markt wird gegen das Idealkundenprofil geprüft",
        },
        messaging: {
          label:
            "Nachrichtenvarianten im Vergleich nach Antwortrate; die beste wird ausgebaut",
        },
        reply: {
          names: ["Antwort", "Rückmeldung", "Termin"],
          time: "15 min",
          label:
            "Eine Antwort bekommt innerhalb von 15 Minuten eine Rückmeldung und wird zu einem gebuchten Termin",
        },
      },
      // Pop-up copy, keyed by illustration
      details: {
        profile: {
          why: [
            "Bevor ein Entscheider auf eine Vernetzungsanfrage oder Nachricht reagiert, schaut er sich fast immer zuerst das Profil des Absenders an. In wenigen Sekunden entscheidet er, ob sich ein Gespräch lohnt.",
            "Die meisten Profile sind wie ein Lebenslauf geschrieben: Stationen, Titel, Zuständigkeiten. Daraus geht nicht hervor, wem du hilfst und welches Ergebnis du lieferst. Wer das nicht sofort erkennt, nimmt die Anfrage nicht an.",
          ],
          what: [
            "Headlines, die sagen, wem du hilfst und wobei, statt nur einen Titel zu nennen",
            "Info-Bereiche, die aus Sicht deines Idealkunden geschrieben sind, mit seinem Problem und deinem Ergebnis",
            "Referenzen, Kundenstimmen und Ergebnisse an den Stellen, an denen Besucher sie sehen",
            "Alles abgestimmt auf die Nachrichten, damit Profile und Ansprache dieselbe Geschichte erzählen",
          ],
        },
        targeting: {
          why: [
            "Die beste Nachricht bringt nichts, wenn sie bei Menschen ankommt, die dein Angebot nicht brauchen. Und auf LinkedIn sind die Kontakte begrenzt: Jede Vernetzungsanfrage an die falsche Person fehlt bei der richtigen.",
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
            "LinkedIn-Outreach ist ein Kanal, nicht mehr. Er bringt dein Angebot vor die richtigen Entscheider. Ob sie zugreifen, entscheidet das Angebot selbst.",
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
            "Jede Nachricht schreibt ein echter Mensch, in deinem Ton, nie ein Autoresponder",
            "Wir fassen nach, bis es ein klares Nein gibt oder ein Termin steht",
            "Termine landen direkt in deinem Kalender",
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
          title: "Profile und Infrastruktur",
          description:
            "Headline, Info-Bereich und Banner optimiert. Das Volumen steigt schrittweise, unter den Limits von LinkedIn.",
        },
        {
          title: "List-Building und Verifizierung",
          description:
            "Kontakte aus aktuellen Signalen, jeder gegen dein Idealkundenprofil geprüft.",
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
        "Positive Antworten aus Live-Kampagnen, die wir für Kunden und für uns selbst fahren. So zitiert, wie sie geschrieben wurden, ohne Namen und Signaturen.",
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
          q: "Sind unsere LinkedIn-Konten dabei sicher?",
          a: "Ja. Wir bleiben unter den Limits, die LinkedIn für Vernetzungen und Nachrichten vorgibt, und steigern das Volumen schrittweise. So verhält sich jedes Konto wie das eines aktiven Nutzers.",
        },
        {
          q: "Wie viel Aufwand habe ich?",
          a: "Sehr wenig: ein Onboarding-Call, die Freigabe von Zielliste und Nachrichten, und die Termine selbst. Alles dazwischen übernehmen wir.",
        },
        {
          q: "Wann kommen die ersten Termine?",
          a: "Die Kampagnen gehen an Tag 7 live, also eine Woche nach dem Onboarding-Formular. Die ersten Antworten kommen meist in den ersten Tagen danach, die ersten Termine kurz darauf.",
        },
        {
          q: "Was kostet das?",
          a: "Zwei Preise: eine Monatsgebühr für die Software zum Einkaufspreis und unsere Arbeit, dazu 150 € pro wahrgenommenem Termin. Eine Setup-Gebühr gibt es nicht, eine Vorauszahlung für ein Quartal auch nicht. Wie hoch die Monatsgebühr ist, hängt vom Paket ab und davon, wie viele Profile aus deinem Team kommen.",
        },
        {
          q: "Gibt es eine Mindestlaufzeit?",
          a: "Ja, zwei Monate, im Paket Scale drei. So lange dauert der erste vollständige Testzyklus: Alle Ansätze sind getestet und der beste steht fest. Danach ist die Zusammenarbeit monatlich kündbar.",
        },
        {
          q: "Warum gibt es keine Termingarantie?",
          a: "Weil das Preismodell sie überflüssig macht. Du zahlst nie im Voraus für Termine, die noch nicht stattgefunden haben. Findet kein Termin statt, zahlst du dafür auch nichts.",
        },
        {
          q: "Was gehört am Ende mir?",
          a: "Alles: die optimierten Profile, die Kontaktlisten und alle Nachrichten. Auch wenn wir die Zusammenarbeit beenden.",
        },
        {
          q: "Was zählt als qualifizierter Termin?",
          a: "Das entscheidest du. Passt ein Interessent nicht zu deinem Idealkunden, nimmst du den Termin einfach nicht an und zahlst nichts. Du zahlst nur für Termine, die du wahrnehmen willst.",
        },
        {
          q: "Kann ich die Nachrichten vorher freigeben?",
          a: "Ja. Jede Nachrichtenvariante geht erst raus, wenn du sie freigegeben hast.",
        },
        {
          q: "Warum über echte Profile aus meinem Team?",
          a: "Entscheider antworten auf Menschen, nicht auf Firmenseiten. Echte Profile mit echter Erfahrung schaffen das Vertrauen, das ein erstes Gespräch braucht.",
        },
      ],
    },

    footer: {
      title: "Finde heraus, ob Scalar zu",
      accent: "dir passt.",
      description:
        "In 30 Minuten klären wir, wer deine Käufer sind, wie wir sie über LinkedIn erreichen und wie die Zahlen aussehen. Den Plan behältst du, ob wir zusammenarbeiten oder nicht.",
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
    title: "Scalar | LinkedIn outreach for B2B in the DACH region",
    home: "/en",
    nav: [
      { label: "System", id: "system" },
      { label: "Services", id: "services" },
      { label: "Process", id: "process" },
      { label: "ROI", id: "roi" },
      { label: "FAQ", id: "faq" },
    ],
    cta: "Book a strategy call",
    switchLang: { label: "DE", title: "Deutsche Version" },

    hero: {
      tag: "For B2B sales teams",
      title: "A performance-based meeting engine for B2B client acquisition.",
      lead: "We find the decision-makers, start the conversations, follow up and book warm leads into your calendar. Your sales team just takes the meetings.",
      clients: "Selected clients",
    },

    onboarding: {
      eyebrow: "Process",
      title: "Live in",
      accent: "one week",
      description:
        "Five to seven days from the onboarding form to your first campaign. After 30 days, you know which variant works best.",
      steps: [
        {
          day: "Day 1",
          title: "Fill out the onboarding form",
          description:
            "Ten minutes. You tell us who you sell to, what you sell and which existing customers we should exclude.",
        },
        {
          day: "Day 5–7",
          title: "Approve and go live",
          description:
            "In the onboarding call we go through everything together: optimized profiles, a vetted target list and the first variants. Once you approve, the campaigns go live and we start validating the variants.",
        },
        {
          day: "Day 30",
          title: "Scale the winner",
          description:
            "The best variant is clear and gets most of the volume from now on. With the rest, we test new variants that try to beat it.",
        },
      ],
    },

    system: {
      eyebrow: "The System",
      title: "A clear process, from targeting",
      accent: "to the meeting",
      description:
        "We work through your team's profiles, because decision-makers would rather talk to a person than to a brand.",
      detailLabels: {
        why: "Why it matters",
        how: "How we solve it",
        close: "Close",
      },
      moreLabel: "Learn more",
      steps: [
        {
          category: "Profiles",
          label: "Profiles that start conversations",
          illustration: "profile",
          checklist: [
            "Headline and About section aimed at your ideal customer",
            "Clear within seconds who you help and why a conversation is worth it",
            "Volume ramps up gradually, safely within LinkedIn's limits, using one of the leading sequencers on the market",
          ],
        },
        {
          category: "Targeting",
          label: "The right decision-makers at the right time",
          illustration: "targeting",
          checklist: [
            "Lists built from current signals: open roles, new hires, funding rounds, expansion",
            "Every contact checked against your ideal customer profile",
            "Existing customers and exclusions removed from the list",
          ],
        },
        {
          category: "Message-market fit",
          label: "Value from the very first message",
          illustration: "messaging",
          checklist: [
            "Your offer positioned to deliver value right away",
            "Several variants run in parallel, the best one gets the volume",
            "Targeting and messaging sharpened every week",
          ],
        },
        {
          category: "Speed-to-lead",
          label: "Replies in minutes, not days",
          illustration: "reply",
          checklist: [
            "We reply within 15 minutes",
            "Every message written by a real person",
            "Follow-ups until there's a clear no or a meeting in the calendar",
          ],
        },
      ],
      visuals: {
        profile: {
          parts: ["Headline", "About", "References"],
          visits: "Profile visits",
          label:
            "LinkedIn profiles whose headline, About section and references are aimed at the ideal customer",
        },
        targeting: {
          legend: { fit: "Fit", out: "No fit", dnc: "Excluded" },
          label:
            "Every decision-maker in the market checked against the ideal customer profile",
        },
        messaging: {
          label:
            "Message variants compared by reply rate; the best one gets scaled",
        },
        reply: {
          names: ["Reply", "Response", "Meeting"],
          time: "15 min",
          label:
            "A reply gets a response within 15 minutes and turns into a booked meeting",
        },
      },
      details: {
        profile: {
          why: [
            "Before a decision-maker responds to a connection request or message, they almost always look at the sender's profile first. Within seconds, they decide whether a conversation is worth it.",
            "Most profiles read like a CV: positions, titles, responsibilities. They don't show who you help or what result you deliver. If people can't see that right away, they don't accept the request.",
          ],
          what: [
            "Headlines that say who you help and with what, instead of just a job title",
            "About sections written from your ideal customer's point of view, with their problem and your result",
            "References, testimonials and results placed where visitors actually see them",
            "Everything aligned with the messages, so profiles and outreach tell the same story",
          ],
        },
        targeting: {
          why: [
            "The best message is worthless if it reaches people who don't need your offer. And contacts on LinkedIn are limited: every connection request sent to the wrong person is one the right person never gets.",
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
            "LinkedIn outreach is a channel, nothing more. It puts your offer in front of the right decision-makers. Whether they bite depends on the offer itself.",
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
            "Every message is written by a real person, in your tone, never by an autoresponder",
            "We follow up until there's a clear no or a meeting is booked",
            "Meetings land directly in your calendar",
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
          title: "Profiles and infrastructure",
          description:
            "Headline, About section and banner optimized. Volume ramps up gradually, within LinkedIn's limits.",
        },
        {
          title: "List building and verification",
          description:
            "Contacts from current signals, each checked against your ideal customer profile.",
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
        "Positive replies from live campaigns we run for clients and for ourselves. English replies quoted as written, German ones translated, without names or signatures.",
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
          q: "Are our LinkedIn accounts safe?",
          a: "Yes. We stay under LinkedIn's limits for connections and messages and increase volume gradually. That way, every account behaves like an active user's.",
        },
        {
          q: "How much work is it for me?",
          a: "Very little: an onboarding call, approving the target list and messages, and the meetings themselves. We handle everything in between.",
        },
        {
          q: "When do the first meetings come in?",
          a: "Campaigns go live on day 7, one week after the onboarding form. The first replies usually arrive within the first few days after that, the first meetings shortly after.",
        },
        {
          q: "What does it cost?",
          a: "Two prices: a monthly fee for software at cost and our work, plus €150 per attended meeting. There's no setup fee and no quarterly prepayment. The monthly fee depends on the plan and on how many profiles come from your team.",
        },
        {
          q: "Is there a minimum term?",
          a: "Yes, two months, or three on the Scale plan. That's how long the first full test cycle takes: every approach has been tested and the best one is clear. After that, you can cancel monthly.",
        },
        {
          q: "Why is there no meeting guarantee?",
          a: "Because the pricing makes one unnecessary. You never pay in advance for meetings that haven't happened yet. If no meeting takes place, you don't pay for it.",
        },
        {
          q: "What do I own at the end?",
          a: "Everything: the optimized profiles, the contact lists and all messages. Even if we stop working together.",
        },
        {
          q: "What counts as a qualified meeting?",
          a: "You decide. If a prospect doesn't match your ideal customer, you simply don't take the meeting and pay nothing. You only pay for meetings you want to take.",
        },
        {
          q: "Can I approve the messages beforehand?",
          a: "Yes. No message variant goes out until you've approved it.",
        },
        {
          q: "Why use real profiles from my team?",
          a: "Decision-makers reply to people, not company pages. Real profiles with real experience build the trust a first conversation needs.",
        },
      ],
    },

    footer: {
      title: "Find out if Scalar is",
      accent: "right for you.",
      description:
        "In 30 minutes we work out who your buyers are, how we reach them on LinkedIn and what the numbers look like. You keep the plan, whether we work together or not.",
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
