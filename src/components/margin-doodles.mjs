// 12 crisp fine-line vector civil engineering margin illustrations
// Left 6: Hard Hat, Vernier Caliper, Set Square, Bolt & Nut, Deformed Rebars, Plate Compactor
// Right 6: Wide-Flange I-Beam, Measuring Tape, Total Station, Wrench, Concrete Mixer Truck, Brick Trowel

const STROKE = '#64748b';

export const LEFT_DOODLES = [
  // 1. Safety Hard Hat
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 38 C12 22 20 14 32 14 C44 14 52 22 52 38" />
    <path d="M27 14 L29 36 M37 14 L35 36" />
    <path d="M8 38 C8 36 12 36 32 36 C52 36 56 36 56 38 C56 42 48 45 32 45 C16 45 8 42 8 38 Z" />
    <path d="M16 42 C22 44 42 44 48 42" stroke-dasharray="2 2"/>
  </svg>`,
  // 2. Vernier Caliper
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <g transform="rotate(-35 32 32)">
      <rect x="6" y="28" width="52" height="7" rx="1"/>
      <path d="M10 28 L10 18 L15 24 L15 28"/>
      <path d="M10 35 L10 49 L16 44 L16 35"/>
      <rect x="22" y="25" width="12" height="13" rx="1"/>
      <path d="M22 25 L22 18 L27 24 L27 25"/>
      <path d="M22 38 L22 49 L28 44 L28 38"/>
      <path d="M38 28 v3 M42 28 v3 M46 28 v3 M50 28 v3 M54 28 v3"/>
    </g>
  </svg>`,
  // 3. Drafting Set Square
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="12,10 12,54 54,54"/>
    <polygon points="19,25 19,47 41,47"/>
    <path d="M12 18 h3 M12 24 h2 M12 30 h3 M12 36 h2 M12 42 h3 M12 48 h2"/>
    <path d="M20 54 v-3 M26 54 v-2 M32 54 v-3 M38 54 v-2 M44 54 v-3"/>
  </svg>`,
  // 4. Hex Bolt & Nut
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <polygon points="22,12 32,8 42,12 42,20 32,24 22,20"/>
    <path d="M22 12 L32 16 L42 12 M32 16 L32 24"/>
    <path d="M27 22 L27 46 C27 49 37 49 37 46 L37 22"/>
    <path d="M27 28 L37 26 M27 33 L37 31 M27 38 L37 36 M27 43 L37 41"/>
    <polygon points="34,43 44,39 54,43 54,51 44,55 34,51"/>
    <ellipse cx="44" cy="45" rx="4" ry="2.2"/>
  </svg>`,
  // 5. Deformed Steel Rebars
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <g transform="rotate(-28 32 32)">
      <rect x="6" y="18" width="50" height="7" rx="3"/>
      <path d="M12 18 L15 25 M18 18 L21 25 M24 18 L27 25 M30 18 L33 25 M36 18 L39 25 M42 18 L45 25 M48 18 L51 25"/>
      <rect x="10" y="30" width="50" height="7" rx="3"/>
      <path d="M16 30 L19 37 M22 30 L25 37 M28 30 L31 37 M34 30 L37 37 M40 30 L43 37 M46 30 L49 37"/>
      <rect x="6" y="42" width="46" height="6.5" rx="3"/>
      <path d="M12 42 L15 48.5 M20 42 L23 48.5 M28 42 L31 48.5 M36 42 L39 48.5 M44 42 L47 48.5"/>
    </g>
  </svg>`,
  // 6. Plate Compactor
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 48 L52 48 L56 44 L48 44 L48 34 L22 34 L18 44 L12 44 Z"/>
    <rect x="26" y="24" width="16" height="10" rx="2"/>
    <path d="M22 34 L12 14 L20 12 L28 24"/>
    <circle cx="24" cy="48" r="4"/>
    <path d="M30 28 h8 M20 40 h24"/>
  </svg>`,
];

export const RIGHT_DOODLES = [
  // 1. Wide-Flange I-Beam (Isometric)
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 26 L36 12 L52 18 L30 32 Z"/>
    <path d="M14 26 L14 31 L20 33 L20 45 L14 43 L14 48 L30 54 L30 49 L25 47 L25 35 L30 37 L30 32"/>
    <path d="M30 54 L52 40 L52 35 L46 33 L46 21 L52 23 L52 18"/>
    <path d="M25 47 L46 33 M25 35 L46 21"/>
  </svg>`,
  // 2. Measuring Tape
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="12" y="14" width="32" height="30" rx="10"/>
    <circle cx="28" cy="29" r="7"/>
    <path d="M36 44 L54 44 L54 49 L34 49"/>
    <path d="M54 44 L54 51 L51 51"/>
    <path d="M40 44 v2.5 M44 44 v2.5 M48 44 v2.5"/>
    <path d="M24 14 L24 10 L32 10 L32 14"/>
  </svg>`,
  // 3. Total Station on Tripod
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="23" y="10" width="18" height="18" rx="3"/>
    <circle cx="32" cy="19" r="5"/>
    <path d="M21 28 h22 L40 33 H24 Z"/>
    <path d="M27 33 L15 58 M32 33 L32 58 M37 33 L49 58"/>
    <path d="M28 10 v-3 h8 v3"/>
  </svg>`,
  // 4. Open-End Wrench
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <g transform="rotate(-42 32 32)">
      <path d="M18 28 L46 28 C48 24 53 23 56 26 L51 30 L51 34 L56 38 C53 41 48 40 46 36 L18 36 C16 40 11 41 8 38 L13 34 L13 30 L8 26 C11 23 16 24 18 28 Z"/>
      <line x1="22" y1="32" x2="42" y2="32"/>
    </g>
  </svg>`,
  // 5. Concrete Mixer Truck
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 42 H54 V34 L46 24 H38 V42"/>
    <path d="M10 34 C12 22 24 18 34 22 L36 36 L14 38 Z"/>
    <path d="M16 25 L20 37 M25 22 L28 36"/>
    <rect x="41" y="27" width="7" height="6" rx="1"/>
    <circle cx="17" cy="45" r="4.5"/>
    <circle cx="29" cy="45" r="4.5"/>
    <circle cx="46" cy="45" r="4.5"/>
  </svg>`,
  // 6. Brick Trowel
  `<svg viewBox="0 0 64 64" fill="none" stroke="${STROKE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 48 L24 22 L42 34 L14 48 Z"/>
    <path d="M33 28 L42 21 L46 24"/>
    <rect x="44" y="13" width="12" height="6" rx="2.5" transform="rotate(-38 50 16)"/>
  </svg>`,
];

export function renderMarginDoodles() {
  return `
    <div class="margin-doodles left" aria-hidden="true">
      ${LEFT_DOODLES.join('\n')}
    </div>
    <div class="margin-doodles right" aria-hidden="true">
      ${RIGHT_DOODLES.join('\n')}
    </div>
  `;
}
