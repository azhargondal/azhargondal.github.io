// Builds the three CV PDFs and the LinkedIn preview card.
//   node tools/cv/build.js        (needs Node and Playwright with Chromium)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..", "..");
const me = JSON.parse(fs.readFileSync(path.join(__dirname, "profile.json"), "utf8"));
const text = require("./content.js");

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
const photo = me.photo
  ? `<img class="photo" alt="" src="${dataUri(path.join(__dirname, me.photo), /png$/i.test(me.photo) ? "image/png" : "image/jpeg")}">`
  : "";

const link = (href, label) => `<a href="${href}">${esc(label)}</a>`;
const contact = {
  email: link("mailto:" + me.email, me.email),
  phone: link("tel:" + me.phone.replace(/\s/g, ""), me.phone),
  web: link("https://" + me.website, me.website),
  linkedin: link("https://www." + me.linkedin, me.linkedin)
};

const section = (title, body) => (body ? `<section><h2>${title}</h2>${body}</section>` : "");
// Rows with an empty value are dropped, so nothing missing is ever printed.
const rows = (list) => list.filter(([, v]) => v)
  .map(([k, v]) => `<div class="row"><div class="k">${k}</div><div class="v">${v}</div></div>`).join("");
const bullets = (list) => `<ul>${list.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
const period = (j, t) => `${j.from} – ${j.to || t.present}`;

const jobRows = (t) => t.jobs.map((j) =>
  `<div class="row job"><div class="k">${period(j, t)}</div><div class="v"><h3>${esc(j.role)}</h3><div class="co">${esc(j.company)}</div>${bullets(j.points)}</div></div>`).join("");
const jobStack = (t) => t.jobs.map((j) =>
  `<div class="job"><div class="jh"><h3>${esc(j.role)}, <span>${esc(j.company)}</span></h3><time>${period(j, t)}</time></div>${bullets(j.points)}</div>`).join("");
const skillRows = (t) => rows(t.skills.map(([k, v]) => [esc(k), esc(v)]));
const eduRows = (lang) => rows(me.education.map((e) => [`${e.from} – ${e.to}`, `<b>${esc(e.degree[lang])}</b><br>${esc(e.school)}`]));
const langRows = (lang) => rows(me.languages.map((l) => [esc(l.name[lang]), esc(l.level[lang])]));
const certRows = (t) => rows(t.certs.map(([y, c]) => [y, esc(c)]));
const projectBlock = (t) => `<div class="job"><h3>${esc(t.project.name)}</h3><p>${esc(t.project.text)}</p></div>`;
const val = (v) => (v ? esc(v) : null);

const css = `
  @page { size: A4; margin: 15mm 17mm 15mm; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font: 9.6pt/1.45 "Liberation Sans", Arial, sans-serif; color: #1c2230; }
  a { color: inherit; text-decoration: none; }
  header { display: flex; justify-content: space-between; gap: 10mm; align-items: flex-start; border-bottom: 1.5pt solid #1f4a8a; padding-bottom: 4mm; }
  h1 { font-size: 21pt; line-height: 1.15; letter-spacing: -.02em; }
  .role { font-size: 11pt; font-weight: 600; color: #1f4a8a; margin-top: 1mm; }
  .sub { color: #525b6e; }
  .contact { color: #525b6e; margin-top: 2mm; font-size: 9pt; }
  .photo { width: 32mm; height: 41mm; object-fit: cover; }
  section { margin-top: 5mm; }
  h2 { font-size: 11pt; color: #1f4a8a; margin-bottom: 2mm; break-after: avoid; }
  h3 { font-size: 10pt; font-weight: 600; }
  .row { display: grid; grid-template-columns: 40mm 1fr; gap: 4mm; padding: .5mm 0; break-inside: avoid; }
  .row .k { color: #525b6e; }
  .co { color: #525b6e; }
  .job { margin-bottom: 3mm; break-inside: avoid; }
  .jh { display: flex; justify-content: space-between; gap: 6mm; }
  .jh span { font-weight: 400; } .jh time { color: #525b6e; white-space: nowrap; }
  ul { padding-left: 4mm; margin-top: 1mm; } li { margin-bottom: .6mm; } li::marker { color: #1f4a8a; }
  .two { display: grid; grid-template-columns: 1fr 1fr; column-gap: 8mm; }
  .two .row { grid-template-columns: 30mm 1fr; }
  .panel { background: #f1f4f9; padding: 3.5mm 4mm; }
  .stand { margin-top: 6mm; color: #525b6e; }
`;
const page = (lang, title, body) =>
  `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${title}</title><style>${css}</style></head><body>${body}</body></html>`;
const head = (t, lines) =>
  `<header><div><h1>${esc(me.name)}</h1><div class="role">${t.title}</div><div class="sub">${t.subtitle}</div>${lines || ""}</div>${photo}</header>`;
const contactLine = `<div class="contact">${[[esc(me.location.en), contact.phone, contact.email], [contact.linkedin, contact.web]].map((l) => l.join(" &nbsp;·&nbsp; ")).join("<br>")}</div>`;

const en = text.en, de = text.de;

// Germany: tabular Lebenslauf, dates on the left, newest first.
const german = page("de", "Lebenslauf – " + me.name, head(de) +
  section("Persönliche Daten", rows([
    ["Wohnort", val(me.location.de)], ["Telefon", contact.phone], ["E-Mail", contact.email],
    ["LinkedIn", contact.linkedin], ["Website", contact.web],
    ["Geburtsdatum", val(me.dateOfBirth)], ["Staatsangehörigkeit", val(me.nationality.de)], ["Familienstand", val(me.maritalStatus.de)],
    ["Verfügbarkeit", "Projekt- und Vertragsarbeit ab 2027, remote oder vor Ort"], ["Kündigungsfrist", val(me.noticePeriod.de)],
    ["Arbeitserlaubnis", "Für die Arbeit in Deutschland ist ein Visum mit Unterstützung des Arbeitgebers erforderlich"]
  ])) +
  section("Profil", `<p>${esc(de.summary)}</p>`) +
  section("Berufserfahrung", jobRows(de)) +
  section("Ausbildung", eduRows("de")) +
  section("Zertifizierungen", certRows(de)) +
  section("Projekt", projectBlock(de)) +
  section("Fachkenntnisse", skillRows(de)) +
  section("Sprachen", langRows("de")) +
  `<p class="stand">Stand: ${me.updated.de}</p>`);

// Gulf: personal, visa and availability details up front, skills before experience.
const gulf = page("en", "CV – " + me.name, head(en, contactLine) +
  section("Professional summary", `<p>${esc(en.summary)}</p>`) +
  section("Personal and visa details", `<div class="panel">${rows([
    ["Current location", val(me.location.en)], ["Nationality", val(me.nationality.en)], ["Date of birth", val(me.dateOfBirth)],
    ["Marital status", val(me.maritalStatus.en)],
    ["Visa status", "Employer-sponsored visa required"],
    ["Availability", "Contract roles from 2027, on site in the GCC or remote"], ["Notice period", val(me.noticePeriod.en)],
    ["Time zone", "UTC+5, one hour ahead of the UAE and two ahead of Saudi Arabia and Qatar"]
  ])}</div>`) +
  section("Core skills", skillRows(en)) +
  section("Professional experience", jobStack(en)) +
  section("Selected project", projectBlock(en)) +
  section("Education", eduRows("en")) +
  section("Certifications", certRows(en)) +
  section("Languages", langRows("en")));

// International: single column, contact details only, easy for applicant tracking systems to parse.
const intl = page("en", "CV – " + me.name, head(en, contactLine) +
  section("Summary", `<p>${esc(en.summary)}</p>`) +
  section("Skills", skillRows(en)) +
  section("Experience", jobStack(en)) +
  section("Selected project", projectBlock(en)) +
  section("Education", eduRows("en")) +
  section("Certifications", certRows(en)) +
  section("Languages", langRows("en")) +
  section("Availability", "<p>Remote contract work from 2027. Based in UTC+5, three to four hours ahead of Central Europe.</p>"));

(async () => {
  const browser = await chromium.launch();
  const tab = await browser.newPage();
  for (const [file, html] of [
    ["Azhar-Mehmood-Lebenslauf-DE.pdf", german],
    ["Azhar-Mehmood-CV-GCC.pdf", gulf],
    ["Azhar-Mehmood-CV-EN.pdf", intl]
  ]) {
    await tab.setContent(html);
    await tab.evaluate(() => document.fonts.ready);
    await tab.pdf({ path: path.join(root, "cv", file), preferCSSPageSize: true, printBackground: true, tagged: true });
    console.log("cv/" + file);
  }
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await card.goto("file://" + path.join(__dirname, "og-card.html"));
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: path.join(root, "assets", "og-card.png") });
  console.log("assets/og-card.png");
  await browser.close();

  const missing = ["photo", "dateOfBirth"].filter((k) => !me[k])
    .concat(["nationality", "maritalStatus", "noticePeriod"].filter((k) => !me[k].en || !me[k].de))
    .concat(["education", "languages"].filter((k) => !me[k].length));
  if (missing.length) console.log("Left out (empty in profile.json): " + missing.join(", "));
})();
