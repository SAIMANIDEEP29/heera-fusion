import fs from "node:fs";
import path from "node:path";

const menuPath = path.resolve("src/data/menu.json");
const outPath = path.resolve("public/heera-fusion-menu.pdf");

const menu = JSON.parse(fs.readFileSync(menuPath, "utf8"));

function escapePdfText(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, "-")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text, maxChars = 82) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > maxChars) {
      if (line) lines.push(line);
      line = w;
    } else {
      line = (line + " " + w).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

const pages = [];
let currentOps = [];
let y = 748;

function pushPage() {
  if (currentOps.length > 0) {
    pages.push(currentOps.join("\n"));
  }
  currentOps = [];
  y = 755;
  // Subtle page border
  currentOps.push("0.75 w 0.83 0.69 0.42 RG 36 36 540 720 re S");
}

function ensureSpace(needed) {
  if (y - needed < 62) {
    pushPage();
  }
}

function addText(text, x, size, font = "F1", rgb = "0.13 0.07 0.05") {
  currentOps.push(`BT /${font} ${size} Tf ${rgb} rg 1 0 0 1 ${x} ${y} Tm (${escapePdfText(text)}) Tj ET`);
}

// Start Page 1 with deep chocolate header banner
pushPage();
currentOps.push("0.12 0.07 0.04 rg 36 670 540 86 re f");
y = 724;
addText("HEERA FUSION RESTAURANT", 54, 20, "F2", "0.98 0.97 0.94");
y -= 18;
addText("Where Spice Meets Soul  |  Indian, Chinese & Middle Eastern", 54, 10, "F1", "0.85 0.69 0.42");
y -= 15;
addText("Bharathi Nagar, Vijayawada - 520008  |  Tel: +91 95811 52535  |  WhatsApp: +91 63001 42655", 54, 8.5, "F1", "0.91 0.86 0.79");

y = 648;
addText("CURATED DIGITAL MENU PREVIEW (ESTABLISHED 2017)", 54, 10, "F2", "0.56 0.40 0.16");
y -= 14;
addText("Note: Identified dishes and category structure shown. Pricing and unverified entries pending confirmation.", 54, 8.5, "F1", "0.35 0.25 0.20");
y -= 18;

for (const cat of menu.categories) {
  const items = menu.items.filter((i) => i.categoryId === cat.id);
  ensureSpace(48);

  currentOps.push("0.96 0.93 0.89 rg 50 " + (y - 5) + " 512 20 re f");
  addText(cat.name.toUpperCase() + (cat.totalIdentifiedCount ? ` (${cat.totalIdentifiedCount} Varieties Identified)` : ""), 56, 11, "F2", "0.17 0.10 0.07");
  y -= 18;

  for (const line of wrapText(cat.statusNote, 92)) {
    ensureSpace(12);
    addText(line, 56, 8, "F1", "0.48 0.34 0.25");
    y -= 11;
  }
  y -= 4;

  if (items.length === 0) {
    ensureSpace(16);
    addText("- Full category retained; individual dishes pending transcription.", 62, 9, "F1", "0.38 0.28 0.22");
    y -= 16;
  } else {
    for (const item of items) {
      ensureSpace(26);
      const tag = item.dietary === "veg" ? "[VEG]" : item.dietary === "non-veg" ? "[NON-VEG]" : "[VEG/NON-VEG]";
      const portionText = item.portions && item.portions.length > 0
        ? `Portions: ${item.portions.join(", ")}`
        : cat.portions.length > 1
          ? `Portions: ${cat.portions.join(", ")}`
          : "Price on request";
      addText(`${tag} ${item.name}`, 58, 9.5, "F2", "0.13 0.07 0.05");
      y -= 12;
      for (const pLine of wrapText(portionText, 90)) {
        ensureSpace(11);
        addText(pLine, 70, 8, "F1", "0.45 0.33 0.24");
        y -= 10;
      }
      y -= 3;
    }
  }
  y -= 8;
}

if (currentOps.length > 0) {
  pages.push(currentOps.join("\n"));
}

// Assemble PDF objects
const objects = [];
const addObj = (body) => {
  objects.push(body);
  return objects.length;
};

const fontF1 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
const fontF2 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

const pageObjNums = [];
const pagesPlaceholderIdx = addObj("PAGES_PLACEHOLDER");

for (const content of pages) {
  const streamLen = Buffer.byteLength(content, "utf8");
  const contentObj = addObj(`<< /Length ${streamLen} >>\nstream\n${content}\nendstream`);
  const pageObj = addObj(
    `<< /Type /Page /Parent ${pagesPlaceholderIdx} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontF1} 0 R /F2 ${fontF2} 0 R >> >> /Contents ${contentObj} 0 R >>`
  );
  pageObjNums.push(pageObj);
}

objects[pagesPlaceholderIdx - 1] = `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageObjNums.length} >>`;
const catalogObj = addObj(`<< /Type /Catalog /Pages ${pagesPlaceholderIdx} 0 R >>`);

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let i = 0; i < objects.length; i++) {
  offsets.push(Buffer.byteLength(pdf, "utf8"));
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
}

const xrefStart = Buffer.byteLength(pdf, "utf8");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i < offsets.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogObj} 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

fs.writeFileSync(outPath, pdf, "utf8");
console.log(`Generated ${outPath} (${pages.length} pages, ${Buffer.byteLength(pdf, "utf8")} bytes)`);
