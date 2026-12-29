// Reusable bottom callout box ("จำไว้" lightbulb, "กฎ" scales, "รู้หรือไม่?" spark)

const ICONS = {
  bulb: `<svg viewBox="0 0 40 40" width="28" height="28" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 25 C11 22 10 18 11 14 C12.5 9.5 16 7 20 7 C24 7 27.5 9.5 29 14 C30 18 29 22 26 25 C24.8 26.2 24 27.5 24 29 H16 C16 27.5 15.2 26.2 14 25 Z" fill="#fef08a"/>
    <line x1="16.5" y1="32" x2="23.5" y2="32"/>
    <line x1="18" y1="35" x2="22" y2="35"/>
    <path d="M17.5 20 L20 15 L22.5 20" stroke-width="1.8"/>
    <line x1="20" y1="2" x2="20" y2="4"/>
    <line x1="6" y1="16" x2="4" y2="16"/>
    <line x1="36" y1="16" x2="34" y2="16"/>
    <line x1="9" y1="7" x2="11" y2="9"/>
    <line x1="31" y1="7" x2="29" y2="9"/>
  </svg>`,
  scale: `<svg viewBox="0 0 40 40" width="28" height="28" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <line x1="20" y1="7" x2="20" y2="33"/>
    <line x1="13" y1="33" x2="27" y2="33"/>
    <line x1="9" y1="13" x2="31" y2="13"/>
    <path d="M9 13 L5 23 H13 Z" fill="#fef08a"/>
    <path d="M31 13 L27 23 H35 Z" fill="#fef08a"/>
    <circle cx="20" cy="13" r="2.2" fill="#1e293b"/>
  </svg>`,
};

export function renderCallout({ type = 'bulb', title = 'จำไว้', html }) {
  return `
    <div class="callout-box">
      <div class="callout-icon">
        ${ICONS[type] || ICONS.bulb}
      </div>
      <div class="callout-body">
        <div class="callout-title">${title}</div>
        <div class="callout-text">${html}</div>
      </div>
    </div>
  `;
}
