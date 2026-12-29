import { BOOK_CONFIG } from '../book-config.mjs';

const ORBIT_ICONS = [
  // Top-left: Calculator / Formula
  {
    pos: 'top: 4mm; left: 4mm;',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="#0e2240" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="10" y="6" width="28" height="36" rx="4" fill="#eff6ff"/>
      <rect x="15" y="11" width="18" height="8" rx="1.5" fill="#ffffff"/>
      <circle cx="17" cy="26" r="1.8" fill="#0e2240"/><circle cx="24" cy="26" r="1.8" fill="#0e2240"/><circle cx="31" cy="26" r="1.8" fill="#0e2240"/>
      <circle cx="17" cy="33" r="1.8" fill="#0e2240"/><circle cx="24" cy="33" r="1.8" fill="#0e2240"/><rect x="29" y="31" width="4" height="5" rx="1" fill="#2563eb" stroke="none"/>
    </svg>`,
  },
  // Middle-left: I-Beam
  {
    pos: 'top: 48mm; left: 0mm;',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="#0e2240" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 12 H36 V17 H27 V31 H36 V36 H12 V31 H21 V17 H12 Z" fill="#dbeafe"/>
    </svg>`,
  },
  // Bottom-left: Soil Layers
  {
    pos: 'bottom: 6mm; left: 5mm;',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="#0e2240" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="8" y="10" width="32" height="28" rx="4" fill="#ffffff"/>
      <path d="M8 20 Q16 17 24 20 T40 20 V29 H8 Z" fill="#bfdbfe"/>
      <path d="M8 29 H40 V35 A3 3 0 0 1 37 38 H11 A3 3 0 0 1 8 35 Z" fill="#d6b896"/>
      <circle cx="15" cy="33.5" r="1.4" fill="#0e2240"/><circle cx="23" cy="34" r="1.6" fill="#0e2240"/><circle cx="32" cy="33" r="1.4" fill="#0e2240"/>
    </svg>`,
  },
  // Top-right: Blueprint & Pencil
  {
    pos: 'top: 4mm; right: 4mm;',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="#0e2240" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 34 L32 12 L38 18 L16 40 L9 41 Z" fill="#fef9c3"/>
      <line x1="27" y1="17" x2="33" y2="23"/>
    </svg>`,
  },
  // Middle-right: Rebar & Stirrup Section
  {
    pos: 'top: 48mm; right: 0mm;',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="#0e2240" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="11" y="10" width="26" height="28" rx="4" fill="#f1f5f9"/>
      <rect x="15" y="14" width="18" height="20" rx="2" stroke="#2563eb" stroke-width="1.8"/>
      <circle cx="18" cy="17" r="2.2" fill="#0e2240"/><circle cx="30" cy="17" r="2.2" fill="#0e2240"/>
      <circle cx="18" cy="31" r="2.4" fill="#0e2240"/><circle cx="24" cy="31" r="2.4" fill="#0e2240"/><circle cx="30" cy="31" r="2.4" fill="#0e2240"/>
    </svg>`,
  },
  // Bottom-right: Ruler & Set Square
  {
    pos: 'bottom: 6mm; right: 5mm;',
    svg: `<svg viewBox="0 0 48 48" fill="none" stroke="#0e2240" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="10,10 10,38 38,38" fill="#ecfdf5"/>
      <polygon points="16,22 16,32 26,32" fill="#ffffff"/>
      <line x1="10" y1="18" x2="13" y2="18"/><line x1="10" y1="26" x2="13" y2="26"/>
      <line x1="22" y1="38" x2="22" y2="35"/><line x1="30" y1="38" x2="30" y2="35"/>
    </svg>`,
  },
];

export function renderCoverPage(coverImgDataUri) {
  return `
  <section class="book-page cover-page" data-page="cover">
    <div class="cover-frame">
      <!-- Subtle decorative dot grids -->
      <svg class="cover-corner-dots" style="top: 10mm; left: 10mm;" viewBox="0 0 36 36" fill="#94a3b8">
        <circle cx="4" cy="4" r="2"/><circle cx="14" cy="4" r="2"/><circle cx="24" cy="4" r="2"/>
        <circle cx="4" cy="14" r="2"/><circle cx="14" cy="14" r="2"/><circle cx="24" cy="14" r="2"/>
        <circle cx="4" cy="24" r="2"/><circle cx="14" cy="24" r="2"/><circle cx="24" cy="24" r="2"/>
      </svg>
      <svg class="cover-corner-dots" style="top: 10mm; right: 10mm;" viewBox="0 0 36 36" fill="#94a3b8">
        <circle cx="12" cy="4" r="2"/><circle cx="22" cy="4" r="2"/><circle cx="32" cy="4" r="2"/>
        <circle cx="12" cy="14" r="2"/><circle cx="22" cy="14" r="2"/><circle cx="32" cy="14" r="2"/>
        <circle cx="12" cy="24" r="2"/><circle cx="22" cy="24" r="2"/><circle cx="32" cy="24" r="2"/>
      </svg>

      <div class="cover-series">${BOOK_CONFIG.seriesName}</div>

      <div class="cover-titles">
        <div class="cover-title-main">${BOOK_CONFIG.titleLine1}</div>
        <div class="cover-title-sub">${BOOK_CONFIG.titleLine2}</div>
        <p class="cover-tagline">${BOOK_CONFIG.subtitle}</p>
      </div>

      <div class="cover-hero-stage">
        <img class="cover-hero-img" src="${coverImgDataUri}" alt="วิศวกรโยธา" />
        ${ORBIT_ICONS.map(
          (item) => `
          <div class="cover-orbit-badge" style="${item.pos}">
            ${item.svg}
          </div>
        `
        ).join('')}
      </div>

      <div class="cover-bottom-area">
        <div class="cover-pills">
          ${BOOK_CONFIG.coverPills
            .map(
              (p) =>
                `<span class="cover-pill" style="background:${p.bg}; color:${p.color};">${p.label}</span>`
            )
            .join('')}
        </div>

        <div class="cover-meta-strip">
          <span>ครบ 8 ส่วนหลัก + ทบทวน + บทเจาะลึก 56 หน้า (รวม ${BOOK_CONFIG.totalPages} หน้า)</span>
          <span>อ้างอิง พ.ร.บ.วิศวกร · วสท. · มยผ. · ${BOOK_CONFIG.year}</span>
        </div>
      </div>
    </div>
  </section>
  `;
}
