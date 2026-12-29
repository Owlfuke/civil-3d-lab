import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(__dirname, 'output/kor-wor-yotha-complete-106p.html');
const pdfPath = path.join(__dirname, 'output/kor-wor-yotha-complete-106p.pdf');
const previewDir = path.join(__dirname, 'output/previews-full');

const chromeCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

const browserExe = chromeCandidates.find((p) => fs.existsSync(p));
if (!browserExe) {
  console.error('No Chromium-based browser found for PDF export.');
  process.exit(1);
}

const fileUrl = pathToFileURL(htmlPath).href;
console.log(`Exporting COMPLETE 107-sheet PDF via ${path.basename(browserExe)}...`);

execFileSync(
  browserExe,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--virtual-time-budget=15000',
    '--no-pdf-header-footer',
    `--print-to-pdf=${pdfPath}`,
    fileUrl,
  ],
  { stdio: 'inherit' }
);

if (!fs.existsSync(pdfPath)) {
  console.error('PDF export failed.');
  process.exit(1);
}

console.log(`PDF created: ${pdfPath} (${(fs.statSync(pdfPath).size / (1024 * 1024)).toFixed(2)} MB)`);

// Automated QA check on ALL 107 sheets + render sample & flagged PNGs via PyMuPDF
fs.mkdirSync(previewDir, { recursive: true });
const pyScript = `
import pymupdf, os, sys

pdf_path = sys.argv[1]
out_dir = sys.argv[2]
doc = pymupdf.open(pdf_path)
print(f"Total PDF sheets: {len(doc)} (expected 107: Cover + pp. 1..106)")

flagged = []
for idx in range(1, len(doc)):
    page = doc[idx]
    expected_num = str(idx)
    h = page.rect.height
    # Check bottom footer strip (last 45pt of A4 page height 841.89pt) for page number
    footer_clip = pymupdf.Rect(0, h - 42, page.rect.width, h)
    footer_text = page.get_text("text", clip=footer_clip).strip()
    tokens = footer_text.split()
    if expected_num not in tokens:
        flagged.append((idx, footer_text))

if flagged:
    print(f"FLAGGED OVERFLOW/MISSING FOOTER PAGES ({len(flagged)}):")
    for p, txt in flagged:
        print(f"  - Page {p}: footer text = {repr(txt)}")
else:
    print("ALL 106 INTERIOR PAGES PASSED FOOTER/OVERFLOW CHECK!")

# Render representative pages across every part + ALL flagged pages
sample_pages = sorted(set([1, 2, 6, 9, 14, 18, 21, 24, 28, 32, 36, 40, 43, 46, 49, 50, 53, 62, 72, 82, 86, 88, 96, 100, 106] + [p for p, _ in flagged]))
for p in sample_pages:
    if p < len(doc):
        pix = doc[p].get_pixmap(dpi=130)
        out = os.path.join(out_dir, f"p{p:03d}.png")
        pix.save(out)
print(f"Rendered {len(sample_pages)} preview PNGs to {out_dir}")
`;
execFileSync('python', ['-c', pyScript, pdfPath, previewDir], { stdio: 'inherit' });
