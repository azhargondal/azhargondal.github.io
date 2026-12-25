// Rebuilds the downloadable CV and the LinkedIn preview card.
//   node tools/build.js      (needs LibreOffice, and Playwright with Chromium)
// Edit the CV in tools/Azhar-Mehmood-CV.docx, then run this.
const path = require("path");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const root = path.join(__dirname, "..");

execFileSync("soffice", ["--headless", "--convert-to", 'pdf:writer_pdf_Export:{"UseTaggedPDF":{"type":"boolean","value":"true"}}',
  "--outdir", path.join(root, "cv"), path.join(__dirname, "Azhar-Mehmood-CV.docx")], { stdio: "inherit" });

(async () => {
  const browser = await chromium.launch();
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await card.goto("file://" + path.join(__dirname, "og-card.html"));
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: path.join(root, "assets", "og-card.png") });
  await browser.close();
})();
