import { renderInteriorPage } from '../components/layout.mjs';

// ============================================================
// PART VII (pp. 35–40): ปฐพีกลศาสตร์และฐานราก
// PART VIII (pp. 42–45): บริหารงานก่อสร้าง
// REVIEW & MASTER REFERENCE (pp. 46–50): คำถามและการทบทวน
// ============================================================

function renderPage35SoilClass() {
  const svg = `
  <svg viewBox="0 0 600 264" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p35-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <pattern id="p35-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#fef3c7"/>
        <line x1="0" y1="0" x2="0" y2="6" stroke="#d97706" stroke-width="1.2"/>
      </pattern>
    </defs>

    <!-- Outer frame -->
    <rect x="4" y="4" width="592" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>

    <!-- ===== TOP PANEL: ATTERBERG STATE BAR ===== -->
    <text x="20" y="22" font-size="11" font-weight="700" fill="#0e2240">1. สถานะของดินเม็ดละเอียดตามความชื้น (Atterberg Limits)</text>
    <text x="580" y="22" text-anchor="end" font-size="9.5" font-weight="600" fill="#2563eb">ความชื้น w เพิ่มขึ้น &rarr;</text>

    <!-- 4 State segments: x=24..576 (total 552) -->
    <rect x="24" y="30" width="122" height="28" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.3"/>
    <text x="85" y="48" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e293b">ของแข็ง (Solid)</text>

    <rect x="146" y="30" width="126" height="28" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    <text x="209" y="48" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">กึ่งแข็ง (Semi-Solid)</text>

    <rect x="272" y="30" width="168" height="28" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="356" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">พลาสติก (Plastic)</text>

    <rect x="440" y="30" width="136" height="28" rx="4" fill="#cffafe" stroke="#0891b2" stroke-width="1.3"/>
    <text x="508" y="48" text-anchor="middle" font-size="10.2" font-weight="700" fill="#155e75">ของเหลว (Liquid)</text>

    <!-- Boundary Vertical Ticks: SL, PL, LL -->
    <line x1="146" y1="27" x2="146" y2="66" stroke="#0e2240" stroke-width="2"/>
    <circle cx="146" cy="58" r="3.2" fill="#0e2240"/>
    <text x="146" y="77" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0e2240">SL</text>

    <line x1="272" y1="27" x2="272" y2="66" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="272" cy="58" r="3.5" fill="#dc2626"/>
    <text x="272" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">PL</text>

    <line x1="440" y1="27" x2="440" y2="66" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="440" cy="58" r="3.5" fill="#dc2626"/>
    <text x="440" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">LL</text>

    <!-- PI bracket between PL and LL -->
    <line x1="278" y1="73" x2="434" y2="73" stroke="#1d4ed8" stroke-width="1.6" marker-start="url(#p35-arr)" marker-end="url(#p35-arr)"/>
    <rect x="313" y="63" width="86" height="17" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
    <text x="356" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">PI = LL &minus; PL</text>

    <!-- LI note on right -->
    <text x="576" y="75" text-anchor="end" font-size="9" font-weight="600" fill="#475569">LI = (w &minus; PL) / PI</text>

    <!-- Divider -->
    <line x1="16" y1="88" x2="584" y2="88" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 3"/>

    <!-- ===== BOTTOM PANEL: CASAGRANDE PLASTICITY CHART ===== -->
    <text x="20" y="105" font-size="11" font-weight="700" fill="#0e2240">2. แผนภูมิความเหนียวของคาซากรองเด (Casagrande Plasticity Chart)</text>

    <!-- Chart coordinate mapping:
         x: LL 0..100 -> 66..416 (scale 3.5 px per unit)
         y: PI 0..60  -> 238..118 (scale 2.0 px per unit) -->
    <rect x="66" y="118" width="350" height="120" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>

    <!-- Shaded Regions -->
    <!-- CL region (above A-line, LL < 50, PI > 7) -->
    <!-- A-line at LL=29.59 -> PI=7; LL=50 -> PI=21.9; LL=100 -> PI=58.4 -->
    <!-- CL polygon: (x=101,y=224) [LL=10,PI=7] -> (169.6,224) [LL=29.6,PI=7] -> (241,194.2) [LL=50,PI=21.9] -> (241,118) -> (135,118) -->
    <polygon points="101,224 169.6,224 241,194.2 241,118 164,118" fill="#dbeafe" opacity="0.65"/>
    <!-- CH region (above A-line, LL >= 50) -->
    <polygon points="241,194.2 416,121.2 416,118 241,118" fill="#bfdbfe" opacity="0.72"/>
    <!-- ML/OL region (below A-line, LL < 50) -->
    <polygon points="66,238 241,238 241,194.2 155,230 136,238" fill="#ecfdf5" opacity="0.7"/>
    <!-- MH/OH region (below A-line, LL >= 50) -->
    <polygon points="241,238 416,238 416,121.2 241,194.2" fill="#d1fae5" opacity="0.7"/>
    <!-- CL-ML strip (PI 4..7, LL 10..29.6) -->
    <polygon points="101,230 155,230 169.6,224 101,224" fill="url(#p35-hatch)" stroke="#d97706" stroke-width="1"/>

    <!-- Grid lines -->
    <g stroke="#e2e8f0" stroke-width="0.8">
      <line x1="66" y1="218" x2="416" y2="218"/>
      <line x1="66" y1="198" x2="416" y2="198"/>
      <line x1="66" y1="178" x2="416" y2="178"/>
      <line x1="66" y1="158" x2="416" y2="158"/>
      <line x1="66" y1="138" x2="416" y2="138"/>
      <line x1="136" y1="118" x2="136" y2="238"/>
      <line x1="206" y1="118" x2="206" y2="238"/>
      <line x1="311" y1="118" x2="311" y2="238"/>
      <line x1="381" y1="118" x2="381" y2="238"/>
    </g>

    <!-- Vertical Divider LL = 50 (x = 66 + 50*3.5 = 241) -->
    <line x1="241" y1="118" x2="241" y2="238" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
    <rect x="219" y="109" width="44" height="14" rx="4" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="241" y="119" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b91c1c">LL = 50</text>

    <!-- U-Line dashed: PI = 0.9(LL - 8) -> (LL=8,PI=0)=(94,238) to (LL=74.7,PI=60)=(327.4,118) -->
    <line x1="110" y1="230" x2="327" y2="118" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
    <text x="275" y="132" font-size="8.2" font-weight="600" fill="#64748b" transform="rotate(-27 275 132)">U-Line</text>

    <!-- A-Line solid: PI = 0.73(LL - 20) -> (LL=25.5,PI=4)=(155,230) to (LL=100,PI=58.4)=(416,121.2) -->
    <line x1="155" y1="230" x2="416" y2="121.2" stroke="#0e2240" stroke-width="2.2"/>
    <text x="328" y="166" font-size="9.2" font-weight="700" fill="#0e2240" transform="rotate(-22.5 328 166)">A-Line: PI = 0.73(LL&minus;20)</text>

    <!-- Axes -->
    <line x1="66" y1="115" x2="66" y2="238" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="66" y1="238" x2="420" y2="238" stroke="#0e2240" stroke-width="1.6"/>

    <!-- Zone Labels -->
    <text x="200" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">CL</text>
    <text x="200" y="180" text-anchor="middle" font-size="8" fill="#1e40af">ดินเหนียวต่ำ</text>

    <text x="330" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">CH</text>
    <text x="330" y="155" text-anchor="middle" font-size="8" fill="#1e3a8a">ดินเหนียวสูง</text>

    <text x="195" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">ML / OL</text>
    <text x="345" y="212" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">MH / OH</text>
    <text x="345" y="224" text-anchor="middle" font-size="8" fill="#065f46">ดินตะกอน / อินทรีย์สูง</text>

    <text x="128" y="221" text-anchor="middle" font-size="7.8" font-weight="700" fill="#92400e">CL-ML</text>

    <!-- Axis Ticks & Labels -->
    <g font-size="8.5" fill="#475569" text-anchor="middle">
      <text x="66" y="249">0</text>
      <text x="136" y="249">20</text>
      <text x="206" y="249">40</text>
      <text x="241" y="249" font-weight="700" fill="#dc2626">50</text>
      <text x="311" y="249">70</text>
      <text x="416" y="249">100</text>
      <text x="241" y="258" font-size="9" font-weight="700" fill="#0e2240">Liquid Limit, LL (%)</text>
    </g>
    <g font-size="8.5" fill="#475569" text-anchor="end">
      <text x="61" y="241">0</text>
      <text x="61" y="201">20</text>
      <text x="61" y="161">40</text>
      <text x="61" y="122">60</text>
    </g>
    <text x="34" y="178" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240" transform="rotate(-90 34 178)">PI (%)</text>

    <!-- Right Quick Key Box -->
    <rect x="430" y="118" width="154" height="120" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="507" y="135" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0e2240">รหัสสัญลักษณ์ USCS</text>
    <line x1="440" y1="141" x2="574" y2="141" stroke="#e2e8f0"/>
    <g font-size="8.7" fill="#334155">
      <text x="440" y="155"><tspan font-weight="700" fill="#0e2240">G</tspan> = กรวด · <tspan font-weight="700" fill="#0e2240">S</tspan> = ทราย</text>
      <text x="440" y="171"><tspan font-weight="700" fill="#1d4ed8">C</tspan> = ดินเหนียว (เหนือ A-Line)</text>
      <text x="440" y="187"><tspan font-weight="700" fill="#059669">M</tspan> = ดินตะกอน (ใต้ A-Line)</text>
      <text x="440" y="203"><tspan font-weight="700" fill="#dc2626">L</tspan> = พลาสติกต่ำ (LL &lt; 50)</text>
      <text x="440" y="219"><tspan font-weight="700" fill="#dc2626">H</tspan> = พลาสติกสูง (LL &ge; 50)</text>
      <text x="440" y="233"><tspan font-weight="700" fill="#92400e">W</tspan> = คละดี · <tspan font-weight="700" fill="#92400e">P</tspan> = คละไม่ดี</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VII',
    sectionName: 'ปฐพีกลศาสตร์และฐานราก',
    badge: 'ปฐพี',
    title: 'จำแนกดินและขีดจำกัดอัตเตอร์เบิร์ก',
    subtitle: 'ขีดจำกัดความชื้นของดินเม็ดละเอียด แผนภูมิความเหนียว และเกณฑ์จำแนกดินระบบ USCS',
    pageNum: '35',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">เกณฑ์จำแนก USCS</th>
              <th style="width:36%;">เงื่อนไข / สูตรตรวจสอบ</th>
              <th style="width:40%;">การแบ่งกลุ่มดินที่ต้องจำ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ตะแกรง #200 (0.075 มม.)</td>
              <td class="col-formula">แบ่งหยาบ / ละเอียดที่ 50%</td>
              <td>ค้าง &gt; 50% = <strong>ดินเม็ดหยาบ (G, S)</strong> · ผ่าน &ge; 50% = <strong>ดินเม็ดละเอียด (M, C, O)</strong></td>
            </tr>
            <tr>
              <td class="col-key">ตะแกรง #4 (4.75 มม.)</td>
              <td class="col-formula">แบ่งกรวด / ทรายของส่วนหยาบ</td>
              <td>ส่วนหยาบค้าง #4 &gt; 50% = <strong>กรวด (G)</strong> · ผ่าน #4 &ge; 50% = <strong>ทราย (S)</strong></td>
            </tr>
            <tr>
              <td class="col-key">ค่าคละขนาด C<span class="sub">u</span> และ C<span class="sub">c</span></td>
              <td class="col-formula">C<span class="sub">u</span> = D<span class="sub">60</span>/D<span class="sub">10</span> &nbsp;|&nbsp; C<span class="sub">c</span> = D<span class="sub">30</span><span class="sup">2</span>/(D<span class="sub">60</span>D<span class="sub">10</span>)</td>
              <td><strong>GW:</strong> C<span class="sub">u</span> &ge; 4 และ 1 &le; C<span class="sub">c</span> &le; 3 &nbsp;|&nbsp; <strong>SW:</strong> C<span class="sub">u</span> &ge; 6 และ 1 &le; C<span class="sub">c</span> &le; 3</td>
            </tr>
            <tr>
              <td class="col-key">สัดส่วนเม็ดละเอียดในดินหยาบ</td>
              <td class="col-formula">&lt; 5% | 5&ndash;12% | &gt; 12%</td>
              <td>&lt;5% ใช้ W/P · 5&ndash;12% ใช้สัญลักษณ์คู่ (เช่น SW-SM) · &gt;12% ใช้ M/C</td>
            </tr>
            <tr>
              <td class="col-key">ดินเม็ดละเอียด (A-Line)</td>
              <td class="col-formula">PI<span class="sub">A</span> = 0.73(LL &minus; 20)</td>
              <td>PI เหนือเส้น A = <strong>C (เหนียว)</strong>, ใต้เส้น A = <strong>M (ตะกอน)</strong> · แบ่ง L/H ที่ LL = 50%</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างจำแนกดิน USCS ในห้องสอบ',
      html: 'ดินผ่านตะแกรง #200 เท่ากับ <strong>68%</strong> (ดินเม็ดละเอียด) มี LL = 44%, PL = 20% &rarr; หา <strong>PI = 44 &minus; 20 = 24%</strong> เทียบเส้น A = 0.73(44 &minus; 20) = <strong>17.52%</strong> เนื่องจาก PI อยู่เหนือเส้น A (ดินเหนียว C) และ LL &lt; 50 (ความเหนียวต่ำ L) จึงจำแนกเป็น <strong>CL</strong>',
    },
  });
}

function renderPage36Compaction() {
  const svg = `
  <svg viewBox="0 0 600 248" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p36-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p36-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#dc2626"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="240" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="20" y="23" font-size="11.2" font-weight="700" fill="#0e2240">กราฟเส้นโค้งการบดอัดดิน (Compaction Curve: &gamma;d vs w%)</text>

    <!-- Plot area: x=70..418, y=36..210 -->
    <rect x="70" y="36" width="348" height="174" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Light grid -->
    <g stroke="#f1f5f9" stroke-width="1">
      <line x1="70" y1="70" x2="418" y2="70"/>
      <line x1="70" y1="105" x2="418" y2="105"/>
      <line x1="70" y1="140" x2="418" y2="140"/>
      <line x1="70" y1="175" x2="418" y2="175"/>
      <line x1="140" y1="36" x2="140" y2="210"/>
      <line x1="210" y1="36" x2="210" y2="210"/>
      <line x1="280" y1="36" x2="280" y2="210"/>
      <line x1="350" y1="36" x2="350" y2="210"/>
    </g>

    <!-- Zero Air Voids (ZAV, S=100%) curve on right -->
    <path d="M 272 38 Q 332 104 410 172" fill="none" stroke="#0891b2" stroke-width="2.2" stroke-dasharray="6 3"/>
    <text x="352" y="96" font-size="9.5" font-weight="700" fill="#0e7490" transform="rotate(39 352 96)">เส้น ZAV (S = 100%)</text>

    <!-- Modified Proctor Curve (higher peak, shifted left) -->
    <!-- Peak at (216, 68) -->
    <path d="M 102 150 Q 168 68 216 68 Q 266 68 338 158" fill="none" stroke="#dc2626" stroke-width="2.8"/>
    <circle cx="216" cy="68" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
    <!-- Dashed drop lines for Modified peak -->
    <line x1="70" y1="68" x2="216" y2="68" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 3"/>
    <line x1="216" y1="68" x2="216" y2="210" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 3"/>
    <rect x="148" y="42" width="136" height="19" rx="5" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="216" y="55" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">Modified Proctor (สูงกว่า)</text>

    <!-- Standard Proctor Curve (lower peak, shifted right) -->
    <!-- Peak at (260, 118) -->
    <path d="M 134 196 Q 208 118 260 118 Q 312 118 378 192" fill="none" stroke="#2563eb" stroke-width="2.8"/>
    <circle cx="260" cy="118" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
    <!-- Dashed drop lines for Standard peak -->
    <line x1="70" y1="118" x2="260" y2="118" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3 3"/>
    <line x1="260" y1="118" x2="260" y2="210" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="3 3"/>
    <rect x="272" y="114" width="108" height="18" rx="5" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="326" y="126.5" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">Standard Proctor</text>

    <!-- Shift Arrow: Energy Up -> Peak shifts Up-Left -->
    <path d="M 254 112 L 222 76" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p36-red)"/>
    <text x="172" y="102" font-size="8.4" font-weight="700" fill="#b91c1c">พลังงานเพิ่ม</text>

    <!-- Dry Side vs Wet Side annotation -->
    <text x="165" y="198" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">&larr; ด้านแห้ง (Dry Side)</text>
    <text x="330" y="198" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">ด้านเปียก (Wet Side) &rarr;</text>

    <!-- Axes -->
    <line x1="70" y1="34" x2="70" y2="210" stroke="#0e2240" stroke-width="1.7"/>
    <line x1="70" y1="210" x2="422" y2="210" stroke="#0e2240" stroke-width="1.7"/>

    <!-- Axis Labels -->
    <text x="64" y="72" text-anchor="end" font-size="8.6" font-weight="700" fill="#dc2626">&gamma;d,max2</text>
    <text x="64" y="122" text-anchor="end" font-size="8.6" font-weight="700" fill="#2563eb">&gamma;d,max1</text>
    <text x="216" y="222" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">OMC2</text>
    <text x="260" y="222" text-anchor="middle" font-size="8.6" font-weight="700" fill="#2563eb">OMC1</text>
    <text x="245" y="236" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">ปริมาณความชื้น, w (%)</text>
    <text x="22" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240" transform="rotate(-90 22 124)">หน่วยน้ำหนักแห้ง &gamma;d</text>

    <!-- Right side summary card: Sand Cone & Field Control -->
    <rect x="430" y="36" width="154" height="174" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="430" y="36" width="154" height="24" rx="9" fill="#0e2240"/>
    <text x="507" y="52" text-anchor="middle" font-size="9.6" font-weight="700" fill="#ffffff">คุมงานบดอัดหน้างาน</text>

    <!-- Mini Sand Cone Illustration -->
    <g transform="translate(464, 68)">
      <!-- Bottle -->
      <rect x="26" y="0" width="34" height="30" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="1.3"/>
      <text x="43" y="18" text-anchor="middle" font-size="7.5" font-weight="700" fill="#92400e">ทราย</text>
      <!-- Valve + Double Cone -->
      <polygon points="34,30 52,30 43,40" fill="#cbd5e1" stroke="#334155" stroke-width="1.1"/>
      <polygon points="43,40 24,56 62,56" fill="#cbd5e1" stroke="#334155" stroke-width="1.1"/>
      <!-- Ground Plate + Hole -->
      <line x1="6" y1="56" x2="80" y2="56" stroke="#0e2240" stroke-width="2"/>
      <path d="M 28 56 Q 28 76 43 76 Q 58 76 58 56" fill="#fde68a" stroke="#78350f" stroke-width="1.2"/>
      <text x="43" y="70" text-anchor="middle" font-size="7.2" font-weight="700" fill="#78350f">หลุมดิน</text>
    </g>

    <g font-size="8.4" fill="#334155">
      <text x="507" y="158" text-anchor="middle" font-weight="700" fill="#0e2240">Sand Cone Test</text>
      <text x="507" y="172" text-anchor="middle">R = (&gamma;d,field / &gamma;d,max) &times; 100%</text>
      <rect x="442" y="180" width="130" height="22" rx="5" fill="#ecfdf5" stroke="#86efac"/>
      <text x="507" y="194.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">เกณฑ์ผ่านทั่วไป R &ge; 95%</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VII',
    sectionName: 'ปฐพีกลศาสตร์และฐานราก',
    badge: 'ปฐพี',
    title: 'การบดอัดดิน',
    subtitle: 'เส้นโค้งพร็อกเตอร์ (Proctor Curve) พลังงานบดอัด และการตรวจความแน่นในสนาม',
    pageNum: '36',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อ / วิธีทดสอบ</th>
              <th style="width:38%;">รายละเอียดมาตรฐานและสูตร</th>
              <th style="width:38%;">จุดสำคัญที่ออกสอบบ่อย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">Standard Proctor</td>
              <td class="col-formula">ตุ้ม 2.5 กก. &middot; สูง 30.5 ซม. &middot; 3 ชั้น &times; 25 ครั้ง</td>
              <td>พลังงาน &approx; 600 kN&middot;ม./ม.<span class="sup">3</span> · งานถนนทั่วไป/ดินถมอาคาร</td>
            </tr>
            <tr>
              <td class="col-key">Modified Proctor</td>
              <td class="col-formula">ตุ้ม 4.54 กก. &middot; สูง 45.7 ซม. &middot; 5 ชั้น &times; 25 ครั้ง</td>
              <td>พลังงาน &approx; 2,700 kN&middot;ม./ม.<span class="sup">3</span> · งานรันเวย์/ทางหลวงรับน้ำหนักมาก</td>
            </tr>
            <tr>
              <td class="col-key">เส้น Zero Air Voids</td>
              <td class="col-formula">&gamma;<span class="sub">zav</span> = G<span class="sub">s</span>&gamma;<span class="sub">w</span> &divide; (1 + wG<span class="sub">s</span>)</td>
              <td>ขีดจำกัดเมื่ออิ่มตัว 100% (ไม่มีอากาศ) เส้นบดอัดจริงจะไม่ตัดข้าม</td>
            </tr>
            <tr>
              <td class="col-key">ความแน่นสัมพัทธ์ (R)</td>
              <td class="col-formula">R = (&gamma;<span class="sub">d,field</span> &divide; &gamma;<span class="sub">d,max</span>) &times; 100%</td>
              <td>งานทาง/ฐานรากกำหนด <strong>R &ge; 95%</strong> และคุมความชื้น OMC &plusmn; 2%</td>
            </tr>
            <tr>
              <td class="col-key">Sand Cone Test</td>
              <td class="col-formula">&gamma;<span class="sub">d,field</span> = &gamma;<span class="sub">field</span> &divide; (1 + w)</td>
              <td>ใช้ทรายมาตรฐานหาปริมาตรหลุม (V = W<span class="sub">sand</span>/&gamma;<span class="sub">sand</span>) นิยมสุดในไทย</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · พลังงานบดอัดเพิ่ม ยอดกราฟขยับ "ซ้าย-บน"',
      html: 'Modified Proctor ใช้พลังงานมากกว่า Standard จึงได้ <strong>&gamma;<span class="sub">d,max</span> สูงขึ้น</strong> แต่ <strong>OMC ลดลง</strong> · <strong>ตัวอย่าง:</strong> ผลแล็บได้ &gamma;<span class="sub">d,max</span> = 18.5 kN/ม.<span class="sup">3</span> สนามวัดด้วย Sand Cone ได้ &gamma;<span class="sub">d,field</span> = 17.76 kN/ม.<span class="sup">3</span> &rarr; <strong>R = (17.76 &divide; 18.5) &times; 100 = 96.0% &ge; 95% (ผ่านเกณฑ์)</strong>',
    },
  });
}

function renderPage37EffectiveStressSeepage() {
  const svg = `
  <svg viewBox="0 0 600 248" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p37-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p37-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0284c7"/>
      </marker>
    </defs>

    <!-- ===== LEFT PANEL: EFFECTIVE STRESS PROFILE ===== -->
    <rect x="4" y="4" width="322" height="240" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="165" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">1. การกระจายหน่วยแรงในชั้นดิน (&sigma;′ = &sigma; &minus; u)</text>

    <!-- Soil Profile Column (x=22..96, y=46..210) -->
    <!-- Layer 1: Moist soil above GWT (z1 = 46..106) -->
    <rect x="22" y="46" width="74" height="60" fill="#fde68a" stroke="#92400e" stroke-width="1.3"/>
    <text x="59" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">ดินชื้น</text>
    <text x="59" y="86" text-anchor="middle" font-size="8.8" fill="#78350f">&gamma;, หนา z1</text>

    <!-- Layer 2: Saturated soil below GWT (z2 = 106..206) -->
    <rect x="22" y="106" width="74" height="100" fill="#bae6fd" stroke="#0369a1" stroke-width="1.3"/>
    <text x="59" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">ดินอิ่มตัว</text>
    <text x="59" y="164" text-anchor="middle" font-size="8.8" fill="#0c4a6e">&gamma;sat, หนา z2</text>

    <!-- Ground surface & GWT triangle -->
    <line x1="14" y1="46" x2="314" y2="46" stroke="#475569" stroke-width="1.1"/>
    <line x1="14" y1="106" x2="314" y2="106" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="4 3"/>
    <polygon points="84,96 94,96 89,105" fill="#0284c7"/>
    <text x="89" y="93" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0369a1">GWT</text>

    <!-- Diagram 1: Total Stress sigma (x=114..164) -->
    <polygon points="114,46 132,106 164,206 114,206" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="114" y1="106" x2="132" y2="106" stroke="#dc2626" stroke-width="1" stroke-dasharray="2 2"/>
    <text x="136" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">&sigma; (รวม)</text>
    <text x="140" y="220" text-anchor="middle" font-size="8" font-weight="700" fill="#b91c1c">&gamma;z1+&gamma;sat z2</text>

    <!-- Minus sign -->
    <text x="176" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="#0e2240">&minus;</text>

    <!-- Diagram 2: Pore Water Pressure u (x=190..234) -->
    <line x1="190" y1="46" x2="190" y2="206" stroke="#0284c7" stroke-width="1.3"/>
    <polygon points="190,106 232,206 190,206" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
    <text x="210" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">u (น้ำในโพรง)</text>
    <text x="210" y="220" text-anchor="middle" font-size="8" font-weight="700" fill="#0369a1">&gamma;w &middot; z2</text>

    <!-- Equals sign -->
    <text x="245" y="140" text-anchor="middle" font-size="14" font-weight="700" fill="#0e2240">=</text>

    <!-- Diagram 3: Effective Stress sigma' (x=258..308) -->
    <polygon points="258,46 276,106 306,206 258,206" fill="#bbf7d0" stroke="#15803d" stroke-width="1.6"/>
    <line x1="258" y1="106" x2="276" y2="106" stroke="#15803d" stroke-width="1" stroke-dasharray="2 2"/>
    <text x="284" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">&sigma;′ (ประสิทธิผล)</text>
    <text x="284" y="220" text-anchor="middle" font-size="8" font-weight="700" fill="#15803d">&gamma;z1+&gamma;′z2</text>

    <!-- ===== RIGHT PANEL: DARCY SEEPAGE APPARATUS ===== -->
    <rect x="334" y="4" width="262" height="240" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="465" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">2. การไหลซึมผ่านมวลดิน (Darcy's Law)</text>

    <!-- Left Upstream Tank (Head H1) -->
    <rect x="352" y="54" width="44" height="122" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.4"/>
    <path d="M 352 62 Q 363 59 374 62 T 396 62" fill="none" stroke="#0284c7" stroke-width="1.4"/>
    <text x="374" y="50" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">ระดับ H1</text>

    <!-- Right Downstream Tank (Head H2) -->
    <rect x="530" y="98" width="44" height="78" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.4"/>
    <path d="M 530 104 Q 541 101 552 104 T 574 104" fill="none" stroke="#0284c7" stroke-width="1.4"/>
    <text x="552" y="94" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0369a1">ระดับ H2</text>

    <!-- Horizontal Soil Sample Tube connecting tanks -->
    <rect x="396" y="124" width="134" height="44" fill="#d6c2a5" stroke="#5c4329" stroke-width="1.6"/>
    <!-- Soil dots -->
    <g fill="#785a3c" opacity="0.55">
      <circle cx="412" cy="134" r="2"/><circle cx="430" cy="154" r="2.2"/><circle cx="448" cy="138" r="2"/>
      <circle cx="468" cy="158" r="2"/><circle cx="486" cy="136" r="2.2"/><circle cx="508" cy="152" r="2"/>
    </g>
    <!-- Flow arrows inside soil -->
    <line x1="406" y1="146" x2="452" y2="146" stroke="#0284c7" stroke-width="2" marker-end="url(#p37-blue)"/>
    <line x1="468" y1="146" x2="518" y2="146" stroke="#0284c7" stroke-width="2" marker-end="url(#p37-blue)"/>
    <text x="463" y="139" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">q = k&middot;i&middot;A</text>

    <!-- Delta h dimension between H1 (y=62) and H2 (y=104) -->
    <line x1="396" y1="62" x2="492" y2="62" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="472" y1="104" x2="530" y2="104" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="482" y1="65" x2="482" y2="101" stroke="#dc2626" stroke-width="1.6" marker-start="url(#p37-arr)" marker-end="url(#p37-arr)"/>
    <rect x="444" y="74" width="32" height="17" rx="4" fill="#fee2e2"/>
    <text x="460" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">&Delta;h</text>

    <!-- Length L dimension -->
    <line x1="396" y1="184" x2="530" y2="184" stroke="#0e2240" stroke-width="1.3" marker-start="url(#p37-arr)" marker-end="url(#p37-arr)"/>
    <text x="463" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">ความยาวไหลซึม L (หน้าตัด A)</text>

    <!-- Gradient formula badge -->
    <rect x="352" y="209" width="224" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="464" y="225" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e40af">ความชันชลศาสตร์: i = &Delta;h / L</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VII',
    sectionName: 'ปฐพีกลศาสตร์และฐานราก',
    badge: 'ปฐพี',
    title: 'หน่วยแรงประสิทธิผลและการไหลซึม',
    subtitle: 'หลักการของเทอร์ซากี กฎการไหลซึมของดาร์ซี และความชันวิกฤตที่ทำให้เกิดทรายดูด',
    pageNum: '37',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:26%;">หัวข้อ / พารามิเตอร์</th>
              <th style="width:34%;">สูตรคำนวณ</th>
              <th style="width:40%;">ความหมายและข้อควรระวังในห้องสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">หน่วยแรงประสิทธิผล (&sigma;′)</td>
              <td class="col-formula">&sigma;′ = &sigma; &minus; u</td>
              <td>แรงสัมผัสระหว่างเม็ดดิน คุมกำลังเฉือนและการทรุดตัวทั้งหมด</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยน้ำหนักจมน้ำ (&gamma;′)</td>
              <td class="col-formula">&gamma;′ = &gamma;<span class="sub">sat</span> &minus; &gamma;<span class="sub">w</span></td>
              <td>ใช้หา &sigma;′ ใต้ระดับน้ำใต้ดินแบบเร็ว (&gamma;<span class="sub">w</span> = 9.81 kN/ม.<span class="sup">3</span> หรือ 1 ตัน/ม.<span class="sup">3</span>)</td>
            </tr>
            <tr>
              <td class="col-key">กฎของดาร์ซี (Darcy)</td>
              <td class="col-formula">q = k &middot; i &middot; A &nbsp;|&nbsp; v = k &middot; i</td>
              <td>i = &Delta;h/L · ค่า k ของทราย (10<span class="sup">&minus;2</span> ซม./วิ) สูงกว่าดินเหนียว (10<span class="sup">&minus;7</span>) มาก</td>
            </tr>
            <tr>
              <td class="col-key">ความเร็วซึมจริง (v<span class="sub">s</span>)</td>
              <td class="col-formula">v<span class="sub">s</span> = v &divide; n</td>
              <td>น้ำไหลผ่านเฉพาะช่องว่าง (n &lt; 1) ทำให้ v<span class="sub">s</span> มากกว่า v เสมอ</td>
            </tr>
            <tr>
              <td class="col-key">ความชันวิกฤต (i<span class="sub">c</span>)</td>
              <td class="col-formula">i<span class="sub">c</span> = (G<span class="sub">s</span> &minus; 1) &divide; (1 + e) &approx; 1.0</td>
              <td>น้ำไหลขึ้นด้วย i &ge; i<span class="sub">c</span> จะทำให้ &sigma;′ = 0 เกิด <strong>ทรายดูด (Boiling)</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณหน่วยแรงประสิทธิผล (&sigma;′)',
      html: 'ชั้นดินทรายหนา 6 ม. ระดับน้ำใต้ดินลึก 2 ม. (&gamma; = 17 kN/ม.<span class="sup">3</span> เหนือน้ำ, &gamma;<span class="sub">sat</span> = 20 kN/ม.<span class="sup">3</span> ใต้น้ำ, &gamma;<span class="sub">w</span> = 9.81)<br/>ที่ลึก 6 ม.: &sigma; = 17(2) + 20(4) = <strong>114 kN/ม.<span class="sup">2</span></strong>, u = 9.81(4) = <strong>39.24 kN/ม.<span class="sup">2</span></strong> &rarr; <strong>&sigma;′ = 114 &minus; 39.24 = 74.76 kN/ม.<span class="sup">2</span></strong>',
    },
  });
}

function renderPage38Consolidation() {
  const svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p38-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p38-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0284c7"/>
      </marker>
    </defs>

    <!-- ===== LEFT PANEL: e - log sigma' CURVE ===== -->
    <rect x="4" y="4" width="386" height="237" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="197" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">1. กราฟการอัดตัวคายน้ำ (e &minus; log &sigma;′ Curve)</text>

    <!-- Plot area -->
    <rect x="56" y="34" width="318" height="170" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Vertical log grid lines -->
    <g stroke="#f1f5f9" stroke-width="1">
      <line x1="110" y1="34" x2="110" y2="204"/>
      <line x1="175" y1="34" x2="175" y2="204"/>
      <line x1="255" y1="34" x2="255" y2="204"/>
      <line x1="335" y1="34" x2="335" y2="204"/>
      <line x1="56" y1="80" x2="374" y2="80"/>
      <line x1="56" y1="130" x2="374" y2="130"/>
      <line x1="56" y1="175" x2="374" y2="175"/>
    </g>

    <!-- Recompression Line (slope Cr): (74,56) to (200,82) -->
    <path d="M 74 56 L 192 80 Q 204 83 212 94 L 352 194" fill="none" stroke="#1e40af" stroke-width="2.8"/>

    <!-- Dashed extension lines to mark slope Cr & Cc -->
    <!-- Cr slope triangle -->
    <line x1="100" y1="61" x2="164" y2="61" stroke="#059669" stroke-width="1.3"/>
    <line x1="164" y1="61" x2="164" y2="74" stroke="#059669" stroke-width="1.3"/>
    <text x="132" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">ความชัน Cᵣ (อัดซ้ำ)</text>

    <!-- Cc slope triangle -->
    <line x1="258" y1="127" x2="314" y2="127" stroke="#dc2626" stroke-width="1.4"/>
    <line x1="314" y1="127" x2="314" y2="167" stroke="#dc2626" stroke-width="1.4"/>
    <text x="342" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">ความชัน C꜀</text>
    <text x="342" y="158" text-anchor="middle" font-size="8" fill="#b91c1c">(Virgin Line)</text>

    <!-- Points: sigma'0 and sigma'c -->
    <!-- sigma'0 at x=122, y=66 -->
    <circle cx="122" cy="66" r="4.2" fill="#059669" stroke="#ffffff" stroke-width="1.4"/>
    <line x1="122" y1="66" x2="122" y2="204" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="56" y1="66" x2="122" y2="66" stroke="#059669" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="48" y="69" text-anchor="end" font-size="9" font-weight="700" fill="#059669">e0</text>
    <text x="122" y="217" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">&sigma;′0</text>

    <!-- Preconsolidation pressure sigma'c at x=204, y=84 -->
    <circle cx="204" cy="84" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6"/>
    <line x1="204" y1="84" x2="204" y2="204" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="204" y="217" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">&sigma;′c</text>

    <!-- Label for sigma'c -->
    <rect x="218" y="64" width="146" height="22" rx="5" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="291" y="78" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">&sigma;′c = แรงอัดในอดีตสูงสุด</text>

    <!-- OCR callout inside chart -->
    <rect x="66" y="156" width="128" height="38" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="130" y="171" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">OCR = &sigma;′c / &sigma;′0</text>
    <text x="130" y="186" text-anchor="middle" font-size="8.2" fill="#334155">OCR=1 (NC) · OCR&gt;1 (OC)</text>

    <!-- Axes -->
    <line x1="56" y1="32" x2="56" y2="204" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="56" y1="204" x2="378" y2="204" stroke="#0e2240" stroke-width="1.6"/>
    <text x="216" y="233" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0e2240">หน่วยแรงประสิทธิผล &sigma;′ (สเกลลอการิทึม)</text>
    <text x="22" y="120" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0e2240" transform="rotate(-90 22 120)">อัตราส่วนช่องว่าง e</text>

    <!-- ===== RIGHT PANEL: DRAINAGE PATH Hdr ===== -->
    <rect x="398" y="4" width="198" height="237" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="497" y="22" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">2. ระยะระบายน้ำ (H<tspan font-size="8" dy="2">dr</tspan><tspan dy="-2">)</tspan></text>

    <!-- Double Drainage Box -->
    <rect x="412" y="34" width="170" height="90" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <text x="497" y="49" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">ระบาย 2 ทาง: Hdr = H / 2</text>
    <!-- Top sand -->
    <rect x="424" y="55" width="104" height="12" fill="#fde68a" stroke="#b45309" stroke-width="0.9"/>
    <text x="476" y="64" text-anchor="middle" font-size="7.5" fill="#78350f">ชั้นทราย (ระบายน้ำ)</text>
    <!-- Clay -->
    <rect x="424" y="67" width="104" height="36" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
    <line x1="424" y1="85" x2="528" y2="85" stroke="#0284c7" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="476" y1="82" x2="476" y2="69" stroke="#0284c7" stroke-width="1.8" marker-end="url(#p38-blue)"/>
    <line x1="476" y1="88" x2="476" y2="101" stroke="#0284c7" stroke-width="1.8" marker-end="url(#p38-blue)"/>
    <!-- Bottom sand -->
    <rect x="424" y="103" width="104" height="12" fill="#fde68a" stroke="#b45309" stroke-width="0.9"/>
    <text x="476" y="112" text-anchor="middle" font-size="7.5" fill="#78350f">ชั้นทราย (ระบายน้ำ)</text>
    <!-- H/2 label -->
    <text x="554" y="88" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">เร็วกว่า<tspan x="554" dy="11">4 เท่า!</tspan></text>

    <!-- Single Drainage Box -->
    <rect x="412" y="134" width="170" height="96" rx="8" fill="#ffffff" stroke="#fed7aa" stroke-width="1.2"/>
    <text x="497" y="149" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">ระบาย 1 ทาง: Hdr = H</text>
    <!-- Top sand -->
    <rect x="424" y="156" width="104" height="12" fill="#fde68a" stroke="#b45309" stroke-width="0.9"/>
    <text x="476" y="165" text-anchor="middle" font-size="7.5" fill="#78350f">ชั้นทราย (ระบายน้ำ)</text>
    <!-- Clay -->
    <rect x="424" y="168" width="104" height="36" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>
    <line x1="476" y1="201" x2="476" y2="171" stroke="#0284c7" stroke-width="1.8" marker-end="url(#p38-blue)"/>
    <!-- Impermeable rock -->
    <rect x="424" y="204" width="104" height="14" fill="#64748b" stroke="#1e293b" stroke-width="0.9"/>
    <text x="476" y="214" text-anchor="middle" font-size="7.5" font-weight="700" fill="#ffffff">ชั้นหินทึบน้ำ</text>
    <!-- H dimension -->
    <line x1="544" y1="170" x2="544" y2="202" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p38-arr)" marker-end="url(#p38-arr)"/>
    <text x="562" y="190" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">H</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VII',
    sectionName: 'ปฐพีกลศาสตร์และฐานราก',
    badge: 'ปฐพี',
    title: 'การทรุดตัวจากการอัดตัวคายน้ำ',
    subtitle: 'การคำนวณขนาดการทรุดตัวระยะยาวของดินเหนียวอิ่มตัวและเวลาที่ใช้อัดตัวคายน้ำ',
    pageNum: '38',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">กรณี / ขั้นตอน</th>
              <th style="width:44%;">สูตรการอัดตัวคายน้ำ 1 มิติ (1D Consolidation)</th>
              <th style="width:32%;">เงื่อนไขและค่าคงที่สำคัญ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ดินเหนียวปกติ (NC)</td>
              <td class="col-formula">S<span class="sub">c</span> = [C<span class="sub">c</span>H / (1+e<span class="sub">0</span>)] &middot; log[(&sigma;′<span class="sub">0</span>+&Delta;&sigma;) / &sigma;′<span class="sub">0</span>]</td>
              <td>OCR = 1 (&sigma;′<span class="sub">0</span> = &sigma;′<span class="sub">c</span>) · C<span class="sub">c</span> &approx; 0.009(LL &minus; 10)</td>
            </tr>
            <tr>
              <td class="col-key">ดินอัดตัวเกิน (OC กรณี 1)</td>
              <td class="col-formula">S<span class="sub">c</span> = [C<span class="sub">r</span>H / (1+e<span class="sub">0</span>)] &middot; log[(&sigma;′<span class="sub">0</span>+&Delta;&sigma;) / &sigma;′<span class="sub">0</span>]</td>
              <td>เมื่อ &sigma;′<span class="sub">0</span> + &Delta;&sigma; &le; &sigma;′<span class="sub">c</span> (ทรุดน้อย, C<span class="sub">r</span> &approx; C<span class="sub">c</span>/5 ถึง C<span class="sub">c</span>/10)</td>
            </tr>
            <tr>
              <td class="col-key">ดินอัดตัวเกิน (OC กรณี 2)</td>
              <td class="col-formula">S<span class="sub">c</span> = [C<span class="sub">r</span>H/(1+e<span class="sub">0</span>)]log(&sigma;′<span class="sub">c</span>/&sigma;′<span class="sub">0</span>) + [C<span class="sub">c</span>H/(1+e<span class="sub">0</span>)]log((&sigma;′<span class="sub">0</span>+&Delta;&sigma;)/&sigma;′<span class="sub">c</span>)</td>
              <td>เมื่อ &sigma;′<span class="sub">0</span> + &Delta;&sigma; &gt; &sigma;′<span class="sub">c</span> แยกคิด 2 ช่วงข้ามจุดหัก &sigma;′<span class="sub">c</span></td>
            </tr>
            <tr>
              <td class="col-key">ตัวประกอบเวลา (T<span class="sub">v</span>)</td>
              <td class="col-formula">T<span class="sub">v</span> = (C<span class="sub">v</span> &middot; t) &divide; H<span class="sub">dr</span><span class="sup">2</span></td>
              <td>U = 50% &rarr; <strong>T<span class="sub">50</span> = 0.197</strong> &nbsp;|&nbsp; U = 90% &rarr; <strong>T<span class="sub">90</span> = 0.848</strong></td>
            </tr>
            <tr>
              <td class="col-key">ระยะระบายน้ำ (H<span class="sub">dr</span>)</td>
              <td class="col-formula">1 ทาง: H<span class="sub">dr</span> = H &nbsp;|&nbsp; 2 ทาง: H<span class="sub">dr</span> = H/2</td>
              <td>U &le; 60% ประมาณได้จาก T<span class="sub">v</span> = (&pi;/4)(U/100)<span class="sup">2</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · กฎกำลังสองของระยะระบายน้ำ (t &prop; Hdr²)',
      html: 'เนื่องจาก <strong>t = T<span class="sub">v</span> H<span class="sub">dr</span><span class="sup">2</span> / C<span class="sub">v</span></strong> ชั้นดินเหนียวที่ระบายน้ำได้ <strong>2 ทาง</strong> (มีชั้นทรายประกบบน–ล่าง) จะทรุดตัวถึงระดับเดียวกัน <strong>เร็วกว่าแบบ 1 ทางถึง 4 เท่า</strong> — ในทางปฏิบัติจึงนิยมปักแผ่นระบายน้ำแนวดิ่ง (PVD) เพื่อลดระยะ H<span class="sub">dr</span> และเร่งการทรุดตัวก่อนสร้างอาคาร',
    },
  });
}

function renderPage39ShearStrength() {
  const svg = `
  <svg viewBox="0 0 600 248" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p39-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- ===== LEFT PANEL: MOHR-COULOMB ENVELOPE ===== -->
    <rect x="4" y="4" width="336" height="240" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="172" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">1. เส้นวิบัติมอร์&ndash;คูลอมบ์ (&tau;f = c + &sigma;&thinsp;tan&thinsp;&phi;)</text>

    <!-- Coordinate system: origin at (46, 204), x-axis -> 322, y-axis -> 38 -->
    <!-- Axes -->
    <line x1="46" y1="204" x2="322" y2="204" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p39-arr)"/>
    <line x1="46" y1="204" x2="46" y2="38" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p39-arr)"/>
    <text x="322" y="218" text-anchor="end" font-size="9.5" font-weight="700" fill="#0e2240">หน่วยแรงตั้งฉาก &sigma;</text>
    <text x="38" y="44" text-anchor="end" font-size="9.5" font-weight="700" fill="#0e2240">&tau;</text>

    <!-- Pure Sand Envelope (c=0, dashed green): from (46,204) slope tan(26 deg) = 0.487 -->
    <line x1="46" y1="204" x2="306" y2="77" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/>
    <text x="266" y="114" font-size="8.6" font-weight="700" fill="#059669" transform="rotate(-26 266 114)">ทรายสะอาด (c = 0)</text>

    <!-- General c-phi Failure Envelope (c at y=168, slope tan(25 deg) = 0.466 -> dx=260, dy=-121 -> (306,47)) -->
    <line x1="46" y1="168" x2="306" y2="47" stroke="#dc2626" stroke-width="2.5"/>
    <text x="150" y="96" font-size="9.5" font-weight="700" fill="#b91c1c" transform="rotate(-25 150 96)">&tau;f = c + &sigma;&thinsp;tan&thinsp;&phi;</text>

    <!-- Cohesion c bracket -->
    <circle cx="46" cy="168" r="3.2" fill="#dc2626"/>
    <text x="38" y="172" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">c</text>

    <!-- Friction angle phi arc at (46,168) -->
    <line x1="46" y1="168" x2="112" y2="168" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
    <path d="M 92 168 A 46 46 0 0 0 88 148" fill="none" stroke="#dc2626" stroke-width="1.4"/>
    <text x="100" y="160" font-size="9.5" font-weight="700" fill="#dc2626">&phi;</text>

    <!-- Mohr Circle tangent to c-phi line!
         Center C = (188, 204).
         Line eq: 0.466*(x-46) + (y-168) = 0 => dist from (188,204) = |0.466*142 + 36| / sqrt(1 + 0.466^2)
         = (66.17 + 36) / 1.103 = 92.6? Wait: line goes UP as x increases, so y = 168 - 0.466*(x-46)!
         At x=188, line y = 168 - 66.17 = 101.83. Distance from (188,204) to line = (204 - 101.83)*cos(25°) = 102.17 * 0.9063 = 92.6? Too big for x=46..322.
         Let's pick Center C = (158, 204): line y at 158 = 168 - 0.466*112 = 115.8. Distance = (204 - 115.8)*0.9063 = 79.9 -> radius R = 80? 158-80=78, 158+80=238! Fits cleanly!
         Tangent point: xT = 158 - 80*sin(25°) = 158 - 33.8 = 124.2; yT = 204 - 80*cos(25°) = 204 - 72.5 = 131.5!
         Verify line at x=124.2: y = 168 - 0.466*(124.2-46) = 168 - 36.44 = 131.56! Exact tangent! -->
    <path d="M 78 204 A 80 80 0 0 1 238 204" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.2"/>
    <!-- Radius to tangent point -->
    <line x1="158" y1="204" x2="124.2" y2="131.5" stroke="#1e40af" stroke-width="1.4" stroke-dasharray="3 2"/>
    <circle cx="124.2" cy="131.5" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/>
    <text x="108" y="122" text-anchor="end" font-size="8.6" font-weight="700" fill="#1e40af">จุดวิบัติ</text>

    <!-- 2*theta_f angle arc -->
    <path d="M 182 204 A 24 24 0 0 0 148 182" fill="none" stroke="#1e40af" stroke-width="1.3"/>
    <text x="172" y="177" font-size="8.5" font-weight="700" fill="#1e40af">2&theta;f = 90&deg;+&phi;</text>

    <!-- sigma3 and sigma1 markers -->
    <circle cx="78" cy="204" r="3" fill="#2563eb"/>
    <text x="78" y="218" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">&sigma;3</text>
    <circle cx="238" cy="204" r="3" fill="#2563eb"/>
    <text x="238" y="218" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">&sigma;1</text>

    <rect x="64" y="224" width="218" height="15" rx="4" fill="#eff6ff"/>
    <text x="173" y="235" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">มุมระนาบวิบัติ: &theta;f = 45&deg; + &phi;/2</text>

    <!-- ===== RIGHT PANEL: SATURATED CLAY UU / UC (phi_u = 0) ===== -->
    <rect x="348" y="4" width="248" height="240" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="472" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">2. ดินเหนียวอิ่มตัว UU / UC (&phi;u = 0)</text>

    <!-- Axes -->
    <line x1="376" y1="196" x2="582" y2="196" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p39-arr)"/>
    <line x1="376" y1="196" x2="376" y2="48" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p39-arr)"/>
    <text x="580" y="210" text-anchor="end" font-size="9.2" font-weight="700" fill="#0e2240">&sigma;</text>
    <text x="368" y="54" text-anchor="end" font-size="9.2" font-weight="700" fill="#0e2240">&tau;</text>

    <!-- Horizontal Failure Envelope at y = 136 (radius R = 60) -->
    <line x1="376" y1="136" x2="574" y2="136" stroke="#dc2626" stroke-width="2.5"/>
    <rect x="404" y="106" width="154" height="22" rx="5" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="481" y="120.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">&tau;f = su = cu = qu / 2</text>

    <!-- UC Circle: sigma3 = 0 (x=376) to sigma1 = qu (x=476), R = 50 -> Wait R=60 so x=376..496 -->
    <path d="M 376 196 A 60 60 0 0 1 496 196" fill="#fef3c7" fill-opacity="0.6" stroke="#d97706" stroke-width="2.2"/>
    <text x="424" y="176" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">UC (&sigma;3=0)</text>
    <text x="496" y="210" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">qu</text>

    <!-- Shifted UU Circle: x=446..566, same R = 60 -->
    <path d="M 446 196 A 60 60 0 0 1 566 196" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2"/>
    <text x="526" y="176" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e40af">UU (&sigma;3&gt;0)</text>

    <!-- Radius vertical annotation -->
    <line x1="436" y1="196" x2="436" y2="136" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/>
    <text x="442" y="156" font-size="8.5" font-weight="700" fill="#dc2626">su</text>

    <!-- Bottom note -->
    <rect x="364" y="216" width="218" height="20" rx="5" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="473" y="229.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">เพิ่ม &sigma;3 แต่วงกลมขนาดเท่าเดิม &rarr; &phi;u = 0</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VII',
    sectionName: 'ปฐพีกลศาสตร์และฐานราก',
    badge: 'ปฐพี',
    title: 'กำลังรับแรงเฉือนของดิน',
    subtitle: 'เกณฑ์การวิบัติของมอร์–คูลอมบ์ และการเลือกใช้ผลทดสอบกำลังเฉือนระยะสั้นและระยะยาว',
    pageNum: '39',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:25%;">วิธีทดสอบกำลังเฉือน</th>
              <th style="width:33%;">ลักษณะการระบายน้ำ / วิธีทดสอบ</th>
              <th style="width:42%;">ค่าที่ได้และการประยุกต์ใช้ออกแบบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">Direct Shear Test</td>
              <td>เฉือนตรงตามระนาบบังคับในกล่องเฉือน</td>
              <td>เหมาะกับ <strong>ดินทราย</strong> (c = 0) ง่ายและเร็ว แต่วัดแรงดันน้ำ u ไม่ได้</td>
            </tr>
            <tr>
              <td class="col-key">Unconfined (UC)</td>
              <td>กดแกนเดียวโดยไม่มีแรงดันข้าง (&sigma;<span class="sub">3</span> = 0)</td>
              <td>ใช้เฉพาะ <strong>ดินเหนียวอิ่มตัว</strong> ได้กำลังเฉือน <strong>s<span class="sub">u</span> = q<span class="sub">u</span> / 2</strong> (&phi;<span class="sub">u</span> = 0)</td>
            </tr>
            <tr>
              <td class="col-key">Triaxial UU</td>
              <td>ไม่คายน้ำ + เฉือนไม่ระบาย (เร็วมาก)</td>
              <td>ใช้แทนสภาพ <strong>ระยะสั้น (Short-Term)</strong> หลังก่อสร้างทันที ได้ s<span class="sub">u</span></td>
            </tr>
            <tr>
              <td class="col-key">Triaxial CU</td>
              <td>อัดตัวระบายน้ำก่อน + เฉือนไม่ระบาย (วัด u)</td>
              <td>ได้ทั้งพารามิเตอร์รวม (c, &phi;) และประสิทธิผล (c′, &phi;′) ประหยัดเวลา</td>
            </tr>
            <tr>
              <td class="col-key">Triaxial CD</td>
              <td>ระบายน้ำทั้ง 2 ขั้น (u = 0, ช้ามาก)</td>
              <td>ใช้แทนสภาพ <strong>ระยะยาว (Long-Term)</strong> ได้ c′, &phi;′ (ดินเหนียวปกติ c′ &approx; 0)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · จับคู่ประเภทดินและระยะเวลาวิเคราะห์ให้แม่น',
      html: '<strong>ดินเหนียวระยะสั้น</strong> (เช่น ขุดดิน/ถมคันทางเสร็จใหม่) ใช้ผล <strong>UU หรือ UC</strong> (s<span class="sub">u</span> = q<span class="sub">u</span>/2, &phi;<span class="sub">u</span> = 0) · <strong>ดินเหนียวระยะยาว</strong> ใช้ <strong>CD หรือ CU ประสิทธิผล</strong> (c′, &phi;′) · <strong>ทรายสะอาด</strong> ระบายน้ำเร็วมาก มี c = 0 และมุมระนาบวิบัติ <strong>&theta;<span class="sub">f</span> = 45&deg; + &phi;/2</strong>',
    },
  });
}

function renderPage40BearingPile() {
  const svg = `
  <svg viewBox="0 0 600 248" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p40-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p40-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#dc2626"/>
      </marker>
      <marker id="p40-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#15803d"/>
      </marker>
    </defs>

    <!-- ===== LEFT PANEL: SHALLOW FOOTING (TERZAGHI) ===== -->
    <rect x="4" y="4" width="318" height="240" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="163" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">1. ฐานรากแผ่ &mdash; โซนวิบัติแบบเทอร์ซากี</text>

    <!-- Soil background below ground surface y=74 -->
    <rect x="14" y="74" width="298" height="130" fill="#fef3c7" opacity="0.55"/>
    <line x1="14" y1="74" x2="312" y2="74" stroke="#78350f" stroke-width="1.6"/>

    <!-- Surcharge q = gamma * Df arrows on both sides of footing -->
    <line x1="14" y1="112" x2="118" y2="112" stroke="#92400e" stroke-width="1.1" stroke-dasharray="3 2"/>
    <line x1="208" y1="112" x2="312" y2="112" stroke="#92400e" stroke-width="1.1" stroke-dasharray="3 2"/>
    <g stroke="#b45309" stroke-width="1.3" marker-end="url(#p40-red)">
      <line x1="46" y1="84" x2="46" y2="108"/>
      <line x1="82" y1="84" x2="82" y2="108"/>
      <line x1="244" y1="84" x2="244" y2="108"/>
      <line x1="280" y1="84" x2="280" y2="108"/>
    </g>
    <text x="64" y="69" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">q = &gamma;&thinsp;Df</text>

    <!-- Terzaghi 3 Failure Zones under Footing (footing x=118..208, base y=112) -->
    <!-- Zone III (Passive wedges) -->
    <polygon points="118,112 36,112 94,168" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2" opacity="0.85"/>
    <polygon points="208,112 290,112 232,168" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2" opacity="0.85"/>
    <!-- Zone II (Radial shear log spiral) -->
    <path d="M 118 112 L 163 148 Q 124 184 94 168 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.3" opacity="0.85"/>
    <path d="M 208 112 L 163 148 Q 202 184 232 168 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.3" opacity="0.85"/>
    <!-- Zone I (Elastic wedge under footing) -->
    <polygon points="118,112 208,112 163,148" fill="#fca5a5" stroke="#dc2626" stroke-width="1.4"/>

    <!-- Zone Labels -->
    <text x="163" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">I</text>
    <text x="128" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">II</text>
    <text x="198" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">II</text>
    <text x="72" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9a3412">III</text>
    <text x="254" y="132" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9a3412">III</text>

    <!-- Column & Footing Concrete -->
    <rect x="149" y="54" width="28" height="42" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="118" y="96" width="90" height="16" fill="#94a3b8" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Column Load Q -->
    <line x1="163" y1="30" x2="163" y2="51" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p40-red)"/>
    <text x="176" y="42" font-size="10.5" font-weight="700" fill="#dc2626">Q</text>

    <!-- Dimensions B & Df -->
    <line x1="118" y1="188" x2="208" y2="188" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p40-arr)" marker-end="url(#p40-arr)"/>
    <text x="163" y="200" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">กว้าง B</text>
    <line x1="26" y1="74" x2="26" y2="112" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p40-arr)" marker-end="url(#p40-arr)"/>
    <text x="18" y="97" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">Df</text>

    <!-- Formula pill -->
    <rect x="14" y="210" width="298" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="163" y="226" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e40af">qu = c&middot;Nc + q&middot;Nq + 0.5&middot;&gamma;&middot;B&middot;N&gamma;</text>

    <!-- ===== RIGHT PANEL: DEEP FOUNDATION / PILE ===== -->
    <rect x="330" y="4" width="266" height="240" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="463" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">2. เสาเข็ม (Skin Friction + End Bearing)</text>

    <!-- Soft Clay layer -->
    <rect x="342" y="68" width="242" height="90" fill="#e2e8f0" opacity="0.7"/>
    <text x="350" y="84" font-size="8.5" font-weight="600" fill="#475569">ชั้นดินอ่อน</text>
    <!-- Bearing Sand / Stiff Clay layer -->
    <rect x="342" y="158" width="242" height="46" fill="#fde68a" opacity="0.7"/>
    <line x1="342" y1="158" x2="584" y2="158" stroke="#b45309" stroke-width="1.2" stroke-dasharray="4 2"/>
    <text x="350" y="174" font-size="8.5" font-weight="700" fill="#92400e">ชั้นดินแข็ง/ทราย</text>
    <line x1="342" y1="68" x2="584" y2="68" stroke="#475569" stroke-width="1.5"/>

    <!-- Pile Cap + Pile Shaft -->
    <rect x="432" y="54" width="62" height="16" rx="2" fill="#94a3b8" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="448" y="70" width="30" height="114" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.7"/>
    <!-- Load Q down -->
    <line x1="463" y1="28" x2="463" y2="50" stroke="#dc2626" stroke-width="2.5" marker-end="url(#p40-red)"/>
    <text x="476" y="42" font-size="10.5" font-weight="700" fill="#dc2626">Q</text>

    <!-- Upward Skin Friction arrows Qs -->
    <g stroke="#15803d" stroke-width="1.8" marker-end="url(#p40-green)">
      <line x1="440" y1="112" x2="440" y2="86"/>
      <line x1="440" y1="154" x2="440" y2="128"/>
      <line x1="486" y1="112" x2="486" y2="86"/>
      <line x1="486" y1="154" x2="486" y2="128"/>
    </g>
    <rect x="495" y="96" width="84" height="30" rx="5" fill="#ecfdf5" stroke="#86efac"/>
    <text x="537" y="109" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">แรงฝืดผิว Qs</text>
    <text x="537" y="121" text-anchor="middle" font-size="8" fill="#065f46">(&Sigma; fs &middot; As)</text>

    <!-- Upward End Bearing arrows Qp -->
    <g stroke="#2563eb" stroke-width="1.9" marker-end="url(#p40-green)">
      <line x1="454" y1="201" x2="454" y2="187"/>
      <line x1="463" y1="201" x2="463" y2="187"/>
      <line x1="472" y1="201" x2="472" y2="187"/>
    </g>
    <rect x="495" y="170" width="84" height="28" rx="5" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="537" y="182.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e40af">ปลายเข็ม Qp</text>
    <text x="537" y="193.5" text-anchor="middle" font-size="8" fill="#1e40af">(qp &middot; Ap)</text>

    <!-- Length L marker -->
    <line x1="418" y1="70" x2="418" y2="184" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p40-arr)" marker-end="url(#p40-arr)"/>
    <text x="410" y="132" text-anchor="end" font-size="9.5" font-weight="700" fill="#0e2240">L</text>

    <!-- Bottom formula pill -->
    <rect x="342" y="210" width="242" height="24" rx="6" fill="#ecfdf5" stroke="#86efac"/>
    <text x="463" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Qu = Qs + Qp &nbsp;|&nbsp; Qall = Qu / FS</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VII',
    sectionName: 'ปฐพีกลศาสตร์และฐานราก',
    badge: 'ปฐพี',
    title: 'กำลังรับน้ำหนักฐานรากและเสาเข็ม',
    subtitle: 'สมการกำลังรับน้ำหนักของเทอร์ซากีสำหรับฐานรากแผ่ และหลักคำนวณแรงฝืด–ปลายเข็ม',
    pageNum: '40',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:25%;">ประเภทฐานราก</th>
              <th style="width:41%;">สูตรออกแบบที่ต้องจำ</th>
              <th style="width:34%;">ค่าคงที่ &amp; ค่าความปลอดภัย (FS)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ฐานรากแผ่แถบยาว</td>
              <td class="col-formula">q<span class="sub">u</span> = cN<span class="sub">c</span> + qN<span class="sub">q</span> + 0.5&gamma;BN<span class="sub">&gamma;</span></td>
              <td>q = &gamma;D<span class="sub">f</span> · จัตุรัสปรับเป็น 1.3cN<span class="sub">c</span> + qN<span class="sub">q</span> + 0.4&gamma;BN<span class="sub">&gamma;</span></td>
            </tr>
            <tr>
              <td class="col-key">ฐานรากแผ่บนดินเหนียว</td>
              <td class="col-formula">q<span class="sub">u</span> = 5.7c<span class="sub">u</span> + &gamma;D<span class="sub">f</span> <span style="font-weight:400;font-size:8.2pt;">(แถบยาว)</span></td>
              <td>ที่ &phi; = 0 (Terzaghi): N<span class="sub">c</span>=5.7, N<span class="sub">q</span>=1, N<span class="sub">&gamma;</span>=0 (จัตุรัส 7.4c<span class="sub">u</span>)</td>
            </tr>
            <tr>
              <td class="col-key">กำลังที่ยอมให้ (q<span class="sub">all</span>)</td>
              <td class="col-formula">q<span class="sub">all</span> = q<span class="sub">u</span> &divide; FS</td>
              <td>มาตรฐานใช้ <strong>FS = 2.5&ndash;3.0</strong> (ต้องเช็กการทรุดตัวร่วมด้วย)</td>
            </tr>
            <tr>
              <td class="col-key">เสาเข็มดินเหนียว (&alpha;-Method)</td>
              <td class="col-formula">Q<span class="sub">s</span> = &alpha; s<span class="sub">u</span> A<span class="sub">s</span> &nbsp;|&nbsp; Q<span class="sub">p</span> = 9 s<span class="sub">u</span> A<span class="sub">p</span></td>
              <td>แรงฝืดผิว + แรงปลายเข็ม (N<span class="sub">c</span>* = 9), ใช้ <strong>FS = 2.5&ndash;3.0</strong></td>
            </tr>
            <tr>
              <td class="col-key">เสาเข็มดินทราย</td>
              <td class="col-formula">f<span class="sub">s</span> = K&sigma;′<span class="sub">v</span> tan&thinsp;&delta; &nbsp;|&nbsp; q<span class="sub">p</span> = &sigma;′<span class="sub">v</span> N<span class="sub">q</span>*</td>
              <td>กรุงเทพฯ นิยมตอกถึงชั้นทรายชั้นแรก (~21 ม.) + Pile Load Test</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ผลของระดับน้ำใต้ดินและแรงฉุดลง (Negative Skin Friction)',
      html: 'หากระดับน้ำใต้ดินสูงขึ้นถึงระดับฐานรากแผ่ ต้องเปลี่ยน &gamma; ในพจน์ 0.5&gamma;BN<span class="sub">&gamma;</span> เป็น <strong>&gamma;′ = &gamma;<span class="sub">sat</span> &minus; &gamma;<span class="sub">w</span></strong> ซึ่งลดกำลังรับน้ำหนักของทรายลงเกือบครึ่ง! และเสาเข็มในดินเหนียวอ่อนที่ถมดินใหม่ต้องคิด <strong>แรงฝืดลบ (Dragload)</strong> เพิ่มในน้ำหนักบรรทุก',
    },
  });
}

// ============================================================
// PART VIII (pp. 42–45): บริหารงานก่อสร้าง
// ============================================================

function renderPage42Pert() {
  const svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p42-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="234" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="20" y="23" font-size="11" font-weight="700" fill="#0e2240">การแจกแจงความน่าจะเป็นของระยะเวลาโครงการ (Normal / Beta Curve)</text>

    <!-- Baseline y = 178, Center mu = Te at x = 285, 1 sigma = 68 px -->
    <!-- +/- 3 sigma shaded band (81..489) -->
    <path d="M 81 178 C 125 177 148 162 175 124 C 205 80 245 48 285 48 C 325 48 365 80 395 124 C 422 162 445 177 489 178 Z" fill="#eff6ff"/>
    <!-- +/- 2 sigma shaded band (149..421) -->
    <path d="M 149 178 L 149 156 C 168 135 190 95 217 72 C 242 52 264 48 285 48 C 306 48 328 52 353 72 C 380 95 402 135 421 156 L 421 178 Z" fill="#dbeafe"/>
    <!-- +/- 1 sigma shaded band (217..353) -->
    <path d="M 217 178 L 217 74 C 242 54 264 48 285 48 C 306 48 328 54 353 74 L 353 178 Z" fill="#93c5fd" opacity="0.72"/>

    <!-- Bell Curve Stroke -->
    <path d="M 55 178 C 110 178 140 166 175 124 C 208 80 245 48 285 48 C 325 48 362 80 395 124 C 430 166 460 178 515 178" fill="none" stroke="#1e3a8a" stroke-width="2.6"/>

    <!-- Center Mean Line (Te / te) -->
    <line x1="285" y1="42" x2="285" y2="178" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="285" y="38" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">ค่าเฉลี่ย te (หรือ Te)</text>

    <!-- Target Ts Marker at +1 sigma (x=353) -->
    <line x1="353" y1="74" x2="353" y2="178" stroke="#059669" stroke-width="1.8"/>
    <circle cx="353" cy="178" r="3.8" fill="#059669"/>
    <rect x="366" y="74" width="118" height="32" rx="6" fill="#ecfdf5" stroke="#86efac"/>
    <text x="425" y="87" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">ที่ Z = +1.0 (Ts = Te+&sigma;P)</text>
    <text x="425" y="100" text-anchor="middle" font-size="8.8" font-weight="700" fill="#059669">โอกาสเสร็จทัน = 84.1%</text>

    <!-- Horizontal Base Axis -->
    <line x1="40" y1="178" x2="535" y2="178" stroke="#0e2240" stroke-width="1.6"/>

    <!-- Sigma Ticks & Labels -->
    <g font-size="8.6" font-weight="700" text-anchor="middle" fill="#334155">
      <line x1="81" y1="174" x2="81" y2="182" stroke="#0e2240"/>
      <text x="81" y="193">&minus;3&sigma; (t<tspan font-size="7" dy="1.5">o</tspan><tspan dy="-1.5">)</tspan></text>

      <line x1="149" y1="174" x2="149" y2="182" stroke="#0e2240"/>
      <text x="149" y="193">&minus;2&sigma;</text>

      <line x1="217" y1="174" x2="217" y2="182" stroke="#0e2240"/>
      <text x="217" y="193">&minus;1&sigma;</text>

      <text x="285" y="193" fill="#dc2626">te (0&sigma;)</text>

      <line x1="353" y1="174" x2="353" y2="182" stroke="#059669"/>
      <text x="353" y="193" fill="#059669">+1&sigma;</text>

      <line x1="421" y1="174" x2="421" y2="182" stroke="#0e2240"/>
      <text x="421" y="193">+2&sigma;</text>

      <line x1="489" y1="174" x2="489" y2="182" stroke="#0e2240"/>
      <text x="489" y="193">+3&sigma; (t<tspan font-size="7" dy="1.5">p</tspan><tspan dy="-1.5">)</tspan></text>
    </g>

    <!-- Percentage Band Annotations -->
    <text x="285" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">&plusmn;1&sigma; = 68.3%</text>

    <!-- +/- 2 sigma bracket -->
    <line x1="152" y1="206" x2="418" y2="206" stroke="#2563eb" stroke-width="1.4" marker-start="url(#p42-arr)" marker-end="url(#p42-arr)"/>
    <rect x="242" y="198" width="86" height="15" rx="4" fill="#dbeafe"/>
    <text x="285" y="209" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e40af">&plusmn;2&sigma; = 95.4%</text>

    <!-- +/- 3 sigma bracket -->
    <line x1="84" y1="224" x2="486" y2="224" stroke="#475569" stroke-width="1.3" marker-start="url(#p42-arr)" marker-end="url(#p42-arr)"/>
    <rect x="234" y="216" width="102" height="15" rx="4" fill="#e2e8f0"/>
    <text x="285" y="227" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">&plusmn;3&sigma; = 99.7% (ช่วง 6&sigma;)</text>

    <!-- tm marker note -->
    <rect x="498" y="42" width="86" height="64" rx="7" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="541" y="57" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">เวลา 3 ค่า</text>
    <text x="506" y="72" font-size="8.2" fill="#059669"><tspan font-weight="700">to</tspan> = เร็วสุด</text>
    <text x="506" y="85" font-size="8.2" fill="#1d4ed8"><tspan font-weight="700">tm</tspan> = ปกติ (มากสุด)</text>
    <text x="506" y="98" font-size="8.2" fill="#dc2626"><tspan font-weight="700">tp</tspan> = ช้าสุด</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VIII',
    sectionName: 'บริหารงานก่อสร้าง',
    badge: 'บริหารงาน',
    title: 'PERT และความน่าจะเป็น',
    subtitle: 'การประมาณเวลางานแบบ 3 ค่า (Three-Point Estimate) และคำนวณโอกาสเสร็จทันสัญญา',
    pageNum: '42',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ค่าที่ต้องการคำนวณ</th>
              <th style="width:35%;">สูตร PERT ที่ออกสอบ</th>
              <th style="width:38%;">หลักจำและข้อควรระวัง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">เวลาคาดหวัง (t<span class="sub">e</span>)</td>
              <td class="col-formula">t<span class="sub">e</span> = (t<span class="sub">o</span> + 4t<span class="sub">m</span> + t<span class="sub">p</span>) &divide; 6</td>
              <td>ให้น้ำหนักเวลาปกติ (t<span class="sub">m</span>) สูงสุดถึง 4 เท่าตามการแจกแจง Beta</td>
            </tr>
            <tr>
              <td class="col-key">ส่วนเบี่ยงเบนกิจกรรม (&sigma;)</td>
              <td class="col-formula">&sigma; = (t<span class="sub">p</span> &minus; t<span class="sub">o</span>) &divide; 6</td>
              <td>ช่วง t<span class="sub">o</span> ถึง t<span class="sub">p</span> ครอบคลุม 6&sigma; · <strong>ห้ามนำ &sigma; มาบวกกันตรงๆ!</strong></td>
            </tr>
            <tr>
              <td class="col-key">ความแปรปรวนกิจกรรม (V)</td>
              <td class="col-formula">V = &sigma;<span class="sup">2</span> = [(t<span class="sub">p</span> &minus; t<span class="sub">o</span>) &divide; 6]<span class="sup">2</span></td>
              <td>บวกกันได้เฉพาะค่า <strong>ความแปรปรวน (Variance)</strong> เท่านั้น</td>
            </tr>
            <tr>
              <td class="col-key">ส่วนเบี่ยงเบนโครงการ (&sigma;<span class="sub">P</span>)</td>
              <td class="col-formula">&sigma;<span class="sub">P</span> = &radic;(&Sigma;V<span class="sub">CP</span>)</td>
              <td>รวมเฉพาะความแปรปรวนของกิจกรรมบน <strong>สายงานวิกฤต (CP)</strong></td>
            </tr>
            <tr>
              <td class="col-key">ค่ามาตรฐาน Z-Score</td>
              <td class="col-formula">Z = (T<span class="sub">s</span> &minus; T<span class="sub">e</span>) &divide; &sigma;<span class="sub">P</span></td>
              <td>Z=0 &rarr; 50% · Z=+1 &rarr; <strong>84.1%</strong> · Z=+2 &rarr; <strong>97.7%</strong> · Z=&minus;1 &rarr; 15.9%</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณ PERT ในห้องสอบ',
      html: 'กิจกรรมหนึ่งมี t<span class="sub">o</span> = 4, t<span class="sub">m</span> = 6, t<span class="sub">p</span> = 14 วัน &rarr; <strong>t<span class="sub">e</span> = (4 + 24 + 14) &divide; 6 = 7 วัน</strong>, &sigma; = (14&minus;4)/6 = 1.67 วัน, V = 2.78<br/>หากโครงการมี T<span class="sub">e</span> = 30 วัน, &sigma;<span class="sub">P</span> = 2 วัน และกำหนดส่ง T<span class="sub">s</span> = 32 วัน &rarr; <strong>Z = (32&minus;30)/2 = +1.0</strong> โอกาสเสร็จทันคือ <strong>84.1%</strong>',
    },
  });
}

function renderPage43SCurveEvm() {
  const svg = `
  <svg viewBox="0 0 600 248" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p43-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="240" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="20" y="23" font-size="11" font-weight="700" fill="#0e2240">กราฟ S-Curve ควบคุมต้นทุนและเวลาด้วย Earned Value (EVM)</text>

    <!-- Chart area x=62..435, y=38..210 -->
    <rect x="62" y="38" width="373" height="172" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <g stroke="#f1f5f9" stroke-width="1">
      <line x1="62" y1="74" x2="435" y2="74"/>
      <line x1="62" y1="112" x2="435" y2="112"/>
      <line x1="62" y1="150" x2="435" y2="150"/>
      <line x1="62" y1="184" x2="435" y2="184"/>
      <line x1="155" y1="38" x2="155" y2="210"/>
      <line x1="248" y1="38" x2="248" y2="210"/>
      <line x1="341" y1="38" x2="341" y2="210"/>
    </g>

    <!-- Status Date Vertical Line at x = 316 -->
    <line x1="316" y1="38" x2="316" y2="210" stroke="#475569" stroke-width="1.5" stroke-dasharray="5 3"/>
    <rect x="275" y="213" width="84" height="16" rx="4" fill="#e2e8f0"/>
    <text x="317" y="224" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0e2240">วันประเมิน (Now)</text>

    <!-- BAC horizontal ref line at y = 68 -->
    <line x1="62" y1="68" x2="424" y2="68" stroke="#93c5fd" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="56" y="72" text-anchor="end" font-size="8.8" font-weight="700" fill="#1d4ed8">BAC</text>

    <!-- EAC horizontal ref line at y = 44 -->
    <line x1="62" y1="44" x2="424" y2="44" stroke="#fca5a5" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="56" y="48" text-anchor="end" font-size="8.8" font-weight="700" fill="#dc2626">EAC</text>

    <!-- 1. PV (Planned Value / BCWS) — Blue S-Curve from (62,210) through (316,104) to (424,68) -->
    <path d="M 62 210 C 138 206 186 164 248 134 C 282 118 302 109 316 104 C 356 88 392 70 424 68" fill="none" stroke="#2563eb" stroke-width="2.8"/>
    <circle cx="316" cy="104" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
    <circle cx="424" cy="68" r="4" fill="#2563eb"/>
    <text x="208" y="138" font-size="9.5" font-weight="700" fill="#1d4ed8">PV (BCWS)</text>

    <!-- 2. AC (Actual Cost / ACWP) — Red Curve ABOVE PV up to Status Date (316,78), plus dashed forecast to EAC (424,44) -->
    <path d="M 62 210 C 134 198 182 146 248 110 C 278 94 298 84 316 78" fill="none" stroke="#dc2626" stroke-width="2.8"/>
    <path d="M 316 78 C 352 64 388 48 424 44" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 3"/>
    <circle cx="316" cy="78" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
    <circle cx="424" cy="44" r="4" fill="#dc2626"/>
    <text x="204" y="102" font-size="9.5" font-weight="700" fill="#dc2626">AC (ACWP)</text>

    <!-- 3. EV (Earned Value / BCWP) — Green Curve BELOW PV up to Status Date (316,144) -->
    <path d="M 62 210 C 148 208 202 186 258 164 C 284 154 302 148 316 144" fill="none" stroke="#16a34a" stroke-width="2.8"/>
    <circle cx="316" cy="144" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
    <text x="228" y="190" font-size="9.5" font-weight="700" fill="#15803d">EV (BCWP)</text>

    <!-- SV Gap Bracket (EV=144 to PV=104) on right of Status Date -->
    <line x1="330" y1="106" x2="330" y2="142" stroke="#2563eb" stroke-width="2" marker-start="url(#p43-arr)" marker-end="url(#p43-arr)"/>
    <rect x="336" y="114" width="88" height="22" rx="4" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="380" y="128" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e40af">SV = EV &minus; PV &lt; 0</text>

    <!-- CV Gap Bracket (EV=144 to AC=78) slightly further right -->
    <line x1="316" y1="78" x2="452" y2="78" stroke="#dc2626" stroke-width="1" stroke-dasharray="2 2"/>
    <line x1="316" y1="144" x2="452" y2="144" stroke="#16a34a" stroke-width="1" stroke-dasharray="2 2"/>
    <line x1="446" y1="81" x2="446" y2="141" stroke="#dc2626" stroke-width="2.2" marker-start="url(#p43-arr)" marker-end="url(#p43-arr)"/>

    <!-- Right Legend & Interpretation Box -->
    <rect x="458" y="38" width="128" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="458" y="38" width="128" height="23" rx="8" fill="#0e2240"/>
    <text x="522" y="53" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">อ่านกราฟใน 5 วิ</text>

    <g font-size="8.4" fill="#334155">
      <circle cx="470" cy="76" r="4" fill="#dc2626"/>
      <text x="480" y="79"><tspan font-weight="700" fill="#dc2626">AC</tspan> = จ่ายเงินจริง</text>
      <circle cx="470" cy="94" r="4" fill="#2563eb"/>
      <text x="480" y="97"><tspan font-weight="700" fill="#2563eb">PV</tspan> = แผนที่ตั้งไว้</text>
      <circle cx="470" cy="112" r="4" fill="#16a34a"/>
      <text x="480" y="115"><tspan font-weight="700" fill="#16a34a">EV</tspan> = มูลค่างานจริง</text>
    </g>
    <line x1="466" y1="126" x2="578" y2="126" stroke="#e2e8f0"/>
    <rect x="466" y="133" width="112" height="31" rx="5" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="522" y="146" text-anchor="middle" font-size="8.4" font-weight="700" fill="#b91c1c">CV = EV &minus; AC &lt; 0</text>
    <text x="522" y="159" text-anchor="middle" font-size="8" fill="#991b1b">ใช้งบเกินแผน!</text>

    <rect x="466" y="170" width="112" height="31" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="522" y="183" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1e40af">SV = EV &minus; PV &lt; 0</text>
    <text x="522" y="196" text-anchor="middle" font-size="8" fill="#1e40af">งานล่าช้ากว่าแผน!</text>

    <!-- Axes -->
    <line x1="62" y1="36" x2="62" y2="210" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="62" y1="210" x2="438" y2="210" stroke="#0e2240" stroke-width="1.6"/>
    <text x="20" y="126" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0e2240" transform="rotate(-90 20 126)">ต้นทุนสะสม / มูลค่างาน</text>
    <text x="200" y="236" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0e2240">ระยะเวลาโครงการ (Time)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VIII',
    sectionName: 'บริหารงานก่อสร้าง',
    badge: 'บริหารงาน',
    title: 'S-Curve และ Earned Value',
    subtitle: 'การติดตามความก้าวหน้าและต้นทุนก่อสร้างด้วยวิธีมูลค่างานที่ทำได้ (EVM)',
    pageNum: '43',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:26%;">ดัชนี / ตัวชี้วัด EVM</th>
              <th style="width:32%;">สูตรคำนวณ (EV ตัวตั้งเสมอ)</th>
              <th style="width:42%;">การแปลผลสถานะโครงการ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ผลต่างต้นทุน (CV)</td>
              <td class="col-formula">CV = EV &minus; AC</td>
              <td>CV &gt; 0 ประหยัดงบ (Under Budget) · CV &lt; 0 <strong>งบบานปลาย</strong></td>
            </tr>
            <tr>
              <td class="col-key">ผลต่างเวลา (SV)</td>
              <td class="col-formula">SV = EV &minus; PV</td>
              <td>SV &gt; 0 เร็วกว่าแผน (Ahead) · SV &lt; 0 <strong>ล่าช้ากว่าแผน</strong></td>
            </tr>
            <tr>
              <td class="col-key">ดัชนีต้นทุน (CPI)</td>
              <td class="col-formula">CPI = EV &divide; AC</td>
              <td><strong>CPI &gt; 1</strong> คุ้มงบ · <strong>CPI &lt; 1</strong> จ่ายเกินมูลค่างานที่ได้</td>
            </tr>
            <tr>
              <td class="col-key">ดัชนีเวลา (SPI)</td>
              <td class="col-formula">SPI = EV &divide; PV</td>
              <td><strong>SPI &gt; 1</strong> เร็วกว่าแผน · <strong>SPI &lt; 1</strong> ทำงานได้ช้ากว่าแผน</td>
            </tr>
            <tr>
              <td class="col-key">งบคาดการณ์จบงาน (EAC)</td>
              <td class="col-formula">EAC = BAC &divide; CPI</td>
              <td>ประมาณการงบรวมเมื่อจบงาน (BAC = งบประมาณโครงการตั้งต้น)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ท่องให้แม่น "&gt; 1 ดี / &lt; 1 เกินงบหรือล่าช้า"',
      html: 'ทุกสูตร EVM ให้วาง <strong>EV เป็นตัวตั้ง</strong> เสมอ · <strong>ตัวอย่าง:</strong> งบตั้งต้น BAC = 20 ล้าน ณ เดือนที่ 4 มี PV = 10 ล้าน, EV = 8 ล้าน, AC = 10 ล้าน &rarr; <strong>CPI = 8/10 = 0.80</strong> (เกินงบ), <strong>SPI = 8/10 = 0.80</strong> (ล่าช้า) และคาดว่าจะจบโครงการที่งบ <strong>EAC = 20 / 0.80 = 25 ล้านบาท</strong>',
    },
  });
}

function renderPage44ConcreteQc() {
  const svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p44-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p44-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.8" markerHeight="5.8" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- ===== LEFT PANEL: SLUMP CONE TEST ===== -->
    <rect x="4" y="4" width="314" height="237" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="161" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">1. การทดสอบค่ายุบตัว (Slump Test · ASTM C143)</text>

    <!-- Base plate -->
    <rect x="24" y="196" width="276" height="6" rx="2" fill="#64748b"/>

    <!-- Left: Upright Slump Cone (height=120px -> 30cm, top=40px -> 10cm, bottom=80px -> 20cm) -->
    <!-- Center x = 92, top y = 76, bottom y = 196 -->
    <polygon points="72,76 112,76 132,196 52,196" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.7"/>
    <!-- 3 layers dashed lines -->
    <line x1="65" y1="116" x2="119" y2="116" stroke="#64748b" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="59" y1="156" x2="125" y2="156" stroke="#64748b" stroke-width="1" stroke-dasharray="3 2"/>
    <text x="92" y="100" text-anchor="middle" font-size="8" font-weight="600" fill="#334155">ชั้น 3 (25 ครั้ง)</text>
    <text x="92" y="140" text-anchor="middle" font-size="8" font-weight="600" fill="#334155">ชั้น 2 (25 ครั้ง)</text>
    <text x="92" y="180" text-anchor="middle" font-size="8" font-weight="600" fill="#334155">ชั้น 1 (25 ครั้ง)</text>

    <!-- Cone Dimensions: Top 10cm, Bottom 20cm, Height 30cm -->
    <line x1="72" y1="62" x2="112" y2="62" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p44-arr)" marker-end="url(#p44-arr)"/>
    <text x="92" y="55" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">10 ซม.</text>

    <line x1="52" y1="214" x2="132" y2="214" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p44-arr)" marker-end="url(#p44-arr)"/>
    <text x="92" y="229" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">ฐาน 20 ซม.</text>

    <line x1="36" y1="76" x2="36" y2="196" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p44-arr)" marker-end="url(#p44-arr)"/>
    <text x="27" y="140" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240" transform="rotate(-90 27 140)">สูง 30 ซม.</text>

    <!-- Right: Slumped Concrete + Reference Rod -->
    <!-- Original cone outline dashed -->
    <polygon points="212,76 252,76 272,196 192,196" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- Slumped concrete mound (top around y=120 -> drop = 44px) -->
    <path d="M 182 196 Q 192 126 218 122 L 246 122 Q 272 126 282 196 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
    <!-- Gravel dots inside concrete -->
    <g fill="#64748b">
      <circle cx="212" cy="146" r="2.2"/><circle cx="238" cy="154" r="2.5"/><circle cx="222" cy="176" r="2.3"/>
      <circle cx="254" cy="172" r="2"/><circle cx="204" cy="180" r="2.2"/><circle cx="244" cy="136" r="2"/>
    </g>
    <!-- Horizontal straightedge rod at top height y=76 -->
    <line x1="168" y1="76" x2="294" y2="76" stroke="#1e40af" stroke-width="2.4"/>
    <text x="232" y="68" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1e40af">เหล็กกระทุ้งพาดระดับ 30 ซม.</text>

    <!-- Slump drop measurement arrow -->
    <line x1="232" y1="80" x2="232" y2="119" stroke="#dc2626" stroke-width="2.2" marker-start="url(#p44-red)" marker-end="url(#p44-red)"/>
    <rect x="242" y="88" width="66" height="22" rx="5" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="275" y="102" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b91c1c">ค่า Slump</text>
    <text x="232" y="229" text-anchor="middle" font-size="8.4" font-weight="600" fill="#475569">วัดระยะยุบตัวที่ยอดกรวย</text>

    <!-- ===== RIGHT PANEL: CURING STRENGTH TIMELINE ===== -->
    <rect x="326" y="4" width="270" height="237" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="461" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">2. การพัฒนากำลังอัดตามอายุบ่ม (Type I)</text>

    <!-- Chart area: x=372..576, y=44..194 -->
    <rect x="372" y="44" width="204" height="150" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Grid lines: 100% -> y=60, 70% -> y=100, 40% -> y=140, 0% -> y=194 -->
    <g stroke="#f1f5f9" stroke-width="1">
      <line x1="372" y1="60" x2="576" y2="60"/>
      <line x1="372" y1="100" x2="576" y2="100"/>
      <line x1="372" y1="140" x2="576" y2="140"/>
      <line x1="422" y1="44" x2="422" y2="194"/>
      <line x1="472" y1="44" x2="472" y2="194"/>
      <line x1="546" y1="44" x2="546" y2="194"/>
    </g>

    <!-- 100% fc' horizontal target dashed line -->
    <line x1="372" y1="60" x2="576" y2="60" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="4 3"/>

    <!-- Strength Gain Curve: (0,0)=(372,194), (3d,40%)=(398,140), (7d,68%)=(424,102), (14d,88%)=(474,76), (28d,100%)=(546,60), (56d)=(574,55) -->
    <path d="M 372 194 Q 392 142 424 102 Q 466 72 546 60 L 574 56" fill="none" stroke="#2563eb" stroke-width="2.8"/>

    <!-- Key points: 7 days & 28 days -->
    <circle cx="424" cy="102" r="4.8" fill="#ea580c" stroke="#ffffff" stroke-width="1.5"/>
    <line x1="424" y1="102" x2="424" y2="194" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="3 3"/>
    <rect x="431" y="106" width="84" height="24" rx="5" fill="#fff7ed" stroke="#fed7aa"/>
    <text x="473" y="117" text-anchor="middle" font-size="8.4" font-weight="700" fill="#c2410c">7 วัน &approx; 65&ndash;70%</text>
    <text x="473" y="127" text-anchor="middle" font-size="7.6" fill="#9a3412">(บ่มชื้นขั้นต่ำ)</text>

    <circle cx="546" cy="60" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
    <line x1="546" y1="60" x2="546" y2="194" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3 3"/>
    <rect x="478" y="45" width="90" height="19" rx="5" fill="#ecfdf5" stroke="#86efac"/>
    <text x="523" y="58" text-anchor="middle" font-size="8.6" font-weight="700" fill="#065f46">28 วัน = 100% f'c</text>

    <!-- Mini Cylinder Icon in bottom right of chart -->
    <g transform="translate(524, 136)">
      <ellipse cx="18" cy="6" rx="14" ry="4.5" fill="#cbd5e1" stroke="#334155" stroke-width="1.2"/>
      <path d="M 4 6 L 4 38 A 14 4.5 0 0 0 32 38 L 32 6" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
      <text x="18" y="26" text-anchor="middle" font-size="7.2" font-weight="700" fill="#0e2240">&Oslash;15&times;30</text>
      <text x="18" y="51" text-anchor="middle" font-size="7.5" fill="#475569">แท่งทรงกระบอก</text>
    </g>

    <!-- Axes -->
    <line x1="372" y1="42" x2="372" y2="194" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="372" y1="194" x2="578" y2="194" stroke="#0e2240" stroke-width="1.6"/>

    <!-- Axis Ticks -->
    <g font-size="8.4" fill="#475569" text-anchor="middle">
      <text x="372" y="207">0</text>
      <text x="424" y="207" font-weight="700" fill="#ea580c">7</text>
      <text x="474" y="207">14</text>
      <text x="546" y="207" font-weight="700" fill="#16a34a">28</text>
      <text x="474" y="227" font-size="9" font-weight="700" fill="#0e2240">อายุคอนกรีต (วัน)</text>
    </g>
    <g font-size="8.2" fill="#475569" text-anchor="end">
      <text x="367" y="197">0%</text>
      <text x="367" y="143">40%</text>
      <text x="367" y="103">70%</text>
      <text x="367" y="63" font-weight="700" fill="#16a34a">100%</text>
    </g>
    <text x="339" y="120" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240" transform="rotate(-90 339 120)">กำลังอัด (% f'c)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VIII',
    sectionName: 'บริหารงานก่อสร้าง',
    badge: 'บริหารงาน',
    title: 'ควบคุมคุณภาพคอนกรีตหน้างาน',
    subtitle: 'การตรวจรับคอนกรีตสด ค่า Slump การจี้เขย่า และการบ่มเพื่อให้ได้กำลังตามแบบ',
    pageNum: '44',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อควบคุมคุณภาพ</th>
              <th style="width:38%;">เกณฑ์มาตรฐานหน้างาน</th>
              <th style="width:38%;">เหตุผลทางวิศวกรรม &amp; ข้อห้าม</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">อัตราส่วนน้ำ/ปูน (w/c)</td>
              <td class="col-formula">w/c ต่ำ &rarr; กำลังสูง (ทั่วไป 0.40&ndash;0.55)</td>
              <td><strong>ห้ามเติมน้ำหน้างานเด็ดขาด!</strong> เพราะเพิ่ม w/c ทำให้กำลังตกและแตกร้าว</td>
            </tr>
            <tr>
              <td class="col-key">ค่า Slump ที่เหมาะสม</td>
              <td>ฐานราก 5&ndash;10 · คาน/เสา 7.5&ndash;12.5 · ปั๊ม 12.5&ndash;17.5 ซม.</td>
              <td>วัดความสามารถเทได้ (Workability) ไม่ได้วัดกำลังอัดโดยตรง</td>
            </tr>
            <tr>
              <td class="col-key">เวลาเทหลังผสม</td>
              <td class="col-formula">ไม่เกิน 90 นาที (หรือ 300 รอบโม่)</td>
              <td>ต้องเทก่อนปูนเริ่มก่อตัว · ระยะปล่อยเทดิ่งไม่เกิน 1.5 ม. กันหินแยกตัว</td>
            </tr>
            <tr>
              <td class="col-key">การจี้เขย่า (Vibrator)</td>
              <td>จี้แนวดิ่ง 5&ndash;15 วินาที/จุด ระยะห่าง ~1.5R</td>
              <td>ไล่ฟองอากาศ ห้ามจี้นานจนน้ำลอยแยกตัว และห้ามใช้หัวจี้ลากคอนกรีต</td>
            </tr>
            <tr>
              <td class="col-key">การบ่มคอนกรีต (Curing)</td>
              <td class="col-formula">บ่มชื้นต่อเนื่อง &ge; 7 วัน (ปูน Type I)</td>
              <td>รักษาความชื้นให้ปฏิกิริยา Hydration สมบูรณ์ (ขังน้ำ/กระสอบเปียก/น้ำยาบ่ม)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · แท่งตัวอย่างคอนกรีตและเกณฑ์ผ่านมาตรฐาน',
      html: 'แท่งทรงกระบอกมาตรฐาน <strong>&Oslash;15 &times; 30 ซม.</strong> (Cylinder) ให้กำลังอัดประมาณ <strong>0.80 เท่า</strong> ของลูกบาศก์ 15 &times; 15 &times; 15 ซม. (Cube) · ผลกด 28 วันจะผ่านเกณฑ์เมื่อค่าเฉลี่ย 3 ชุดติดกัน <strong>&ge; f<span class="sub">c</span>′</strong> และไม่มีชุดใดต่ำกว่า f<span class="sub">c</span>′ &minus; 35 ksc',
    },
  });
}

function renderPage45SafetyContracts() {
  const svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <!-- ===== LEFT PANEL: HIERARCHY OF HAZARD CONTROLS ===== -->
    <rect x="4" y="4" width="286" height="237" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="147" y="22" text-anchor="middle" font-size="10.6" font-weight="700" fill="#0e2240">1. ลำดับขั้นควบคุมความปลอดภัย (Safety)</text>
    <text x="147" y="36" text-anchor="middle" font-size="8.4" font-weight="600" fill="#059669">&uarr; มีประสิทธิภาพสูงสุด (แก้ที่ต้นเหตุ)</text>

    <!-- Inverted Pyramid 5 tiers (center x = 147) -->
    <!-- Tier 1: Elimination -->
    <polygon points="24,44 270,44 252,75 42,75" fill="#15803d"/>
    <text x="147" y="63.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">1. ขจัดอันตราย (Elimination)</text>

    <!-- Tier 2: Substitution -->
    <polygon points="44,79 250,79 232,110 62,110" fill="#0d9488"/>
    <text x="147" y="98.5" text-anchor="middle" font-size="9.3" font-weight="700" fill="#ffffff">2. ทดแทนด้วยวิธีปลอดภัย (Substitution)</text>

    <!-- Tier 3: Engineering Controls -->
    <polygon points="64,114 230,114 212,145 82,145" fill="#2563eb"/>
    <text x="147" y="133.5" text-anchor="middle" font-size="9.1" font-weight="700" fill="#ffffff">3. วิศวกรรม (ราวกันตก/ค้ำยัน)</text>

    <!-- Tier 4: Administrative Controls -->
    <polygon points="84,149 210,149 192,180 102,180" fill="#d97706"/>
    <text x="147" y="168.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">4. บริหารจัดการ / จป. / ป้ายเตือน</text>

    <!-- Tier 5: PPE -->
    <polygon points="104,184 190,184 147,218" fill="#dc2626"/>
    <text x="147" y="201" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">5. PPE</text>

    <text x="147" y="232" text-anchor="middle" font-size="8.3" font-weight="700" fill="#b91c1c">&darr; ปราการด่านสุดท้าย (หมวก/รองเท้า/สายรัดกันตก)</text>

    <!-- ===== RIGHT PANEL: 3 MAIN CONSTRUCTION CONTRACTS ===== -->
    <rect x="298" y="4" width="298" height="237" rx="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="447" y="22" text-anchor="middle" font-size="10.6" font-weight="700" fill="#0e2240">2. สัญญาก่อสร้างหลัก &amp; การกระจายความเสี่ยง</text>

    <!-- Risk axis header -->
    <rect x="312" y="32" width="270" height="20" rx="5" fill="#e2e8f0"/>
    <text x="322" y="45.5" font-size="8.4" font-weight="700" fill="#1e40af">&larr; ความเสี่ยงฝั่งผู้ว่าจ้าง (Owner)</text>
    <text x="572" y="45.5" text-anchor="end" font-size="8.4" font-weight="700" fill="#b91c1c">ผู้รับเหมา (Contractor) &rarr;</text>

    <!-- Contract 1: Lump Sum -->
    <rect x="312" y="60" width="270" height="52" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/>
    <text x="322" y="76" font-size="9.6" font-weight="700" fill="#991b1b">1. สัญญาเหมาจ่าย (Lump Sum)</text>
    <text x="572" y="76" text-anchor="end" font-size="8.2" font-weight="600" fill="#64748b">แบบสมบูรณ์ 100%</text>
    <!-- Risk bar -->
    <rect x="322" y="84" width="46" height="11" rx="3" fill="#93c5fd"/>
    <rect x="370" y="84" width="202" height="11" rx="3" fill="#ef4444"/>
    <text x="471" y="92.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="#ffffff">ผู้รับเหมารับความเสี่ยงด้านราคาสูงสุด</text>
    <text x="322" y="106" font-size="7.8" fill="#475569">เจ้าของงานรู้ยอดงบแน่นอนตั้งแต่เริ่ม</text>

    <!-- Contract 2: Unit Price -->
    <rect x="312" y="120" width="270" height="52" rx="8" fill="#ffffff" stroke="#fde047" stroke-width="1.4"/>
    <text x="322" y="136" font-size="9.6" font-weight="700" fill="#92400e">2. สัญญาราคาต่อหน่วย (Unit Price)</text>
    <text x="572" y="136" text-anchor="end" font-size="8.2" font-weight="600" fill="#64748b">วัดปริมาณงานจริง</text>
    <!-- Risk bar 50/50 -->
    <rect x="322" y="144" width="124" height="11" rx="3" fill="#3b82f6"/>
    <rect x="448" y="144" width="124" height="11" rx="3" fill="#f59e0b"/>
    <text x="384" y="152.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="#ffffff">เจ้าของรับความเสี่ยงปริมาณ</text>
    <text x="510" y="152.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="#ffffff">ผู้รับเหมารับราคา/หน่วย</text>
    <text x="322" y="166" font-size="7.8" fill="#475569">เหมาะกับงานถนน งานขุดดิน งานเสาเข็ม</text>

    <!-- Contract 3: Cost-Plus -->
    <rect x="312" y="180" width="270" height="52" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/>
    <text x="322" y="196" font-size="9.6" font-weight="700" fill="#1e40af">3. ต้นทุนบวกกำไร (Cost-Plus)</text>
    <text x="572" y="196" text-anchor="end" font-size="8.2" font-weight="600" fill="#64748b">งานเร่งด่วน/ซ่อมแซม</text>
    <!-- Risk bar -->
    <rect x="322" y="204" width="202" height="11" rx="3" fill="#2563eb"/>
    <rect x="526" y="204" width="46" height="11" rx="3" fill="#fca5a5"/>
    <text x="423" y="212.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="#ffffff">ผู้ว่าจ้างรับความเสี่ยงงบบานปลายสูงสุด</text>
    <text x="322" y="226" font-size="7.8" fill="#475569">เริ่มงานได้ทันทีแม้แบบยังไม่เสร็จสมบูรณ์</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VIII',
    sectionName: 'บริหารงานก่อสร้าง',
    badge: 'บริหารงาน',
    title: 'ความปลอดภัยและสัญญาก่อสร้าง',
    subtitle: 'ลำดับขั้นควบคุมอันตรายในไซต์งาน กฎหมาย จป. และเงื่อนไขสัญญาก่อสร้างหลัก',
    pageNum: '45',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:25%;">เงื่อนไขสัญญา / ความปลอดภัย</th>
              <th style="width:35%;">สาระสำคัญและตัวเลขมาตรฐาน</th>
              <th style="width:40%;">จุดออกสอบและการใช้งานจริง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">Lump Sum / Unit / Cost+</td>
              <td>เหมาจ่าย · ราคาต่อหน่วย · ต้นทุน+กำไร</td>
              <td>เลือกตามความสมบูรณ์ของแบบและการจัดสรรความเสี่ยงงบประมาณ</td>
            </tr>
            <tr>
              <td class="col-key">เงินประกันผลงาน (Retention)</td>
              <td class="col-formula">หัก 5&ndash;10% จากงวดงาน</td>
              <td>เก็บประกันความชำรุดบกพร่อง คืนเมื่อครบระยะประกัน (มัก 1&ndash;2 ปี)</td>
            </tr>
            <tr>
              <td class="col-key">ค่าปรับล่าช้า (LD)</td>
              <td class="col-formula">0.01&ndash;0.10% ของมูลค่าสัญญา/วัน</td>
              <td>Liquidated Damages คิดเมื่อผู้รับเหมาส่งมอบงานช้ากว่าสัญญา</td>
            </tr>
            <tr>
              <td class="col-key">งานเพิ่ม–ลด (VO)</td>
              <td>Variation Order เป็นลายลักษณ์อักษร</td>
              <td>ต้องได้รับการอนุมัติจากผู้ว่าจ้างก่อนดำเนินการเพื่อเบิกงวดได้</td>
            </tr>
            <tr>
              <td class="col-key">ความปลอดภัย &amp; จป.</td>
              <td>ทำงานที่สูง <strong>&ge; 2 ม.</strong> ต้องมีกันตก/Harness</td>
              <td>ตั้ง จป.วิชาชีพ/เทคนิคตามกฎหมาย และตรวจรับรองปั้นจั่น (ปจ.1/ปจ.2)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ · หน้าที่และอำนาจด้านความปลอดภัยของวิศวกรควบคุมงาน',
      html: 'ตามจรรยาบรรณวิชาชีพและกฎหมายควบคุมอาคาร วิศวกรต้องตรวจสอบเสถียรภาพของนั่งร้าน ค้ำยัน และบ่อขุดดินเสมอ หากพบอันตรายมีหน้าที่ <strong>สั่งหยุดงานทันที</strong> · จำไว้ว่า <strong>PPE คือปราการด่านสุดท้าย</strong> ต้องขจัดหรือควบคุมทางวิศวกรรมก่อนเสมอ',
    },
  });
}

// ============================================================
// REVIEW & MASTER REFERENCE (pp. 46–50)
// ============================================================

function renderPage46Quiz1() {
  return renderInteriorPage({
    sectionRoman: '★',
    sectionName: 'คำถามและการทบทวน',
    badge: 'ทบทวน',
    title: 'คำถามทบทวน (1)',
    subtitle: 'แนวข้อสอบหมวดกฎหมาย กลศาสตร์ และกำลังวัสดุ พร้อมเฉลยและวิธีคิด',
    pageNum: '46',
    bodyHtml: `
      <div class="quiz-list">
        <div class="quiz-item">
          <div class="quiz-q">1. (พ.ร.บ.วิศวกร พ.ศ. 2542) ใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุมระดับภาคีวิศวกรโยธา มีอายุกี่ปี และเกณฑ์สอบผ่านความรู้ต้องได้คะแนนไม่น้อยกว่าร้อยละเท่าใดในแต่ละหมวดวิชา?</div>
          <div class="quiz-choices">
            <div>ก. อายุ 3 ปี / สอบผ่าน &ge; 50%</div>
            <div>ข. อายุ 5 ปี / สอบผ่าน &ge; 60%</div>
            <div>ค. อายุ 5 ปี / สอบผ่าน &ge; 70%</div>
            <div>ง. อายุ 10 ปี / สอบผ่าน &ge; 60%</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ข.</strong> ใบอนุญาตระดับภาคีวิศวกรมีอายุ <strong>5 ปี</strong> นับแต่วันออก และต้องสอบผ่านเกณฑ์ความรู้ <strong>&ge; 60%</strong> ทุกหมวดวิชาจึงจะขึ้นทะเบียนได้</div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">2. (สมดุลและแรงเสียดทาน) กล่องหนัก 200 N วางบนพื้นราบที่มี &mu;<span class="sub">s</span> = 0.35 หากออกแรงผลักในแนวราบ P = 60 N แรงเสียดทานที่เกิดขึ้นจริงมีขนาดเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. 50 N (วัตถุหยุดนิ่ง)</div>
            <div>ข. 60 N (วัตถุหยุดนิ่ง)</div>
            <div>ค. 70 N (วัตถุหยุดนิ่ง)</div>
            <div>ง. 70 N (วัตถุเริ่มไถล)</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ข.</strong> แรงเสียดทานสถิตสูงสุด F<span class="sub">s,max</span> = &mu;<span class="sub">s</span>N = 0.35 &times; 200 = <strong>70 N</strong> แต่แรงผลักมีเพียง 60 N (&lt; 70 N) วัตถุจึงไม่ขยับ จากสมดุล &Sigma;F<span class="sub">x</span> = 0 แรงเสียดทานจริงจึงเท่ากับ <strong>60 N</strong></div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">3. (โมเมนต์ดัดและหน้าตัดคาน) คานช่วงเดียวยาว L = 6 ม. รับน้ำหนักแผ่สม่ำเสมอ w = 10 kN/ม. หน้าตัดสี่เหลี่ยม b = 20 ซม., h = 40 ซม. ค่า M<span class="sub">max</span> และโมเมนต์ความเฉื่อย I เท่ากับเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. M<span class="sub">max</span> = 45 kN&middot;ม., I = 106,667 ซม.<span class="sup">4</span></div>
            <div>ข. M<span class="sub">max</span> = 60 kN&middot;ม., I = 106,667 ซม.<span class="sup">4</span></div>
            <div>ค. M<span class="sub">max</span> = 45 kN&middot;ม., I = 26,667 ซม.<span class="sup">4</span></div>
            <div>ง. M<span class="sub">max</span> = 90 kN&middot;ม., I = 106,667 ซม.<span class="sup">4</span></div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ก.</strong> คานช่วงเดียวรับ UDL ได้ M<span class="sub">max</span> = wL<span class="sup">2</span>/8 = 10(6<span class="sup">2</span>)/8 = <strong>45 kN&middot;ม.</strong> และหน้าตัดสี่เหลี่ยม I = bh<span class="sup">3</span>/12 = 20(40<span class="sup">3</span>)/12 = <strong>106,667 ซม.<span class="sup">4</span></strong></div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">4. (การโก่งเดาะของเสา — Euler Buckling) เสาปลายหมุนสองข้าง (K = 1.0) มีแรงวิกฤต P<span class="sub">cr</span> = 100 kN หากเปลี่ยนเป็นปลายยึดแน่นสองข้าง (K = 0.5) โดยขนาดและความยาวเดิม P<span class="sub">cr</span> ใหม่จะเป็นเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. 25 kN</div>
            <div>ข. 200 kN</div>
            <div>ค. 400 kN</div>
            <div>ง. 800 kN</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ค.</strong> จากสูตรออยเลอร์ P<span class="sub">cr</span> = &pi;<span class="sup">2</span>EI / (KL)<span class="sup">2</span> เมื่อลด K จาก 1.0 เป็น 0.5 ตัวหาร (KL)<span class="sup">2</span> ลดลง 4 เท่า ทำให้ P<span class="sub">cr</span> เพิ่มขึ้นเป็น 100 &times; (1 / 0.5<span class="sup">2</span>) = <strong>400 kN</strong></div>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · จุดดักคะแนนยอดฮิตในหมวดพื้นฐาน',
      html: 'โจทย์แรงเสียดทานต้องเทียบแรงผลักกับ <strong>&mu;<span class="sub">s</span>N</strong> ก่อนเสมอ (ถ้ายังไม่ไถลให้ใช้แรงผลักเป็นคำตอบ) · ส่วนโจทย์เสาโก่งเดาะให้จำสัดส่วน <strong>1 / K<span class="sup">2</span></strong>: ปลายยึดแน่นสองข้างรับแรงได้มากกว่าปลายหมุน <strong>4 เท่า</strong> และปลายอิสระ (K=2) รับได้น้อยกว่า <strong>4 เท่า</strong>',
    },
  });
}

function renderPage47Quiz2() {
  return renderInteriorPage({
    sectionRoman: '★',
    sectionName: 'คำถามและการทบทวน',
    badge: 'ทบทวน',
    title: 'คำถามทบทวน (2)',
    subtitle: 'แนวข้อสอบหมวดวิเคราะห์โครงสร้าง และออกแบบ คสล. / เหล็ก พร้อมเฉลย',
    pageNum: '47',
    bodyHtml: `
      <div class="quiz-list">
        <div class="quiz-item">
          <div class="quiz-q">5. (ความอินดิเทอร์มิเนต) โครงข้อหมุนระนาบ (Plane Truss) มีชิ้นส่วน m = 11, จุดต่อ j = 6 และรองรับด้วย Pin 1 จุด + Roller 1 จุด (r = 3) โครงสร้างนี้จัดเป็นประเภทใด?</div>
          <div class="quiz-choices">
            <div>ก. ไม่เสถียร (Unstable)</div>
            <div>ข. ดีเทอร์มิเนต (Determinate)</div>
            <div>ค. อินดิเทอร์มิเนต ดีกรี 1</div>
            <div>ง. อินดิเทอร์มิเนต ดีกรี 2</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ง.</strong> ตรวจสอบจากสูตรโครงข้อหมุน 2 มิติ D<span class="sub">s</span> = (m + r) &minus; 2j = (11 + 3) &minus; 2(6) = 14 &minus; 12 = <strong>2</strong> เป็นโครงสร้าง <strong>อินดิเทอร์มิเนต ดีกรี 2</strong></div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">6. (เส้นอิทธิพล &amp; การกระจายโมเมนต์) คานช่วงเดียว AB ยาว 8 ม. จุด C ห่างจาก A 2 ม. ยอดเส้นอิทธิพลโมเมนต์ที่จุด C (IL<span class="sub">Mc</span>) และค่า Carry-Over Factor (COF) ของปลายไกลแบบ Pin เท่ากับเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. 1.5 ม. และ COF = 0</div>
            <div>ข. 1.5 ม. และ COF = 0.5</div>
            <div>ค. 2.0 ม. และ COF = 0.5</div>
            <div>ง. 2.5 ม. และ COF = 0</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ก.</strong> ยอดเส้นอิทธิพลโมเมนต์ที่ a = 2 ม., b = 6 ม. คือ ab/L = (2 &times; 6)/8 = <strong>1.5 ม.</strong> และเมื่อปลายไกลเป็น Pin โมเมนต์ปลายเป็นศูนย์จึงมี <strong>COF = 0</strong> (ใช้สติฟเนสปรับแก้ 3EI/L)</div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">7. (ออกแบบคาน คสล. วิธี SDM) คาน b = 20 ซม., d = 40 ซม., f<span class="sub">c</span>′ = 240 ksc, f<span class="sub">y</span> = 4,000 ksc เสริมเหล็กดึง A<span class="sub">s</span> = 4.08 ซม.<span class="sup">2</span> ค่าความลึกบล็อกอัด a และกำลังดัด &phi;M<span class="sub">n</span> (&phi; = 0.90) เท่ากับเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. a = 4.0 ซม., &phi;M<span class="sub">n</span> = 5.58 ตัน&middot;ม.</div>
            <div>ข. a = 4.0 ซม., &phi;M<span class="sub">n</span> = 6.20 ตัน&middot;ม.</div>
            <div>ค. a = 3.4 ซม., &phi;M<span class="sub">n</span> = 5.62 ตัน&middot;ม.</div>
            <div>ง. a = 4.0 ซม., &phi;M<span class="sub">n</span> = 5.88 ตัน&middot;ม.</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ก.</strong> a = A<span class="sub">s</span>f<span class="sub">y</span> / (0.85f<span class="sub">c</span>′b) = (4.08 &times; 4,000) / (0.85 &times; 240 &times; 20) = <strong>4.0 ซม.</strong> &rarr; &phi;M<span class="sub">n</span> = 0.90 &times; 4.08 &times; 4,000 &times; (40 &minus; 2) / 10<span class="sup">5</span> = <strong>5.58 ตัน&middot;ม.</strong></div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">8. (แรงเฉือนทะลุฐานราก) ฐานรากแผ่รับเสาสี่เหลี่ยมขนาด 30 &times; 30 ซม. ความลึกประสิทธิผลของฐานราก d = 40 ซม. เส้นรอบรูปวิกฤตของแรงเฉือนทะลุ (b<span class="sub">o</span>) ที่ระยะ d/2 จากขอบเสามีค่าเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. 120 ซม.</div>
            <div>ข. 200 ซม.</div>
            <div>ค. 280 ซม.</div>
            <div>ง. 360 ซม.</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ค.</strong> แรงเฉือนทะลุ (Two-Way Shear) ตรวจที่ระยะ d/2 รอบขอบเสาทั้ง 4 ด้าน ความยาวแต่ละด้านคือ c + d = 30 + 40 = 70 ซม. ได้เส้นรอบรูปวิกฤต b<span class="sub">o</span> = 4 &times; 70 = <strong>280 ซม.</strong></div>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · อย่าลืมคูณค่า &phi; และตรวจหน่วยในข้อสอบออกแบบ',
      html: 'ในข้อ 7 จะเห็นว่ามีตัวลวง <strong>6.20 ตัน&middot;ม.</strong> ซึ่งเป็นค่า M<span class="sub">n</span> ที่ยังไม่ได้คูณ &phi; = 0.90! ก่อนกากบาททุกครั้งให้เช็กว่าโจทย์ถาม <strong>M<span class="sub">n</span> (กำลังระบุ)</strong> หรือ <strong>&phi;M<span class="sub">n</span> (กำลังออกแบบ)</strong> และแยกให้ชัดระหว่างแรงเฉือนคาน (d จากขอบเสา) กับแรงเฉือนทะลุ (d/2 รอบเสา)',
    },
  });
}

function renderPage48Quiz3() {
  return renderInteriorPage({
    sectionRoman: '★',
    sectionName: 'คำถามและการทบทวน',
    badge: 'ทบทวน',
    title: 'คำถามทบทวน (3)',
    subtitle: 'แนวข้อสอบหมวดปฐพีกลศาสตร์ ฐานราก และบริหารงานก่อสร้าง พร้อมเฉลย',
    pageNum: '48',
    bodyHtml: `
      <div class="quiz-list">
        <div class="quiz-item">
          <div class="quiz-q">9. (ความสัมพันธ์ 3 เฟสของดิน) ดินอิ่มตัวสมบูรณ์ (S = 100%) มีความชื้น w = 30% และความถ่วงจำเพาะของเม็ดดิน G<span class="sub">s</span> = 2.70 อัตราส่วนช่องว่าง (e) และความพรุน (n) มีค่าเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. e = 0.81, n = 44.8%</div>
            <div>ข. e = 0.81, n = 81.0%</div>
            <div>ค. e = 0.90, n = 47.4%</div>
            <div>ง. e = 0.65, n = 39.4%</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ก.</strong> จากสูตร Se = wG<span class="sub">s</span> แทน S = 1 ได้ e = 0.30 &times; 2.70 = <strong>0.81</strong> จากนั้นหาความพรุน n = e / (1 + e) = 0.81 / 1.81 = <strong>44.8%</strong></div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">10. (หน่วยแรงประสิทธิผล) ชั้นดินเหนียวอิ่มตัวหนา 5 ม. มีระดับน้ำใต้ดินอยู่ที่ผิวดินพอดี กำหนด &gamma;<span class="sub">sat</span> = 18 kN/ม.<span class="sup">3</span> และ &gamma;<span class="sub">w</span> = 10 kN/ม.<span class="sup">3</span> หน่วยแรงประสิทธิผล (&sigma;′) ที่ลึก 5 ม. เท่ากับเท่าใด?</div>
          <div class="quiz-choices">
            <div>ก. 90 kN/ม.<span class="sup">2</span></div>
            <div>ข. 50 kN/ม.<span class="sup">2</span></div>
            <div>ค. 40 kN/ม.<span class="sup">2</span></div>
            <div>ง. 30 kN/ม.<span class="sup">2</span></div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ค.</strong> ที่ลึก 5 ม. มี &sigma; = 18 &times; 5 = 90 และ u = 10 &times; 5 = 50 kN/ม.<span class="sup">2</span> ดังนั้น &sigma;′ = &sigma; &minus; u = <strong>40 kN/ม.<span class="sup">2</span></strong> (หรือคิดเร็ว &gamma;′z = (18&minus;10) &times; 5 = 40)</div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">11. (การอัดตัวคายน้ำ) ชั้นดินเหนียวหนา H แบบระบายน้ำ 1 ทาง ใช้เวลาทรุดตัว 50% นาน 8 ปี หากมีชั้นทรายด้านล่างเพิ่มเป็นแบบ <strong>ระบายน้ำ 2 ทาง</strong> จะใช้เวลาทรุดตัว 50% เหลือกี่ปี?</div>
          <div class="quiz-choices">
            <div>ก. 4 ปี</div>
            <div>ข. 2 ปี</div>
            <div>ค. 1 ปี</div>
            <div>ง. 16 ปี</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ข.</strong> จาก T<span class="sub">v</span> = C<span class="sub">v</span>t / H<span class="sub">dr</span><span class="sup">2</span> เวลาทรุดตัวแปรผันตรงกับ H<span class="sub">dr</span><span class="sup">2</span> เมื่อเปลี่ยนเป็นระบาย 2 ทาง (H<span class="sub">dr</span> ลดลงครึ่งหนึ่ง) เวลาจึงลดลง 4 เท่า เหลือ 8 &divide; 4 = <strong>2 ปี</strong></div>
        </div>

        <div class="quiz-item">
          <div class="quiz-q">12. (Earned Value Management) โครงการก่อสร้างมีค่า PV = 50 ล้านบาท, EV = 45 ล้านบาท และ AC = 50 ล้านบาท ข้อใดสรุปสถานะโครงการได้ถูกต้องที่สุด?</div>
          <div class="quiz-choices">
            <div>ก. เร็วกว่าแผนและประหยัดงบ (SPI &gt; 1, CPI &gt; 1)</div>
            <div>ข. ล่าช้ากว่าแผนแต่ประหยัดงบ (SPI = 0.90, CPI = 1.11)</div>
            <div>ค. ล่าช้ากว่าแผนและใช้งบเกินแผน (SPI = 0.90, CPI = 0.90)</div>
            <div>ง. ตามแผนเวลาและใช้งบพอดีแผน (SPI = 1.0, CPI = 1.0)</div>
          </div>
          <div class="quiz-ans"><strong>เฉลย ค.</strong> วาง EV เป็นตัวตั้งได้ SPI = EV/PV = 45/50 = <strong>0.90</strong> (&lt; 1 ล่าช้ากว่าแผน) และ CPI = EV/AC = 45/50 = <strong>0.90</strong> (&lt; 1 ใช้งบเกินแผน)</div>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · หมวดปฐพีและบริหารงานคือ "แหล่งเก็บคะแนนเร็ว"',
      html: 'โจทย์คำนวณในหมวด VII และ VIII ส่วนใหญ่แทนสูตรแค่ 1&ndash;2 บรรทัดก็ออกคำตอบทันที (เช่น Se = wG<span class="sub">s</span>, &sigma;′ = &gamma;′z, t &prop; H<span class="sub">dr</span><span class="sup">2</span>, CPI/SPI) แนะนำให้เก็บหมวดนี้ให้เต็มเพื่อตุนคะแนนไว้ช่วยวิชาโครงสร้างที่ใช้เวลาคิดนานกว่า',
    },
  });
}

function renderPage49MasterTable() {
  return renderInteriorPage({
    sectionRoman: '★',
    sectionName: 'คำถามและการทบทวน',
    badge: 'ทบทวน',
    title: 'ทั้งเล่มในตารางเดียว',
    subtitle: 'สรุปสุดยอดสูตรและตัวเลขออกสอบบ่อยครบทั้ง 8 หมวด ในหน้าเดียว',
    pageNum: '49',
    bodyHtml: `
      <div class="formula-strip">
        <div class="formula-chip">1 ตัน &approx; 9.81 kN</div>
        <div class="formula-chip">1 MPa &approx; 10.2 ksc</div>
        <div class="formula-chip">&gamma;<span class="sub">คอนกรีต</span> = 2,400 กก./ม.<span class="sup">3</span></div>
        <div class="formula-chip">&gamma;<span class="sub">เหล็ก</span> = 7,850 กก./ม.<span class="sup">3</span></div>
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:19%;">หมวดวิชา</th>
              <th style="width:44%;">สูตรหลักที่ต้องจำให้ขึ้นใจ</th>
              <th style="width:37%;">ตัวเลขและเกณฑ์ออกสอบบ่อย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">I. กฎหมาย &amp; ใบ กว.</td>
              <td>พ.ร.บ.วิศวกร 2542 · 4 ระดับ (ภาคี / สามัญ / วุฒิ / พิเศษ)</td>
              <td>อายุใบอนุญาต <strong>5 ปี</strong> · สอบผ่าน <strong>&ge; 60%</strong> ทุกหมวด · จรรยาบรรณ 5 ด้าน</td>
            </tr>
            <tr>
              <td class="col-key">II. คณิต &amp; ฟิสิกส์</td>
              <td class="col-formula">&Delta;L = &alpha;L&Delta;T &nbsp;|&nbsp; P = &rho;gh &nbsp;|&nbsp; Q = Av</td>
              <td>&gamma;<span class="sub">w</span> = 9.81 kN/ม.<span class="sup">3</span> · g = 9.81 ม./วิ<span class="sup">2</span> · sin&thinsp;30&deg;=0.5</td>
            </tr>
            <tr>
              <td class="col-key">III. กลศาสตร์</td>
              <td class="col-formula">&Sigma;F<span class="sub">x</span>=0, &Sigma;F<span class="sub">y</span>=0, &Sigma;M=0 &nbsp;|&nbsp; F<span class="sub">s,max</span> = &mu;<span class="sub">s</span>N</td>
              <td>I<span class="sub">สี่เหลี่ยม</span> = bh<span class="sup">3</span>/12 · แกนขนาน I + Ad<span class="sup">2</span> · สามเหลี่ยมลงที่ L/3</td>
            </tr>
            <tr>
              <td class="col-key">IV. กำลังวัสดุ</td>
              <td class="col-formula">&sigma; = Mc/I &nbsp;|&nbsp; &tau; = VQ/Ib &nbsp;|&nbsp; P<span class="sub">cr</span> = &pi;<span class="sup">2</span>EI/(KL)<span class="sup">2</span></td>
              <td>คานช่วงเดียว UDL: M=wL<span class="sup">2</span>/8, &Delta;=5wL<span class="sup">4</span>/(384EI) · ยื่น P: M=PL</td>
            </tr>
            <tr>
              <td class="col-key">V. วิเคราะห์โครงสร้าง</td>
              <td class="col-formula">Truss: D<span class="sub">s</span>=(m+r)&minus;2j &nbsp;|&nbsp; IL<span class="sub">Mc</span> = ab/L</td>
              <td>สติฟเนสปลายยึด 4EI/L (COF=0.5) · ปลายหมุน 3EI/L (COF=0)</td>
            </tr>
            <tr>
              <td class="col-key">VI. ออกแบบ คสล./เหล็ก</td>
              <td class="col-formula">a = A<span class="sub">s</span>f<span class="sub">y</span>/(0.85f<span class="sub">c</span>′b) &nbsp;|&nbsp; &phi;M<span class="sub">n</span> = &phi;A<span class="sub">s</span>f<span class="sub">y</span>(d&minus;a/2)</td>
              <td>M<span class="sub">u</span>=1.4D+1.7L · &phi;<span class="sub">ดัด</span>=0.90, &phi;<span class="sub">เฉือน</span>=0.85 · &rho;<span class="sub">min</span>=14/f<span class="sub">y</span> · Punching d/2</td>
            </tr>
            <tr>
              <td class="col-key">VII. ปฐพี &amp; ฐานราก</td>
              <td class="col-formula">Se=wG<span class="sub">s</span> &nbsp;|&nbsp; &sigma;′=&sigma;&minus;u &nbsp;|&nbsp; q=kiA &nbsp;|&nbsp; T<span class="sub">v</span>=C<span class="sub">v</span>t/H<span class="sub">dr</span><span class="sup">2</span></td>
              <td>q<span class="sub">u</span>=cN<span class="sub">c</span>+qN<span class="sub">q</span>+0.5&gamma;BN<span class="sub">&gamma;</span> · Q<span class="sub">u</span>=Q<span class="sub">s</span>+Q<span class="sub">p</span> · FS=2.5&ndash;3 · T<span class="sub">50</span>=0.197</td>
            </tr>
            <tr>
              <td class="col-key">VIII. บริหารงาน</td>
              <td class="col-formula">TF=LS&minus;ES &nbsp;|&nbsp; t<span class="sub">e</span>=(t<span class="sub">o</span>+4t<span class="sub">m</span>+t<span class="sub">p</span>)/6 &nbsp;|&nbsp; CPI=EV/AC</td>
              <td>สายวิกฤต TF=0 · CPI, SPI &gt; 1 ดี · เทปูน &le; 90 นาที · บ่ม &ge; 7 วัน</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · พกหน้านี้ทบทวน 5 นาทีสุดท้ายก่อนเข้าห้องสอบ',
      html: 'ก่อนลงมือคิดเลขทุกข้อ เช็ก <strong>3 สิ่งเสมอ</strong>: (1) แปลง <strong>หน่วย</strong> ให้เป็นชุดเดียวกัน (kN&ndash;ม. หรือ กก.&ndash;ซม.) (2) ตรวจว่าโจทย์ถามกำลังประลัยหรือกำลังออกแบบ (<strong>&phi; / FS</strong>) และ (3) ตรวจเงื่อนไขพิเศษ เช่น ระดับน้ำใต้ดิน ปลายหมุน หรือ EV เป็นตัวตั้ง!',
    },
  });
}

function renderPage50Glossary() {
  const terms = [
    ['Bearing Capacity', 'กำลังรับน้ำหนักบรรทุกของดินใต้ฐานราก (q<span class="sub">u</span>, q<span class="sub">all</span>)'],
    ['Cantilever', 'คานยื่นที่มีปลายข้างหนึ่งยึดแน่น (Fixed) และอีกปลายอิสระ'],
    ['Consolidation', 'การอัดตัวคายน้ำของดินเหนียวอิ่มตัวเมื่อรับน้ำหนักบรรทุกเพิ่ม'],
    ['CPI / SPI', 'ดัชนีวัดประสิทธิภาพต้นทุน (EV/AC) และเวลา (EV/PV)'],
    ['Critical Path', 'สายงานวิกฤตของโครงการที่มีเวลายืดหยุ่นรวม TF = 0'],
    ['Dead / Live Load', 'น้ำหนักบรรทุกคงที่ (ตัวโครงสร้าง) และน้ำหนักบรรทุกจร'],
    ['Development Length', 'ระยะฝังยึดเหล็กเสริมในคอนกรีตให้ถ่ายแรงดึงได้เต็มกำลัง'],
    ['Effective Stress', 'หน่วยแรงประสิทธิผลระหว่างเม็ดดิน (&sigma;′ = &sigma; &minus; u)'],
    ['Indeterminate', 'โครงสร้างที่มีตัวแปรไม่ทราบค่าเกินกว่าสมการสมดุลสถิต'],
    ['Influence Line', 'เส้นอิทธิพลแสดงแรง/โมเมนต์ที่เปลี่ยนตามน้ำหนักเคลื่อนที่'],
    ['Liquidity Index', 'ดัชนีความเหลว LI = (w &minus; PL)/PI บอกสภาพชื้นเทียบพลาสติก'],
    ['Mohr\'s Circle', 'วงกลมมอร์ใช้วิเคราะห์หน่วยแรงหลักและแรงเฉือนในระนาบเอียง'],
    ['Neutral Axis (N.A.)', 'แกนสะเทินในหน้าตัดคานที่มีหน่วยแรงดัดเป็นศูนย์'],
    ['OMC', 'ความชื้นเหมาะสมที่บดอัดดินได้หน่วยน้ำหนักแห้งสูงสุด (&gamma;<span class="sub">d,max</span>)'],
    ['Punching Shear', 'แรงเฉือนทะลุรอบหน้าเสาในพื้นไร้คานและฐานราก (คิดที่ d/2)'],
    ['Section Modulus (S)', 'โมดูลัสหน้าตัด S = I/c ใช้หาหน่วยแรงดัดสูงสุด (&sigma; = M/S)'],
    ['Slenderness Ratio', 'อัตราส่วนชะลูด (KL/r) ใช้วัดความเสี่ยงการโก่งเดาะของเสา'],
    ['Slump Test', 'การทดสอบค่ายุบตัวกรวยคอนกรีตสด เพื่อตรวจความสามารถเทได้'],
    ['Stirrup', 'เหล็กปลอกคานใช้รับแรงเฉือนและยึดเหล็กเสริมหลักให้อยู่ตำแหน่ง'],
    ['Torsion', 'แรงบิดที่ทำให้เพลาหรือคานเกิดหน่วยแรงเฉือน (&tau; = Tr/J)'],
    ['Under-reinforced', 'คาน คสล. ที่เหล็กเสริมครากก่อนคอนกรีตแตก เตือนภัยก่อนวิบัติ'],
    ['Void Ratio (e)', 'อัตราส่วนปริมาตรช่องว่างต่อปริมาตรเม็ดดิน (e = V<span class="sub">v</span>/V<span class="sub">s</span>)'],
    ['WSD / SDM', 'วิธีหน่วยแรงใช้งาน (Working Stress) และหน่วยแรงประลัย (Strength)'],
    ['Zero-Force Member', 'ชิ้นส่วนแรงเป็นศูนย์ในโครงข้อหมุน ช่วยค้ำยันลดการโก่งเดาะ'],
  ];

  const glossaryItemsHtml = terms
    .map(
      ([term, def]) => `
        <div class="glossary-item">
          <span class="glossary-term">${term}</span> &mdash; <span class="glossary-def">${def}</span>
        </div>`
    )
    .join('');

  return renderInteriorPage({
    sectionRoman: '★',
    sectionName: 'คำถามและการทบทวน',
    badge: 'ทบทวน',
    title: 'คำศัพท์วิศวกรรมโยธา',
    subtitle: 'รวม 24 คำศัพท์อังกฤษ–ไทยที่พบบ่อยในข้อสอบ กว. และหน้างานก่อสร้างจริง',
    pageNum: '50',
    bodyHtml: `
      <div class="glossary-grid">
        ${glossaryItemsHtml}
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · คำศัพท์คู่บุญห้องสอบ กว.',
      html: 'ข้อสอบสภาวิศวกรมักใช้คำศัพท์อังกฤษปนในโจทย์ เช่น <em>Punching Shear, Effective Stress, Consolidation, OMC, Critical Path</em> — แนะนำให้ทบทวนหน้านี้คู่กับ <strong>หน้า 49 (ทั้งเล่มในตารางเดียว)</strong> เพื่อให้ตีโจทย์ขาดและทำข้อสอบได้อย่างมั่นใจ!',
    },
  });
}

export function renderBatchP7_8_Rev() {
  return {
    35: renderPage35SoilClass(),
    36: renderPage36Compaction(),
    37: renderPage37EffectiveStressSeepage(),
    38: renderPage38Consolidation(),
    39: renderPage39ShearStrength(),
    40: renderPage40BearingPile(),
    42: renderPage42Pert(),
    43: renderPage43SCurveEvm(),
    44: renderPage44ConcreteQc(),
    45: renderPage45SafetyContracts(),
    46: renderPage46Quiz1(),
    47: renderPage47Quiz2(),
    48: renderPage48Quiz3(),
    49: renderPage49MasterTable(),
    50: renderPage50Glossary(),
  };
}
