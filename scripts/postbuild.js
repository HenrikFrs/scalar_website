// GitHub Pages only serves files that exist, so a direct visit to /en or
// /terms would get 404.html (a 404 status Google won't index) before the
// redirect back to the app. Writing a real dist/<route>/index.html for each
// route serves the page directly, with its language and title in the HTML.
// The main page (/) is German and light already in index.html; here it only
// gets its title and description.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("dist/index.html", "utf8");

const replaceOnce = (source, from, to) => {
  if (!source.includes(from)) {
    throw new Error(`postbuild: "${from}" not found in dist/index.html`);
  }
  return source.replace(from, to);
};

const DESCRIPTION = {
  de: "Neue Kundengespräche über LinkedIn, ohne Setup-Gebühr: Wir übernehmen Profile, Zielgruppe, Nachrichten und Antworten. Eine Monatsgebühr plus ein Preis pro wahrgenommenem Termin.",
  en: "New sales conversations through LinkedIn, with no setup fee: we handle profiles, targeting, messages and replies. A monthly fee plus a price per attended meeting.",
};

// route ("" is the main page) → language and title
const ROUTES = [
  ["", "de", "Scalar | LinkedIn-Outreach für B2B im DACH-Raum"],
  ["en", "en", "Scalar | LinkedIn outreach for B2B in the DACH region"],
  ["cold-email", "en", "Scalar | Cold email outreach"],
  ["agb", "de", "Scalar | AGB"],
  ["terms", "en", "Scalar | Terms"],
  ["imprint", "en", "Scalar | Imprint"],
  ["privacy-policy", "en", "Scalar | Privacy Policy"],
];

for (const [route, lang, title] of ROUTES) {
  let page = replaceOnce(
    html,
    '<html lang="de" data-theme="light">',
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
