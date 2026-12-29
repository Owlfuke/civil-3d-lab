import { renderInteriorPage } from '../components/layout.mjs';

export function renderPage34SoilPhase() {
  const soilSvg = `
  <svg viewBox="0 0 540 278" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1e293b"/>
      </marker>
      <!-- Water ripples pattern -->
      <pattern id="water-pat" width="60" height="18" patternUnits="userSpaceOnUse">
        <rect width="60" height="18" fill="#bae6fd"/>
        <path d="M0 9 Q15 5 30 9 T60 9" fill="none" stroke="#38bdf8" stroke-width="1.3" opacity="0.65"/>
        <path d="M0 16 Q15 12 30 16 T60 16" fill="none" stroke="#7dd3fc" stroke-width="1"/>
      </pattern>
      <!-- Soil grain pebble pattern -->
      <pattern id="soil-pat" width="48" height="44" patternUnits="userSpaceOnUse">
        <rect width="48" height="44" fill="#a98a67"/>
        <ellipse cx="10" cy="10" rx="7" ry="5.5" fill="#c7a982" stroke="#5c4329" stroke-width="1.1"/>
        <ellipse cx="26" cy="9" rx="8" ry="6" fill="#9a7b58" stroke="#5c4329" stroke-width="1.1"/>
        <ellipse cx="42" cy="12" rx="6.5" ry="5" fill="#bfa17b" stroke="#5c4329" stroke-width="1.1"/>
        <ellipse cx="16" cy="23" rx="8.5" ry="6" fill="#b3926d" stroke="#5c4329" stroke-width="1.1"/>
        <ellipse cx="35" cy="24" rx="7.5" ry="5.8" fill="#cbb08c" stroke="#5c4329" stroke-width="1.1"/>
        <ellipse cx="9" cy="36" rx="7.5" ry="5.5" fill="#947452" stroke="#5c4329" stroke-width="1.1"/>
        <ellipse cx="25" cy="37" rx="7" ry="5.5" fill="#c4a680" stroke="#5c4329" stroke-width="1.1"/>
        <ellipse cx="41" cy="36" rx="6.5" ry="5.2" fill="#8b6b4a" stroke="#5c4329" stroke-width="1.1"/>
      </pattern>
    </defs>

    <!-- === THREE PHASE BLOCK CENTER === -->
    <!-- Air layer (top) -->
    <rect x="180" y="18" width="180" height="66" fill="#f8fafc" stroke="#1e293b" stroke-width="1.8"/>
    <circle cx="204" cy="34" r="1.2" fill="#cbd5e1"/><circle cx="242" cy="28" r="1.2" fill="#cbd5e1"/>
    <circle cx="322" cy="36" r="1.2" fill="#cbd5e1"/><circle cx="340" cy="68" r="1.2" fill="#cbd5e1"/>
    <circle cx="212" cy="70" r="1.2" fill="#cbd5e1"/><circle cx="305" cy="72" r="1.2" fill="#cbd5e1"/>
    <text x="270" y="57" text-anchor="middle" font-size="18" font-weight="700" fill="#0e2240">อากาศ</text>

    <!-- Water layer (middle) -->
    <rect x="180" y="84" width="180" height="74" fill="url(#water-pat)" stroke="#1e293b" stroke-width="1.8"/>
    <rect x="242" y="106" width="56" height="30" rx="8" fill="rgba(255,255,255,0.75)"/>
    <text x="270" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#0e2240">น้ำ</text>

    <!-- Soil solids layer (bottom) -->
    <rect x="180" y="158" width="180" height="102" fill="url(#soil-pat)" stroke="#1e293b" stroke-width="1.8"/>
    <rect x="224" y="193" width="92" height="32" rx="8" fill="rgba(255,255,255,0.88)"/>
    <text x="270" y="216" text-anchor="middle" font-size="18" font-weight="700" fill="#0e2240">เม็ดดิน</text>

    <!-- === LEFT SIDE: VOLUMES === -->
    <!-- Horizontal guide ticks -->
    <line x1="78" y1="18" x2="174" y2="18" stroke="#64748b" stroke-width="1"/>
    <line x1="122" y1="84" x2="174" y2="84" stroke="#64748b" stroke-width="1"/>
    <line x1="100" y1="158" x2="174" y2="158" stroke="#64748b" stroke-width="1"/>
    <line x1="78" y1="260" x2="174" y2="260" stroke="#64748b" stroke-width="1"/>

    <!-- Total V -->
    <line x1="88" y1="22" x2="88" y2="256" stroke="#1e293b" stroke-width="1.4" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <text x="74" y="144" text-anchor="end" font-size="14" font-style="italic" font-weight="700" fill="#0e2240">V</text>

    <!-- Vv (voids = Va + Vw) -->
    <line x1="112" y1="22" x2="112" y2="154" stroke="#2563eb" stroke-width="1.4" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <rect x="97" y="76" width="24" height="22" rx="4" fill="#eff6ff"/>
    <text x="109" y="92" text-anchor="middle" font-size="12.5" font-style="italic" font-weight="700" fill="#1d4ed8">Vᵥ</text>

    <!-- Va -->
    <line x1="146" y1="22" x2="146" y2="80" stroke="#1e293b" stroke-width="1.3" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <text x="154" y="55" font-size="13" font-style="italic" font-weight="600" fill="#0e2240">Vₐ</text>

    <!-- Vw -->
    <line x1="146" y1="88" x2="146" y2="154" stroke="#1e293b" stroke-width="1.3" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <text x="154" y="125" font-size="13" font-style="italic" font-weight="600" fill="#0e2240">Vw</text>

    <!-- Vs -->
    <line x1="146" y1="162" x2="146" y2="256" stroke="#1e293b" stroke-width="1.3" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <text x="154" y="213" font-size="13" font-style="italic" font-weight="600" fill="#0e2240">Vs</text>

    <!-- === RIGHT SIDE: WEIGHTS === -->
    <line x1="366" y1="18" x2="462" y2="18" stroke="#64748b" stroke-width="1"/>
    <line x1="366" y1="84" x2="416" y2="84" stroke="#64748b" stroke-width="1"/>
    <line x1="366" y1="158" x2="416" y2="158" stroke="#64748b" stroke-width="1"/>
    <line x1="366" y1="260" x2="462" y2="260" stroke="#64748b" stroke-width="1"/>

    <!-- Wa = 0 -->
    <line x1="392" y1="22" x2="392" y2="80" stroke="#1e293b" stroke-width="1.3" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <rect x="372" y="39" width="60" height="22" rx="4" fill="#ffffff"/>
    <text x="402" y="55" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">Wₐ = 0</text>

    <!-- Ww -->
    <line x1="392" y1="88" x2="392" y2="154" stroke="#1e293b" stroke-width="1.3" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <text x="401" y="125" font-size="13" font-style="italic" font-weight="600" fill="#0e2240">Ww</text>

    <!-- Ws -->
    <line x1="392" y1="162" x2="392" y2="256" stroke="#1e293b" stroke-width="1.3" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <text x="401" y="213" font-size="13" font-style="italic" font-weight="600" fill="#0e2240">Ws</text>

    <!-- Total W -->
    <line x1="452" y1="22" x2="452" y2="256" stroke="#1e293b" stroke-width="1.4" marker-start="url(#s-arr)" marker-end="url(#s-arr)"/>
    <text x="466" y="144" font-size="14" font-style="italic" font-weight="700" fill="#0e2240">W</text>

    <!-- Bottom labels -->
    <text x="118" y="274" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">ฝั่งซ้าย: ปริมาตร (Volume)</text>
    <text x="422" y="274" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">ฝั่งขวา: น้ำหนัก (Weight)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VII',
    sectionName: 'ปฐพีกลศาสตร์และฐานราก',
    badge: 'ปฐพี',
    title: 'ความสัมพันธ์ของมวลดิน',
    subtitle: 'ภาพ 3 เฟสและสูตรชุดเดียวที่เชื่อมโยงโจทย์ปฐพีกลศาสตร์เกือบทุกข้อในห้องสอบ',
    pageNum: '34',
    bodyHtml: `
      <div class="diagram-box">
        ${soilSvg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th style="width:26%;">ค่าพารามิเตอร์</th>
              <th style="width:34%;">นิยาม</th>
              <th style="width:40%;">สูตรที่ใช้บ่อยในห้องสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ความชื้น (w)</td>
              <td>น้ำหนักน้ำ &divide; น้ำหนักเม็ดดินแห้ง</td>
              <td class="col-formula">w = W<span class="sub">w</span> &divide; W<span class="sub">s</span></td>
            </tr>
            <tr>
              <td class="col-key">อัตราส่วนช่องว่าง (e)</td>
              <td>ปริมาตรช่องว่าง &divide; ปริมาตรเม็ดดิน</td>
              <td class="col-formula">e = V<span class="sub">v</span> &divide; V<span class="sub">s</span> &nbsp;&nbsp;|&nbsp;&nbsp; n = e &divide; (1 + e)</td>
            </tr>
            <tr>
              <td class="col-key">ระดับความอิ่มตัว (S)</td>
              <td>ปริมาตรน้ำ &divide; ปริมาตรช่องว่าง</td>
              <td class="col-formula">S &times; e = w &times; G<span class="sub">s</span></td>
            </tr>
            <tr>
              <td class="col-key">หน่วยน้ำหนักรวม (&gamma;)</td>
              <td>น้ำหนักรวม &divide; ปริมาตรรวม</td>
              <td class="col-formula">&gamma; = (G<span class="sub">s</span> + S&middot;e) &times; &gamma;<span class="sub">w</span> &divide; (1 + e)</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยน้ำหนักแห้ง (&gamma;<span class="sub">d</span>)</td>
              <td>น้ำหนักเม็ดดินแห้ง &divide; ปริมาตรรวม</td>
              <td class="col-formula">&gamma;<span class="sub">d</span> = &gamma; &divide; (1 + w) = G<span class="sub">s</span>&gamma;<span class="sub">w</span> &divide; (1 + e)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · สูตรทองคำ Se = wGs',
      html: '<strong>ตัวอย่าง:</strong> ดินอิ่มตัว (<strong>S = 1</strong>) มีความชื้น w = 25% และความถ่วงจำเพาะ G<span class="sub">s</span> = 2.68<br/>แทนค่าได้ทันที <strong>e = 0.25 &times; 2.68 = 0.67</strong> และหาความพรุนได้ต่อ <strong>n = 0.67 &divide; 1.67 = 40.1%</strong> (ใช้ &gamma;<span class="sub">w</span> = 9.81 kN/ม.<span class="sup">3</span> หรือ 1 ตัน/ม.<span class="sup">3</span>)',
    },
  });
}
