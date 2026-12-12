// GitHub Pages only serves files that exist, so a direct visit to /de or
// /terms would get 404.html (a 404 status Google won't index) before the
// redirect back to the app. Writing a real dist/<route>/index.html for each
// route serves the page directly, with its language and title in the HTML.
// The main page (/) is English and light already in index.html; here it
// only gets its title and description.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("dist/index.html", "utf8");

const replaceOnce = (source, from, to) => {
  if (!source.includes(from)) {
    throw new Error(`postbuild: "${from}" not found in dist/index.html`);
  }
  return source.replace(from, to);
};

const DESCRIPTION = {
  de: "Neue Kundengespräche per Cold Email: Wir übernehmen Versand-Infrastruktur, Zielgruppe, Nachrichten und Antworten. Du zahlst pro wahrgenommenem Termin, dazu die Technik zum Einkaufspreis.",
  en: "New sales conversations through cold email: we handle sending infrastructure, targeting, messages and replies. You pay per attended meeting, plus the tech at cost.",
};

// route ("" is the main page) → language and title
const ROUTES = [
  ["", "en", "Scalar | Cold email outreach for B2B"],
  ["de", "de", "Scalar | Cold-Email-Outreach für B2B"],
  ["cold-email", "en", "Scalar | Cold email outreach"],
  ["agb", "de", "Scalar | AGB"],
  ["terms", "en", "Scalar | Terms"],
  ["imprint", "en", "Scalar | Imprint"],
  ["privacy-policy", "en", "Scalar | Privacy Policy"],
  ["roi-calculator", "en", "Scalar | ROI calculator"],
  ["de/roi-calculator", "de", "Scalar | ROI-Rechner"],
];

for (const [route, lang, title] of ROUTES) {
  let page = replaceOnce(
    html,
    '<html lang="en" data-theme="light">',
    `<html lang="${lang}" data-theme="light">`,
  );
  page = replaceOnce(
    page,
    "<title>Scalar</title>",
    `<title>${title}</title>
    <meta name="description" content="${DESCRIPTION[lang]}" />`,
  );
  const dir = route ? `dist/${route}` : "dist";
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, page);
  console.log(`postbuild: wrote ${dir}/index.html`);
}
