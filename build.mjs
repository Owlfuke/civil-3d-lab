import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { BOOK_CONFIG } from './src/book-config.mjs';
import { renderCoverPage } from './src/pages/p00-cover.mjs';
import { renderTocPage } from './src/pages/p01-toc.mjs';
import { renderPage03License } from './src/pages/p03-license.mjs';
import { renderPage12Fbd } from './src/pages/p12-fbd.mjs';
import { renderPage19BeamFormulas } from './src/pages/p19-beam-formulas.mjs';
import { renderPage29RcBeam } from './src/pages/p29-rc-beam.mjs';
import { renderPage34SoilPhase } from './src/pages/p34-soil-phase.mjs';
import { renderPage41Cpm } from './src/pages/p41-cpm.mjs';

import { renderBatchP1_2 } from './src/pages/batch-p1-2.mjs';
import { renderBatchP3_4 } from './src/pages/batch-p3-4.mjs';
import { renderBatchP5_6 } from './src/pages/batch-p5-6.mjs';
import { renderBatchP7_8_Rev } from './src/pages/batch-p7-8-rev.mjs';
import { renderBatchDeepAB } from './src/pages/batch-deep-ab.mjs';
import { renderBatchDeepCD } from './src/pages/batch-deep-cd.mjs';
import { renderBatchDeepEF } from './src/pages/batch-deep-ef.mjs';
import { renderBatchDeepGH } from './src/pages/batch-deep-gh.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function imageToDataUri(relPath) {
  const fullPath = path.join(__dirname, relPath);
  const ext = path.extname(fullPath).toLowerCase().replace('.', '');
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`;
  const b64 = fs.readFileSync(fullPath).toString('base64');
  return `data:${mime};base64,${b64}`;
}

const css = fs.readFileSync(path.join(__dirname, 'src/styles/book.css'), 'utf8');
const coverImg = imageToDataUri('assets/images/cover-engineer.jpg');
const siteImg = imageToDataUri('assets/images/page03-site-engineer.jpg');

// Assemble all interior pages 1..106 in a map
const pageMap = {
  1: renderTocPage(),
  3: renderPage03License(siteImg),
  12: renderPage12Fbd(),
  19: renderPage19BeamFormulas(),
  29: renderPage29RcBeam(),
  34: renderPage34SoilPhase(),
  41: renderPage41Cpm(),
  ...renderBatchP1_2(),
  ...renderBatchP3_4(),
  ...renderBatchP5_6(),
  ...renderBatchP7_8_Rev(),
  ...renderBatchDeepAB(),
  ...renderBatchDeepCD(),
  ...renderBatchDeepEF(),
  ...renderBatchDeepGH(),
};

// Verify every single page from 1 to 106 exists
const missing = [];
const orderedPages = [renderCoverPage(coverImg)];
for (let p = 1; p <= 106; p++) {
  if (!pageMap[p]) {
    missing.push(p);
  } else {
    orderedPages.push(pageMap[p]);
  }
}

if (missing.length > 0) {
  console.error(`ERROR: Missing pages: ${missing.join(', ')}`);
  process.exit(1);
}

const html = `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${BOOK_CONFIG.titleLine1} ${BOOK_CONFIG.titleLine2} — ${BOOK_CONFIG.edition}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=Kanit:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <style>
${css}
  </style>
</head>
<body>
  <div class="preview-toolbar">
    <div class="brand">
      <span>${BOOK_CONFIG.titleLine1} ${BOOK_CONFIG.titleLine2}</span>
      <span class="badge-proto">ฉบับสมบูรณ์ · ปก + 106 หน้า (ครบ 105 เรื่อง)</span>
    </div>
    <button class="btn-print" onclick="window.print()">พิมพ์ / บันทึกเป็น PDF (A4)</button>
  </div>

  <main class="book-container">
    ${orderedPages.join('\n')}
  </main>
</body>
</html>`;

const outPath = path.join(__dirname, 'output/kor-wor-yotha-complete-106p.html');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Built COMPLETE book (${orderedPages.length} sheets: Cover + pp. 1-106) -> ${outPath}`);
