import { readFile, writeFile } from "node:fs/promises";
import { PDFDocument, PDFString, StandardFonts, rgb } from "pdf-lib";

const original = await readFile("public/downloads/shy-lee-resume.pdf");
const logo = await readFile("public/brand/luna1-logo-horizontal.png");
const pdf = await PDFDocument.load(original);
const page = pdf.getPages()[0];
const image = await pdf.embedPng(logo);
const font = await pdf.embedFont(StandardFonts.Helvetica);
const scale = Math.min(100 / image.width, 20 / image.height);
page.drawImage(image, { x: 70, y: 72, width: image.width * scale, height: image.height * scale });
const links = [
  { text: "GitHub profile", url: "https://github.com/shyheimlee", x: 200 },
  { text: "Luna1 source code", url: "https://github.com/shyheimlee/luna1-research", x: 300 },
];
for (const { text, url, x } of links) {
  const size = 9;
  page.drawText(text, { x, y: 78, size, font, color: rgb(0.1, 0.2, 0.3) });
  const annotation = pdf.context.register(pdf.context.obj({
    Type: "Annot", Subtype: "Link", Rect: [x, 76, x + font.widthOfTextAtSize(text, size), 89],
    Border: [0, 0, 0], A: { Type: "Action", S: "URI", URI: PDFString.of(url) },
  }));
  page.node.addAnnot(annotation);
}
await writeFile("public/downloads/shy-lee-resume-github.pdf", await pdf.save());
