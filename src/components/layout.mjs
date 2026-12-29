import { renderMarginDoodles } from './margin-doodles.mjs';
import { renderCallout } from './callout.mjs';

export function renderInteriorPage({
  sectionRoman,
  sectionName,
  badge,
  title,
  subtitle,
  pageNum,
  bodyHtml,
  callout,
}) {
  return `
  <section class="book-page" data-page="${pageNum}">
    ${renderMarginDoodles()}
    <header class="page-header">
      <div class="page-section-label">${sectionRoman} &bull; ${sectionName}</div>
      <div class="page-section-pill">${badge}</div>
    </header>

    <div class="page-content">
      <div class="page-title-block">
        <h1 class="page-title">${title}</h1>
        ${subtitle ? `<p class="page-subtitle">${subtitle}</p>` : ''}
      </div>
      <div class="page-main">
        ${bodyHtml}
      </div>
    </div>

    <footer class="page-footer">
      ${callout ? renderCallout(callout) : ''}
      <div class="page-number">${pageNum}</div>
    </footer>
  </section>
  `;
}
