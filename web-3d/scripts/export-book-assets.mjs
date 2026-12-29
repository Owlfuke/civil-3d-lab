import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(__dirname, '..');
const bookRoot = path.resolve(webRoot, '..');

// Import the full 106-page book modules directly from parent project
import { BOOK_CONFIG, TABLE_OF_CONTENTS } from '../../src/book-config.mjs';
import { renderCoverPage } from '../../src/pages/p00-cover.mjs';
import { renderTocPage } from '../../src/pages/p01-toc.mjs';
import { renderPage03License } from '../../src/pages/p03-license.mjs';
import { renderPage12Fbd } from '../../src/pages/p12-fbd.mjs';
import { renderPage19BeamFormulas } from '../../src/pages/p19-beam-formulas.mjs';
import { renderPage29RcBeam } from '../../src/pages/p29-rc-beam.mjs';
import { renderPage34SoilPhase } from '../../src/pages/p34-soil-phase.mjs';
import { renderPage41Cpm } from '../../src/pages/p41-cpm.mjs';
import { renderBatchP1_2 } from '../../src/pages/batch-p1-2.mjs';
import { renderBatchP3_4 } from '../../src/pages/batch-p3-4.mjs';
import { renderBatchP5_6 } from '../../src/pages/batch-p5-6.mjs';
import { renderBatchP7_8_Rev } from '../../src/pages/batch-p7-8-rev.mjs';
import { renderBatchDeepAB } from '../../src/pages/batch-deep-ab.mjs';
import { renderBatchDeepCD } from '../../src/pages/batch-deep-cd.mjs';
import { renderBatchDeepEF } from '../../src/pages/batch-deep-ef.mjs';
import { renderBatchDeepGH } from '../../src/pages/batch-deep-gh.mjs';

// Copy cover & site images to public/images so pages stay lightweight (not repeated base64)
const pubImgDir = path.join(webRoot, 'public/images');
const pubPagesDir = path.join(webRoot, 'public/pages');
fs.mkdirSync(pubImgDir, { recursive: true });
fs.mkdirSync(pubPagesDir, { recursive: true });

fs.copyFileSync(
  path.join(bookRoot, 'assets/images/cover-engineer.jpg'),
  path.join(pubImgDir, 'cover-engineer.jpg')
);
fs.copyFileSync(
  path.join(bookRoot, 'assets/images/page03-site-engineer.jpg'),
  path.join(pubImgDir, 'page03-site-engineer.jpg')
);

// Copy book CSS to src/styles/book-pages.css (stripping global html/body background so it scopes cleanly inside reader)
const rawBookCss = fs.readFileSync(path.join(bookRoot, 'src/styles/book.css'), 'utf8');
const scopedBookCss = rawBookCss
  .replace(/html,\s*body\s*\{[\s\S]*?\}/m, '')
  .replace(/\*\s*\{[\s\S]*?\}/m, '.book-page, .book-page * { box-sizing: border-box; }');
fs.mkdirSync(path.join(webRoot, 'src/styles'), { recursive: true });
fs.writeFileSync(path.join(webRoot, 'src/styles/book-pages.css'), scopedBookCss, 'utf8');

// Assemble all 107 sheets (0 = cover, 1..106 = interior)
const pageMap = {
  0: renderCoverPage('./images/cover-engineer.jpg'),
  1: renderTocPage(),
  3: renderPage03License('./images/page03-site-engineer.jpg'),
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

// Map book pages to relevant 3D interactive labs
const PAGE_TO_LAB = {
  12: 'beam', 13: 'beam', 18: 'beam', 19: 'beam', 20: 'beam', 23: 'beam', 24: 'beam', 80: 'beam', 82: 'beam', 84: 'beam', 85: 'beam',
  14: 'truss', 22: 'truss', 66: 'truss', 79: 'truss',
  27: 'rc-beam', 28: 'rc-beam', 29: 'rc-beam', 30: 'rc-beam', 86: 'rc-beam', 87: 'rc-beam', 91: 'rc-beam',
  21: 'column-footing', 31: 'column-footing', 32: 'column-footing', 88: 'column-footing', 97: 'column-footing',
  34: 'soil', 35: 'soil', 36: 'soil', 37: 'soil', 38: 'soil', 39: 'soil', 40: 'soil', 93: 'soil', 94: 'soil', 96: 'soil', 98: 'soil',
  25: 'building', 33: 'building', 89: 'building', 90: 'building', 92: 'building', 106: 'building',
};

// Extract clean metadata for every page (title, subtitle, section, badge, labId)
const pageIndex = [];
for (let p = 0; p <= 106; p++) {
  const html = pageMap[p];
  if (!html) {
    throw new Error(`Missing page ${p}`);
  }
  const fname = `p${String(p).padStart(3, '0')}.html`;
  fs.writeFileSync(path.join(pubPagesDir, fname), html, 'utf8');

  if (p === 0) {
    pageIndex.push({
      page: 0,
      title: `${BOOK_CONFIG.titleLine1} ${BOOK_CONFIG.titleLine2}`,
      subtitle: 'หน้าปกหนังสือ',
      section: 'ปก',
      badge: 'หน้าปก',
      labId: 'building',
    });
  } else {
    const titleMatch = html.match(/<h1 class="page-title">([\s\S]*?)<\/h1>/);
    const subMatch = html.match(/<p class="page-subtitle">([\s\S]*?)<\/p>/);
    const secMatch = html.match(/<div class="page-section-label">([\s\S]*?)<\/div>/);
    const badgeMatch = html.match(/<div class="page-section-pill">([\s\S]*?)<\/div>/);
    const stripTags = (s) => (s ? s.replace(/<[^>]+>/g, '').replace(/&bull;/g, '·').replace(/&nbsp;/g, ' ').trim() : '');
    pageIndex.push({
      page: p,
      title: stripTags(titleMatch?.[1]) || `หน้า ${p}`,
      subtitle: stripTags(subMatch?.[1]) || '',
      section: stripTags(secMatch?.[1]) || '',
      badge: stripTags(badgeMatch?.[1]) || '',
      labId: PAGE_TO_LAB[p] || null,
    });
  }
}

const dataOut = `// Auto-generated from the 106-page book source
export const BOOK_META = ${JSON.stringify(BOOK_CONFIG, null, 2)};
export const TOC_SECTIONS = ${JSON.stringify(TABLE_OF_CONTENTS, null, 2)};
export const PAGE_INDEX = ${JSON.stringify(pageIndex, null, 2)};
`;
fs.writeFileSync(path.join(webRoot, 'src/data/book-index.js'), dataOut, 'utf8');
console.log(`Synced ${pageIndex.length} pages -> public/pages/ and src/data/book-index.js`);
