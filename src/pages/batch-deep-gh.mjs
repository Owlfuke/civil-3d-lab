import { renderInteriorPage } from '../components/layout.mjs';

const SEC_G = {
  sectionRoman: 'เจาะลึก',
  sectionName: 'บทเจาะลึก · ปฐพีกลศาสตร์และฐานราก',
  badge: 'เจาะลึก',
};

const SEC_H = {
  sectionRoman: 'เจาะลึก',
  sectionName: 'บทเจาะลึก · บริหารงานก่อสร้าง',
  badge: 'เจาะลึก',
};

/* ============================================================================
   PAGE 93 — แรงดันดินด้านข้าง (Lateral Earth Pressure)
   ============================================================================ */
function renderPage93() {
  const svg = `
  <svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p93-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p93-arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p93-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p93-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#ea580c"/>
      </marker>
      <pattern id="p93-soil" width="20" height="20" patternUnits="userSpaceOnUse">
        <rect width="20" height="20" fill="#fef3c7"/>
        <circle cx="5" cy="6" r="1.1" fill="#d97706" opacity="0.45"/>
        <circle cx="14" cy="14" r="1.2" fill="#b45309" opacity="0.4"/>
        <circle cx="16" cy="5" r="0.9" fill="#92400e" opacity="0.35"/>
      </pattern>
      <pattern id="p93-conc" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#cbd5e1"/>
        <path d="M0 14 L14 0" stroke="#94a3b8" stroke-width="0.8"/>
      </pattern>
    </defs>

    <!-- Panel 1: Active Ka -->
    <g transform="translate(6, 6)">
      <rect x="0" y="0" width="188" height="228" rx="10" fill="#f8fafc" stroke="#bfdbfe" stroke-width="1.3"/>
      <rect x="0" y="0" width="188" height="26" rx="10" fill="#dbeafe"/>
      <rect x="0" y="16" width="188" height="10" fill="#dbeafe"/>
      <text x="94" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1. เชิงรุก Active (Kₐ น้อยสุด)</text>

      <!-- Wall motion arrow -->
      <line x1="48" y1="42" x2="22" y2="42" stroke="#2563eb" stroke-width="2" marker-end="url(#p93-arr-b)"/>
      <text x="54" y="46" font-size="8.8" font-weight="700" fill="#1d4ed8">กำแพงเคลื่อนออก</text>

      <!-- Soil backfill -->
      <rect x="64" y="64" width="114" height="114" fill="url(#p93-soil)" stroke="#b45309" stroke-width="1"/>
      <!-- Failure wedge -->
      <line x1="64" y1="178" x2="128" y2="64" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="108" y="171" font-size="8" font-weight="700" fill="#1e40af">45°+φ/2</text>

      <!-- Retaining wall -->
      <polygon points="46,64 64,64 64,178 46,178" fill="url(#p93-conc)" stroke="#334155" stroke-width="1.5"/>
      <rect x="30" y="178" width="52" height="12" fill="url(#p93-conc)" stroke="#334155" stroke-width="1.5"/>

      <!-- Triangular Active Pressure Diagram -->
      <polygon points="64,64 64,178 104,178" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="1.6"/>
      <!-- Resultant Pa at H/3 -->
      <line x1="112" y1="140" x2="68" y2="140" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#p93-arr-b)"/>
      <text x="116" y="137" font-size="9.5" font-weight="700" fill="#1e3a8a">Pₐ</text>
      <text x="116" y="149" font-size="8" fill="#334155">ที่ H/3</text>

      <!-- Height H -->
      <line x1="20" y1="64" x2="20" y2="178" stroke="#475569" stroke-width="1"/>
      <line x1="16" y1="64" x2="24" y2="64" stroke="#475569" stroke-width="1"/>
      <line x1="16" y1="178" x2="24" y2="178" stroke="#475569" stroke-width="1"/>
      <text x="13" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">H</text>

      <text x="94" y="206" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">pₐ = γ H Kₐ</text>
      <text x="94" y="220" text-anchor="middle" font-size="8.2" fill="#475569">Δ/H ≈ 0.001–0.004 (ดินขยายตัว)</text>
    </g>

    <!-- Panel 2: At-Rest K0 -->
    <g transform="translate(206, 6)">
      <rect x="0" y="0" width="188" height="228" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="0" y="0" width="188" height="26" rx="10" fill="#e2e8f0"/>
      <rect x="0" y="16" width="188" height="10" fill="#e2e8f0"/>
      <text x="94" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">2. อยู่นิ่ง At-Rest (K₀ กลาง)</text>

      <!-- Fixed indicator -->
      <rect x="34" y="34" width="120" height="18" rx="9" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
      <text x="94" y="46" text-anchor="middle" font-size="8.6" font-weight="700" fill="#334155">กำแพงยึดแน่น (Δ = 0)</text>

      <!-- Soil backfill -->
      <rect x="58" y="64" width="120" height="114" fill="url(#p93-soil)" stroke="#b45309" stroke-width="1"/>

      <!-- Rigid basement wall -->
      <rect x="38" y="64" width="20" height="126" fill="url(#p93-conc)" stroke="#334155" stroke-width="1.5"/>
      <!-- Top slab brace -->
      <rect x="14" y="64" width="24" height="12" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
      <rect x="14" y="178" width="24" height="12" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>

      <!-- Triangular At-Rest Pressure Diagram (wider than Ka) -->
      <polygon points="58,64 58,178 118,178" fill="rgba(14,34,64,0.16)" stroke="#0e2240" stroke-width="1.6"/>
      <line x1="126" y1="140" x2="62" y2="140" stroke="#0e2240" stroke-width="2.2" marker-end="url(#p93-arr-n)"/>
      <text x="131" y="137" font-size="9.5" font-weight="700" fill="#0e2240">P₀</text>
      <text x="131" y="149" font-size="8" fill="#334155">ที่ H/3</text>

      <text x="94" y="206" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">p₀ = γ H K₀</text>
      <text x="94" y="220" text-anchor="middle" font-size="8.2" fill="#475569">ผนังชั้นใต้ดิน · ค้ำยันแข็งเกร็ง</text>
    </g>

    <!-- Panel 3: Passive Kp -->
    <g transform="translate(406, 6)">
      <rect x="0" y="0" width="188" height="228" rx="10" fill="#f8fafc" stroke="#fecaca" stroke-width="1.3"/>
      <rect x="0" y="0" width="188" height="26" rx="10" fill="#fee2e2"/>
      <rect x="0" y="16" width="188" height="10" fill="#fee2e2"/>
      <text x="94" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">3. เชิงต้าน Passive (Kₚ สูงสุด)</text>

      <!-- Wall motion arrow pushing into soil -->
      <line x1="22" y1="42" x2="54" y2="42" stroke="#dc2626" stroke-width="2" marker-end="url(#p93-arr-r)"/>
      <text x="60" y="46" font-size="8.8" font-weight="700" fill="#b91c1c">กำแพงดันเข้าหาดิน</text>

      <!-- Soil backfill -->
      <rect x="46" y="64" width="132" height="114" fill="url(#p93-soil)" stroke="#b45309" stroke-width="1"/>
      <!-- Failure wedge flatter -->
      <line x1="46" y1="178" x2="174" y2="108" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="122" y="171" font-size="8" font-weight="700" fill="#991b1b">45°−φ/2</text>

      <!-- Retaining wall -->
      <rect x="28" y="64" width="18" height="114" fill="url(#p93-conc)" stroke="#334155" stroke-width="1.5"/>
      <rect x="16" y="178" width="46" height="12" fill="url(#p93-conc)" stroke="#334155" stroke-width="1.5"/>

      <!-- Large Passive Pressure Triangle -->
      <polygon points="46,64 46,178 164,178" fill="rgba(220,38,38,0.20)" stroke="#dc2626" stroke-width="1.6"/>
      <line x1="154" y1="140" x2="52" y2="140" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p93-arr-r)"/>
      <rect x="108" y="118" width="48" height="18" rx="4" fill="rgba(255,255,255,0.88)"/>
      <text x="132" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Pₚ มาก!</text>

      <text x="94" y="206" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">pₚ = γ H Kₚ (Kₚ = 1/Kₐ)</text>
      <text x="94" y="220" text-anchor="middle" font-size="8.2" fill="#475569">Δ/H ≈ 0.02–0.05 (ดินถูกอัดตัว)</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_G,
    title: 'แรงดันดินด้านข้าง',
    subtitle: 'เปรียบเทียบภาวะ Active, At-Rest และ Passive พร้อมสูตร Rankine และเกณฑ์เสถียรภาพกำแพงกันดิน',
    pageNum: '93',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">รายการ / ภาวะแรงดันดิน</th>
              <th style="width:39%;">สูตรคำนวณ (Rankine / Jaky)</th>
              <th style="width:34%;">เงื่อนไขและการใช้งาน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">อยู่นิ่ง (At-Rest, K<span class="sub">0</span>)</td>
              <td class="col-formula">K<span class="sub">0</span> = 1 &minus; sin&phi;</td>
              <td>กำแพงไม่ขยับตัว (ผนังชั้นใต้ดิน/ตอม่อ)</td>
            </tr>
            <tr>
              <td class="col-key">เชิงรุก (Active, K<span class="sub">a</span>)</td>
              <td class="col-formula">K<span class="sub">a</span> = tan<span class="sup">2</span>(45&deg; &minus; &phi;/2)</td>
              <td>กำแพงเคลื่อนออกจากดิน · K<span class="sub">a</span> &lt; K<span class="sub">0</span> &lt; K<span class="sub">p</span></td>
            </tr>
            <tr>
              <td class="col-key">เชิงต้าน (Passive, K<span class="sub">p</span>)</td>
              <td class="col-formula">K<span class="sub">p</span> = tan<span class="sup">2</span>(45&deg; + &phi;/2) = 1 / K<span class="sub">a</span></td>
              <td>กำแพงดันเข้าหาดิน (หน้าฐาน/เข็มพืด)</td>
            </tr>
            <tr>
              <td class="col-key">แรงลัพธ์เชิงรุก (P<span class="sub">a</span>)</td>
              <td class="col-formula">P<span class="sub">a</span> = &frac12;&gamma;H<span class="sup">2</span>K<span class="sub">a</span> <span style="font-weight:400;font-size:8.3pt;">(ดินทราย c=0)</span></td>
              <td>กระทำตั้งฉากกำแพงที่ระยะ <strong>H/3 จากฐาน</strong></td>
            </tr>
            <tr>
              <td class="col-key">รอยแตกดึงดินเหนียว (z<span class="sub">c</span>)</td>
              <td class="col-formula">z<span class="sub">c</span> = 2c &divide; (&gamma;&radic;K<span class="sub">a</span>)</td>
              <td>ช่วงบนที่แรงดันติดลบ ไม่คิดแรงดึงเข้าช่วย</td>
            </tr>
            <tr>
              <td class="col-key">เช็กเสถียรภาพกำแพงกันดิน</td>
              <td class="col-formula">พลิกคว่ำ FS &ge; 2.0 &nbsp;|&nbsp; เลื่อนไถล FS &ge; 1.5</td>
              <td>เช็กกำลังแบกทานดินใต้ฐาน FS &ge; 3.0</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างออกสอบบ่อยที่สุด (&phi; = 30&deg;)',
      html: 'ดินทราย <strong>&phi; = 30&deg;</strong>, &gamma; = 18 kN/ม.<span class="sup">3</span> หลังกำแพงสูง H = 4 ม.: จะได้ <strong>K<span class="sub">a</span> = tan<span class="sup">2</span>(30&deg;) = 1/3 &approx; 0.333</strong>, <strong>K<span class="sub">p</span> = tan<span class="sup">2</span>(60&deg;) = 3.0</strong> และ <strong>K<span class="sub">0</span> = 1 &minus; 0.5 = 0.50</strong> แรงลัพธ์เชิงรุก <strong>P<span class="sub">a</span> = &frac12;(18)(4<span class="sup">2</span>)(1/3) = 48 kN/ม.</strong> กระทำสูง 4/3 = 1.33 ม. จากฐาน',
    },
  });
}

/* ============================================================================
   PAGE 94 — เสถียรภาพลาดดิน (Slope Stability)
   ============================================================================ */
function renderPage94() {
  const svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p94-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p94-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#059669"/>
      </marker>
      <marker id="p94-arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- Left main box: Circular Slip Surface (Method of Slices) -->
    <rect x="6" y="6" width="388" height="230" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="18" y="24" font-size="11" font-weight="700" fill="#0e2240">วิธีแบ่งชิ้นดิน (Method of Slices / Swedish Circle)</text>

    <!-- Ground / Slope body -->
    <polygon points="18,196 105,196 205,94 382,94 382,226 18,226" fill="#fef3c7" stroke="none"/>
    <!-- Slip mass shading -->
    <path d="M105,196 L205,94 L305,94 A142,142 0 0,1 105,196 Z" fill="#fde68a" opacity="0.65"/>

    <!-- Vertical Slices inside slip circle (exact y on arc centered at O(165.5, 67.5), R=142) -->
    <line x1="138" y1="162" x2="138" y2="206.8" stroke="#92400e" stroke-width="0.9" stroke-dasharray="2 2"/>
    <line x1="170" y1="130" x2="170" y2="209.4" stroke="#92400e" stroke-width="0.9" stroke-dasharray="2 2"/>
    <line x1="205" y1="94" x2="205" y2="203.9" stroke="#92400e" stroke-width="0.9" stroke-dasharray="2 2"/>
    <!-- Highlighted Slice i -->
    <polygon points="236,94 268,94 268,165.8 236,190.8" fill="rgba(37,99,235,0.22)" stroke="#1d4ed8" stroke-width="1.4"/>
    <line x1="268" y1="94" x2="268" y2="165.8" stroke="#92400e" stroke-width="0.9" stroke-dasharray="2 2"/>

    <!-- Slope ground outline -->
    <polyline points="18,196 105,196 205,94 382,94" fill="none" stroke="#1e293b" stroke-width="2.2"/>

    <!-- Circular Slip Arc -->
    <path d="M105,196 A142,142 0 0,0 305,94" fill="none" stroke="#dc2626" stroke-width="2.4"/>

    <!-- Center of Rotation O at (165.5, 67.5), R = 142 -->
    <circle cx="165.5" cy="67.5" r="4" fill="#0e2240"/>
    <text x="151" y="61" font-size="11" font-weight="700" fill="#0e2240">O</text>

    <!-- Radius R line -->
    <line x1="165.5" y1="67.5" x2="107" y2="193" stroke="#0e2240" stroke-width="1.3" stroke-dasharray="4 2"/>
    <rect x="116" y="116" width="18" height="16" rx="3" fill="#f8fafc"/>
    <text x="125" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">R</text>

    <!-- Radius to slice i -->
    <line x1="165.5" y1="67.5" x2="252" y2="180.1" stroke="#475569" stroke-width="1.1" stroke-dasharray="3 2"/>

    <!-- Driving Moment curved arrow Md around O -->
    <path d="M181,51 A22,22 0 0,1 185,83" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#p94-arr-r)"/>
    <text x="192" y="57" font-size="9.5" font-weight="700" fill="#dc2626">M_d (โมเมนต์ขับให้พัง)</text>

    <!-- Resisting Moment curved arrow Mr around O -->
    <path d="M149,83 A22,22 0 0,1 147,51" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#p94-arr-g)"/>
    <text x="48" y="67" font-size="9.5" font-weight="700" fill="#059669">M_r (โมเมนต์ต้าน)</text>

    <!-- Slice Weight Wi arrow -->
    <line x1="252" y1="122" x2="252" y2="168" stroke="#dc2626" stroke-width="2" marker-end="url(#p94-arr-r)"/>
    <text x="276" y="126" font-size="10" font-weight="700" fill="#1e3a8a">Wᵢ</text>
    <text x="276" y="138" font-size="8" fill="#475569">(น้ำหนักชิ้นที่ i)</text>

    <!-- Shear resistance arrows along slip arc -->
    <path d="M168,214 L200,210" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#p94-arr-g)"/>
    <path d="M242,192 L268,173" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#p94-arr-g)"/>
    <text x="234" y="224" font-size="9" font-weight="700" fill="#047857">แรงต้านเฉือน sᵢ·Δlᵢ ตามผิวโค้ง</text>

    <!-- Slope angle beta & height H -->
    <path d="M134,196 A28,28 0 0,0 125,176" fill="none" stroke="#0e2240" stroke-width="1.3"/>
    <text x="137" y="191" font-size="9.5" font-weight="700" fill="#0e2240">β</text>

    <line x1="364" y1="96" x2="364" y2="194" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p94-arr-n)" marker-end="url(#p94-arr-n)"/>
    <line x1="354" y1="196" x2="372" y2="196" stroke="#64748b" stroke-width="0.9" stroke-dasharray="2 2"/>
    <text x="373" y="149" font-size="10" font-weight="700" fill="#0e2240">H</text>

    <!-- Right box: Infinite Slope & FS Formula -->
    <rect x="404" y="6" width="190" height="230" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.3"/>
    <text x="499" y="24" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e40af">ลาดดินอนันต์ (Infinite Slope)</text>

    <!-- Inclined slope layers -->
    <polygon points="416,120 582,60 582,135 416,195" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>
    <!-- Slip plane parallel to surface -->
    <line x1="416" y1="158" x2="582" y2="98" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
    <!-- Soil element block -->
    <polygon points="478,98 526,80 526,118 478,136" fill="rgba(37,99,235,0.22)" stroke="#1d4ed8" stroke-width="1.5"/>
    <!-- Weight W -->
    <line x1="502" y1="108" x2="502" y2="146" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p94-arr-r)"/>
    <text x="510" y="144" font-size="9.5" font-weight="700" fill="#dc2626">W</text>
    <!-- Depth z -->
    <line x1="464" y1="103" x2="464" y2="140" stroke="#0e2240" stroke-width="1.2"/>
    <text x="454" y="125" font-size="9.5" font-weight="700" fill="#0e2240">z</text>
    <!-- Angle beta -->
    <line x1="420" y1="195" x2="480" y2="195" stroke="#475569" stroke-width="1.1"/>
    <text x="462" y="189" font-size="9.5" font-weight="700" fill="#0e2240">β</text>

    <!-- Key Formula Badge -->
    <rect x="416" y="202" width="166" height="25" rx="6" fill="#0e2240"/>
    <text x="499" y="219" text-anchor="middle" font-size="10" font-weight="700" fill="#facc15">FS = M_r / M_d ≥ 1.3–1.5</text>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_G,
    title: 'เสถียรภาพลาดดิน',
    subtitle: 'กลไกการพังทลายของลาดดินแบบวงกลมและลาดดินอนันต์ พร้อมผลของน้ำซึมและแนวทางแก้ไข',
    pageNum: '94',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">ประเภทลาดดิน / วิธีวิเคราะห์</th>
              <th style="width:38%;">สูตรค่าความปลอดภัย (FS)</th>
              <th style="width:34%;">ข้อสังเกตสำคัญในห้องสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ลาดดินอนันต์ · ทรายแห้ง</td>
              <td class="col-formula">FS = tan&phi; &divide; tan&beta;</td>
              <td>ไม่ขึ้นกับความลึก z และหน่วยน้ำหนัก &gamma; (ต้องได้ &beta; &lt; &phi;)</td>
            </tr>
            <tr>
              <td class="col-key">ลาดดินอนันต์ · มีน้ำซึมถึงผิว</td>
              <td class="col-formula">FS = (&gamma;' &divide; &gamma;<span class="sub">sat</span>) &middot; (tan&phi; &divide; tan&beta;)</td>
              <td>FS <strong>ลดลงเกือบครึ่ง!</strong> เพราะ &gamma;' &approx; 0.5&gamma;<span class="sub">sat</span></td>
            </tr>
            <tr>
              <td class="col-key">ลาดดินเหนียวไม่ระบายน้ำ (Taylor)</td>
              <td class="col-formula">FS = s<span class="sub">u</span> &divide; (m &middot; &gamma;H)</td>
              <td>&phi;<span class="sub">u</span> = 0 · อ่านเลขเสถียรภาพ m จากกราฟ Taylor</td>
            </tr>
            <tr>
              <td class="col-key">Bishop Simplified Method</td>
              <td class="col-formula">FS = &Sigma;[c'&Delta;b + (W&minus;u&Delta;b)tan&phi;']/m<span class="sub">&alpha;</span> &divide; &Sigma;Wsin&alpha;</td>
              <td>คิดแรงระหว่างชิ้นดิน แม่นยำกว่าวิธี Ordinary (Fellenius)</td>
            </tr>
            <tr>
              <td class="col-key">มาตรการเสริมเสถียรภาพลาดดิน</td>
              <td class="col-formula">ลดแรงขับ (M<span class="sub">d</span>) / เพิ่มแรงต้าน (M<span class="sub">r</span>)</td>
              <td>ปาดลาดทำขั้นบันได · ท่อระบายน้ำใต้ดิน · ถ่วงตีนลาด (Berm) · Soil Nail</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · น้ำซึมทำลาดดินที่เคยปลอดภัยพังทลายทันที',
      html: '<strong>ตัวอย่าง:</strong> ลาดทราย &phi; = 32&deg; ชัน &beta; = 20&deg; (&gamma;<span class="sub">sat</span> = 20, &gamma;\' = 10.19 kN/ม.<span class="sup">3</span>) ตอนดินแห้งได้ <strong>FS = tan32&deg;/tan20&deg; = 1.72</strong> (ปลอดภัย) แต่เมื่อฝนตกหนักจนน้ำซึมขนานผิวดิน <strong>FS = (10.19/20)&times;1.72 = 0.88 &lt; 1.0</strong> (วิบัติทันที!) งานทางบนภูเขาจึงต้องออกแบบระบบระบายน้ำใต้ดินควบคู่เสมอ',
    },
  });
}

/* ============================================================================
   PAGE 95 — แปลผลทดสอบ SPT (Standard Penetration Test)
   ============================================================================ */
function renderPage95() {
  const svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p95-arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p95-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- Left panel: Hammer & Split-Spoon Rig -->
    <rect x="6" y="6" width="234" height="214" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="123" y="24" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">ชุดตอกมาตรฐาน SPT (ASTM D1586)</text>

    <!-- Hammer 63.5 kg -->
    <rect x="64" y="34" width="44" height="28" rx="4" fill="#ea580c" stroke="#9a3412" stroke-width="1.4"/>
    <text x="86" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">63.5 กก.</text>
    <!-- Drop arrow 76 cm -->
    <line x1="86" y1="64" x2="86" y2="96" stroke="#dc2626" stroke-width="2" marker-end="url(#p95-arr-r)"/>
    <text x="120" y="50" font-size="8.8" font-weight="700" fill="#9a3412">ลูกตุ้ม 63.5 kg (140 lb)</text>
    <text x="120" y="79" font-size="8.8" font-weight="700" fill="#dc2626">ระยะตก 76 ซม. (30")</text>

    <!-- Anvil & Rod -->
    <rect x="72" y="99" width="28" height="8" rx="2" fill="#475569"/>
    <rect x="82" y="107" width="8" height="44" fill="#64748b"/>
    <text x="120" y="116" font-size="8.5" fill="#334155">ก้านเจาะ (Drill Rod)</text>

    <!-- Ground line -->
    <line x1="16" y1="142" x2="230" y2="142" stroke="#92400e" stroke-width="1.4" stroke-dasharray="4 2"/>
    <text x="20" y="137" font-size="8" fill="#92400e">ก้นหลุมเจาะ</text>

    <!-- Split-Spoon Sampler -->
    <rect x="74" y="151" width="24" height="48" rx="2" fill="#dbeafe" stroke="#1e40af" stroke-width="1.6"/>
    <line x1="86" y1="151" x2="86" y2="199" stroke="#1e40af" stroke-width="1" stroke-dasharray="2 2"/>
    <polygon points="74,199 78,209 94,209 98,199" fill="#1e40af"/>
    <text x="108" y="168" font-size="9" font-weight="700" fill="#1e40af">กระบอกผ่า Split-Spoon</text>
    <text x="108" y="182" font-size="8.3" fill="#334155">OD = 50.8 มม. (2 นิ้ว)</text>
    <text x="108" y="195" font-size="8.3" fill="#334155">ID = 35.0 มม. (1⅜ นิ้ว)</text>

    <!-- Right panel: 45 cm (3 x 15 cm) Driving Intervals -->
    <rect x="252" y="6" width="342" height="214" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/>
    <text x="423" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">การนับจำนวนครั้งตอก 45 ซม. (แบ่ง 3 ช่วง × 15 ซม.)</text>

    <!-- 3 stacked bars representing soil penetration -->
    <!-- Interval 1: 0-15 cm IGNORED -->
    <rect x="272" y="42" width="150" height="46" rx="5" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 2"/>
    <text x="347" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">ช่วงที่ 1 (0–15 ซม.)</text>
    <text x="347" y="77" text-anchor="middle" font-size="8.8" fill="#dc2626" font-weight="700">Seating Drive · ไม่นำมาคิด!</text>
    <line x1="426" y1="65" x2="452" y2="65" stroke="#94a3b8" stroke-width="1.2"/>
    <text x="458" y="69" font-size="9" fill="#64748b">ตัดทิ้ง (เช่น N₁ = 4)</text>

    <!-- Interval 2: 15-30 cm COUNTED -->
    <rect x="272" y="96" width="150" height="46" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <text x="347" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">ช่วงที่ 2 (15–30 ซม.)</text>
    <text x="347" y="131" text-anchor="middle" font-size="8.8" fill="#1e3a8a">นับจำนวนครั้ง N₂ (เช่น 7 ครั้ง)</text>

    <!-- Interval 3: 30-45 cm COUNTED -->
    <rect x="272" y="148" width="150" height="46" rx="5" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>
    <text x="347" y="167" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">ช่วงที่ 3 (30–45 ซม.)</text>
    <text x="347" y="183" text-anchor="middle" font-size="8.8" fill="#1e3a8a">นับจำนวนครั้ง N₃ (เช่น 9 ครั้ง)</text>

    <!-- Bracket summing Interval 2 + 3 -->
    <path d="M428,98 L442,98 L442,192 L428,192" fill="none" stroke="#1e40af" stroke-width="2.2"/>
    <line x1="442" y1="145" x2="458" y2="145" stroke="#1e40af" stroke-width="2.2"/>

    <!-- Result callout pill -->
    <rect x="460" y="108" width="122" height="76" rx="8" fill="#0e2240"/>
    <text x="521" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#facc15">ค่า N-Value</text>
    <text x="521" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">N = N₂ + N₃</text>
    <text x="521" y="164" text-anchor="middle" font-size="9" fill="#93c5fd">ตย. = 7 + 9 = 16</text>
    <text x="521" y="177" text-anchor="middle" font-size="8.2" fill="#cbd5e1">(ครั้ง / 30 ซม.)</text>

    <text x="423" y="210" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">หากตอกครบ 50 ครั้งแต่จมไม่ถึง 15 ซม. ให้หยุดและบันทึกเป็น Refusal (50/x ซม.)</text>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_G,
    title: 'แปลผลทดสอบ SPT',
    subtitle: 'ตารางเทียบความแน่นของดินทราย ความแข็งของดินเหนียว การปรับแก้ค่า N และสูตรประมาณการฐานราก',
    pageNum: '95',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:16%;">ค่า N (ทราย)</th>
              <th style="width:30%;">ความแน่นดินทราย &amp; &phi; (โดยประมาณ)</th>
              <th style="width:16%;">ค่า N (เหนียว)</th>
              <th style="width:38%;">ความแข็งดินเหนียว &amp; q<span class="sub">u</span> (kPa)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-formula">0 – 4</td>
              <td>หลวมมาก (Very Loose) · &phi; &lt; 28&deg;</td>
              <td class="col-formula">&lt; 2 / 2 – 4</td>
              <td>อ่อนมาก (&lt;25) / อ่อน (Soft: 25–50)</td>
            </tr>
            <tr>
              <td class="col-formula">4 – 10</td>
              <td>หลวม (Loose) · &phi; &approx; 28–30&deg;</td>
              <td class="col-formula">4 – 8</td>
              <td>แข็งปานกลาง (Medium: 50–100)</td>
            </tr>
            <tr>
              <td class="col-formula">10 – 30</td>
              <td>แน่นปานกลาง (Medium) · &phi; &approx; 30–36&deg;</td>
              <td class="col-formula">8 – 15</td>
              <td>แข็ง (Stiff: 100–200)</td>
            </tr>
            <tr>
              <td class="col-formula">30 – 50</td>
              <td>แน่น (Dense) · &phi; &approx; 36–41&deg;</td>
              <td class="col-formula">15 – 30</td>
              <td>แข็งมาก (Very Stiff: 200–400)</td>
            </tr>
            <tr>
              <td class="col-formula">&gt; 50</td>
              <td>แน่นมาก (Very Dense) · &phi; &gt; 41&deg;</td>
              <td class="col-formula">&gt; 30</td>
              <td>แข็งแกร่ง (Hard: &gt;400 kPa)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="two-cards">
        <div class="info-card blue">
          <span class="info-card-title">การปรับแก้พลังงานและแรงดันดินทับ</span>
          <p><strong>N<span class="sub">60</span></strong> = (N &middot; &eta;<span class="sub">H</span>&eta;<span class="sub">B</span>&eta;<span class="sub">S</span>&eta;<span class="sub">R</span>) &divide; 60 (มาตรฐานพลังงาน 60%)<br/><strong>(N<span class="sub">1</span>)<span class="sub">60</span></strong> = C<span class="sub">N</span> &middot; N<span class="sub">60</span> โดย C<span class="sub">N</span> = &radic;(100/&sigma;'<span class="sub">v</span>) &le; 1.7</p>
        </div>
        <div class="info-card mint">
          <span class="info-card-title">ความสัมพันธ์ Meyerhof ที่ใช้บ่อย</span>
          <p>ฐานรากแผ่ทราย (ทรุด 25 มม.): <strong>q<span class="sub">all</span> &approx; 12 N<span class="sub">60</span></strong> (kPa)<br/>ปลายเข็มตอกในทราย: <strong>q<span class="sub">p</span> = 40N<span class="sub">60</span>(L/D) &le; 400N<span class="sub">60</span></strong></p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · จุดระวังในการแปลผล SPT',
      html: '<strong>1)</strong> ตัด 15 ซม. แรกทิ้งเสมอ ใช้เฉพาะผลรวม 30 ซม. หลัง (<strong>N = N<span class="sub">2</span> + N<span class="sub">3</span></strong>) <strong>2)</strong> ค่า SPT แม่นยำใน<strong>ดินทราย</strong>มากกว่าดินเหนียวอ่อน (ดินเหนียวอ่อน กทม. ควรใช้ Vane Shear หรือเก็บตัวอย่างกด q<span class="sub">u</span>) <strong>3)</strong> ทรายละเอียดใต้ระดับน้ำที่ N &gt; 15 ให้ปรับแก้ Dilatancy: <strong>N\' = 15 + 0.5(N &minus; 15)</strong>',
    },
  });
}

/* ============================================================================
   PAGE 96 — น้ำซึมและการพังทลายแบบ Piping (Seepage & Piping)
   ============================================================================ */
function renderPage96() {
  const svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p96-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#1d4ed8"/>
      </marker>
      <marker id="p96-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p96-arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
      <pattern id="p96-clay" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#cbd5e1"/>
        <path d="M0 16 L16 0" stroke="#64748b" stroke-width="1"/>
      </pattern>
    </defs>

    <rect x="4" y="4" width="592" height="234" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>

    <!-- Upstream Water -->
    <rect x="14" y="38" width="214" height="62" fill="#bae6fd" opacity="0.85"/>
    <line x1="14" y1="38" x2="228" y2="38" stroke="#0284c7" stroke-width="2"/>
    <polygon points="90,38 84,30 96,30" fill="#0284c7"/>
    <text x="104" y="34" font-size="9.5" font-weight="700" fill="#0369a1">ระดับน้ำเหนือเขื่อน</text>

    <!-- Downstream Tailwater -->
    <rect x="358" y="88" width="228" height="12" fill="#bae6fd" opacity="0.7"/>
    <line x1="358" y1="88" x2="586" y2="88" stroke="#0284c7" stroke-width="1.5"/>
    <text x="488" y="82" font-size="9" font-weight="700" fill="#0369a1">ระดับน้ำท้ายน้ำ</text>

    <!-- Head difference H indicator -->
    <line x1="38" y1="40" x2="38" y2="86" stroke="#0e2240" stroke-width="1.4" marker-start="url(#p96-arr-n)" marker-end="url(#p96-arr-n)"/>
    <line x1="32" y1="88" x2="180" y2="88" stroke="#0284c7" stroke-width="1" stroke-dasharray="3 3"/>
    <rect x="44" y="54" width="38" height="18" rx="4" fill="rgba(255,255,255,0.88)"/>
    <text x="63" y="67" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">H</text>

    <!-- Permeable Sand Stratum -->
    <rect x="14" y="100" width="572" height="104" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
    <text x="26" y="196" font-size="9" font-weight="700" fill="#92400e">ชั้นดินทรายที่น้ำซึมผ่านได้ (k)</text>

    <!-- Impermeable Base Layer -->
    <rect x="14" y="204" width="572" height="24" fill="url(#p96-clay)" stroke="#475569" stroke-width="1.2"/>
    <text x="300" y="220" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">ชั้นดินทึบน้ำ / หินดาน (Impermeable Boundary)</text>

    <!-- Concrete Dam + Sheet-Pile Cutoff Wall -->
    <polygon points="228,24 274,24 358,86 358,104 228,104" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
    <text x="278" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">ตัวเขื่อน</text>
    <!-- Cutoff wall (Sheet Pile) -->
    <rect x="234" y="104" width="8" height="48" fill="#334155" stroke="#0f172a" stroke-width="1.2"/>
    <text x="158" y="132" font-size="8.5" font-weight="700" fill="#1e293b">Cutoff Wall</text>
    <line x1="210" y1="129" x2="232" y2="129" stroke="#334155" stroke-width="1"/>

    <!-- FLOW LINES (Nf = 3 channels => 2 interior flow lines + top/bottom boundaries) -->
    <!-- Flow line 1 (tight around cutoff & dam base) -->
    <path d="M188,100 C188,154 222,166 244,164 C284,162 346,144 374,100" fill="none" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#p96-arr-b)"/>
    <!-- Flow line 2 (middle) -->
    <path d="M138,100 C140,174 205,184 252,183 C316,182 384,162 414,100" fill="none" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#p96-arr-b)"/>
    <!-- Flow line 3 (outer near bottom) -->
    <path d="M84,100 C88,192 185,199 266,198 C355,198 430,178 462,100" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#p96-arr-b)"/>

    <!-- EQUIPOTENTIAL LINES (Nd = 6 drops => 5 interior curves orthogonal at 90 deg) -->
    <path d="M234,122 Q180,148 160,204" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2.5"/>
    <path d="M238,152 Q226,178 224,204" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2.5"/>
    <path d="M276,104 Q282,158 286,204" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2.5"/>
    <path d="M322,104 Q338,154 354,204" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2.5"/>
    <path d="M358,104 Q395,148 426,204" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2.5"/>

    <!-- 90-degree orthogonality badge -->
    <rect x="287" y="166" width="8" height="8" fill="none" stroke="#0e2240" stroke-width="1"/>
    <text x="300" y="177" font-size="8" font-weight="700" fill="#0e2240">ตัดกัน 90°</text>

    <!-- Highlighted Exit Zone / Piping Danger -->
    <ellipse cx="386" cy="112" rx="30" ry="20" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
    <line x1="386" y1="126" x2="386" y2="96" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p96-arr-r)"/>
    <!-- Piping callout -->
    <rect x="390" y="16" width="192" height="52" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
    <text x="486" y="33" text-anchor="middle" font-size="9.8" font-weight="700" fill="#b91c1c">จุดเสี่ยง Piping / Sand Boiling</text>
    <text x="486" y="47" text-anchor="middle" font-size="8.5" fill="#7f1d1d">แรงน้ำดันขึ้นที่ตีนเขื่อนท้ายน้ำ</text>
    <text x="486" y="60" text-anchor="middle" font-size="8.5" font-weight="700" fill="#991b1b">เช็ก i_exit = Δh / ΔL เทียบกับ i_c</text>
    <line x1="436" y1="68" x2="398" y2="94" stroke="#dc2626" stroke-width="1.3"/>

    <!-- Legend strip bottom-right inside sand -->
    <rect x="444" y="148" width="136" height="48" rx="6" fill="rgba(255,255,255,0.92)" stroke="#cbd5e1"/>
    <line x1="452" y1="163" x2="474" y2="163" stroke="#1d4ed8" stroke-width="2"/>
    <text x="479" y="166" font-size="8.6" font-weight="700" fill="#1e3a8a">เส้นการไหล (N_f)</text>
    <line x1="452" y1="181" x2="474" y2="181" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 2"/>
    <text x="479" y="184" font-size="8.6" font-weight="700" fill="#991b1b">เส้นศักย์เท่า (N_d)</text>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_G,
    title: 'น้ำซึมและการพังทลายแบบ Piping',
    subtitle: 'การอ่านตาข่ายการไหล (Flow Net) คำนวณอัตราการซึม และตรวจสอบความปลอดภัยต่อทรายดูด',
    pageNum: '96',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ค่าที่ต้องวิเคราะห์</th>
              <th style="width:39%;">สูตรคำนวณมาตรฐาน</th>
              <th style="width:34%;">ความหมายและแนวทางป้องกัน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">อัตราการซึมผ่านดิน (q)</td>
              <td class="col-formula">q = k &middot; H &middot; (N<span class="sub">f</span> &divide; N<span class="sub">d</span>)</td>
              <td>N<span class="sub">f</span> = ช่องการไหล · N<span class="sub">d</span> = ช่องศักย์เท่า (ม.<span class="sup">3</span>/วิ/ม.)</td>
            </tr>
            <tr>
              <td class="col-key">ความลาดชลศาสตร์ขาออก</td>
              <td class="col-formula">i<span class="sub">exit</span> = &Delta;h &divide; &Delta;L = (H / N<span class="sub">d</span>) &divide; &Delta;L</td>
              <td>วัด &Delta;L ที่ช่องเล็กสุดบริเวณตีนเขื่อนท้ายน้ำ</td>
            </tr>
            <tr>
              <td class="col-key">ความลาดวิกฤต (Critical)</td>
              <td class="col-formula">i<span class="sub">c</span> = &gamma;' &divide; &gamma;<span class="sub">w</span> = (G<span class="sub">s</span> &minus; 1) &divide; (1 + e) &approx; 1.0</td>
              <td>จุดที่ &sigma;' = 0 ดินสูญเสียกำลังรับแรง (Quick Condition)</td>
            </tr>
            <tr>
              <td class="col-key">ความปลอดภัยต่อ Piping</td>
              <td class="col-formula">FS = i<span class="sub">c</span> &divide; i<span class="sub">exit</span> &ge; 3.0 – 4.0</td>
              <td>หากต่ำกว่าเกณฑ์ น้ำจะพัดเม็ดทรายจนฐานเขื่อนทรุดพัง</td>
            </tr>
            <tr>
              <td class="col-key">มาตรการป้องกัน Piping</td>
              <td class="col-formula">เพิ่มความยาวเส้นทางน้ำไหล (&Delta;L, N<span class="sub">d</span>)</td>
              <td>ตอก <strong>Cutoff Wall / Sheet Pile</strong> ลึกขึ้น · ปูตัวกรองถ่วงน้ำหนัก (Weighted Filter)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณ Flow Net และเช็ก FS ต่อ Piping',
      html: 'เขื่อนต่างระดับน้ำ H = 6 ม. ดินทราย k = 2&times;10<span class="sup">&minus;5</span> ม./วิ, G<span class="sub">s</span> = 2.65, e = 0.65 ตาข่ายมี N<span class="sub">f</span> = 3, N<span class="sub">d</span> = 6 และช่องออก &Delta;L = 2.5 ม.: <strong>1)</strong> q = (2&times;10<span class="sup">&minus;5</span>)(6)(3/6) = <strong>6&times;10<span class="sup">&minus;5</span> ม.<span class="sup">3</span>/วิ/ม.</strong> <strong>2)</strong> i<span class="sub">c</span> = (2.65&minus;1)/1.65 = <strong>1.0</strong> และ i<span class="sub">exit</span> = (6/6)/2.5 = <strong>0.40</strong> &rarr; <strong>FS = 1.0/0.40 = 2.5</strong> (ต่ำกว่าเกณฑ์ 3–4 ต้องเพิ่มความลึก Sheet Pile!)',
    },
  });
}

/* ============================================================================
   PAGE 97 — ออกแบบฐานรากแผ่รับโมเมนต์ (Eccentrically Loaded Spread Footing)
   ============================================================================ */
function renderPage97() {
  const svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p97-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#1d4ed8"/>
      </marker>
      <marker id="p97-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p97-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#059669"/>
      </marker>
      <marker id="p97-arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- LEFT PANEL: e <= B/6 (Middle-Third Rule Satisfied) -->
    <g transform="translate(6, 6)">
      <rect x="0" y="0" width="288" height="230" rx="10" fill="#f8fafc" stroke="#a7f3d0" stroke-width="1.4"/>
      <rect x="0" y="0" width="288" height="26" rx="10" fill="#d1fae5"/>
      <rect x="0" y="16" width="288" height="10" fill="#d1fae5"/>
      <text x="144" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">กรณี 1: e ≤ B/6 (อยู่ใน Middle-Third · อัดเต็มฐาน)</text>

      <!-- Centerline -->
      <line x1="144" y1="36" x2="144" y2="196" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>

      <!-- Column -->
      <rect x="128" y="54" width="32" height="44" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
      <!-- Vertical load P + Moment M -->
      <line x1="144" y1="32" x2="144" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p97-arr-r)"/>
      <text x="135" y="45" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">P</text>
      <path d="M164,46 A18,18 0 0,1 180,62" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#p97-arr-r)"/>
      <text x="184" y="52" font-size="10" font-weight="700" fill="#ea580c">M</text>
      <text x="184" y="64" font-size="8.5" fill="#475569">(e = M/P)</text>

      <!-- Footing width B = 180 (x=54..234) -->
      <rect x="54" y="98" width="180" height="24" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
      <!-- Middle-Third Highlight (x=114..174) -->
      <rect x="114" y="98" width="60" height="24" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="144" y="114" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">B/3 (Kern)</text>

      <!-- Equivalent eccentric load arrow inside middle-third -->
      <line x1="162" y1="74" x2="162" y2="96" stroke="#059669" stroke-width="2" marker-end="url(#p97-arr-g)"/>
      <text x="170" y="88" font-size="8.5" font-weight="700" fill="#059669">e ≤ B/6</text>

      <!-- Trapezoidal Bearing Pressure Diagram -->
      <polygon points="54,126 234,126 234,192 54,148" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.8"/>
      <!-- Upward pressure arrows -->
      <line x1="68" y1="150" x2="68" y2="128" stroke="#059669" stroke-width="1.4" marker-end="url(#p97-arr-g)"/>
      <line x1="114" y1="162" x2="114" y2="128" stroke="#059669" stroke-width="1.4" marker-end="url(#p97-arr-g)"/>
      <line x1="166" y1="175" x2="166" y2="128" stroke="#059669" stroke-width="1.4" marker-end="url(#p97-arr-g)"/>
      <line x1="220" y1="188" x2="220" y2="128" stroke="#059669" stroke-width="1.5" marker-end="url(#p97-arr-g)"/>

      <text x="48" y="156" text-anchor="end" font-size="9.5" font-weight="700" fill="#065f46">q_min</text>
      <text x="48" y="167" text-anchor="end" font-size="8" fill="#059669">≥ 0</text>
      <text x="240" y="190" font-size="9.5" font-weight="700" fill="#065f46">q_max</text>

      <!-- Width B dim -->
      <line x1="56" y1="210" x2="232" y2="210" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p97-arr-n)" marker-end="url(#p97-arr-n)"/>
      <text x="144" y="223" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">ความกว้างฐาน B (รับแรงอัดเต็มหน้าตัด)</text>
    </g>

    <!-- RIGHT PANEL: e > B/6 (Lift-Off / Triangular Pressure) -->
    <g transform="translate(306, 6)">
      <rect x="0" y="0" width="288" height="230" rx="10" fill="#f8fafc" stroke="#fecaca" stroke-width="1.4"/>
      <rect x="0" y="0" width="288" height="26" rx="10" fill="#fee2e2"/>
      <rect x="0" y="16" width="288" height="10" fill="#fee2e2"/>
      <text x="144" y="17" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">กรณี 2: e &gt; B/6 (พ้นช่วงกลาง · ฐานยกตัว!)</text>

      <!-- Centerline -->
      <line x1="144" y1="36" x2="144" y2="196" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>

      <!-- Column -->
      <rect x="128" y="54" width="32" height="44" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
      <line x1="192" y1="42" x2="192" y2="94" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p97-arr-r)"/>
      <text x="200" y="58" font-size="9.5" font-weight="700" fill="#dc2626">P (เยื้องมาก)</text>
      <text x="200" y="72" font-size="8.8" font-weight="700" fill="#b91c1c">e &gt; B/6</text>

      <!-- e bracket -->
      <line x1="144" y1="84" x2="190" y2="84" stroke="#dc2626" stroke-width="1.2"/>
      <text x="167" y="80" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">e</text>

      <!-- Footing width B = 180 (x=54..234) -->
      <rect x="54" y="98" width="180" height="24" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
      <!-- Middle-Third dashed box -->
      <rect x="114" y="98" width="60" height="24" fill="none" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>

      <!-- Lift-off zone (x=54..110) -->
      <rect x="54" y="126" width="56" height="24" fill="#fef2f2" stroke="#fca5a5" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="82" y="141" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">ยกตัว (q=0)</text>

      <!-- Triangular Bearing Pressure over active length 3(B/2 - e) -->
      <polygon points="110,126 234,126 234,196" fill="rgba(220,38,38,0.22)" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="150" y1="148" x2="150" y2="128" stroke="#dc2626" stroke-width="1.4" marker-end="url(#p97-arr-r)"/>
      <line x1="186" y1="168" x2="186" y2="128" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p97-arr-r)"/>
      <line x1="222" y1="189" x2="222" y2="128" stroke="#dc2626" stroke-width="1.6" marker-end="url(#p97-arr-r)"/>
      <text x="240" y="192" font-size="9.5" font-weight="700" fill="#991b1b">q_max</text>
      <text x="240" y="203" font-size="8" fill="#b91c1c">พุ่งสูง!</text>

      <!-- Active length 3(B/2 - e) -->
      <line x1="112" y1="210" x2="232" y2="210" stroke="#dc2626" stroke-width="1.2" marker-start="url(#p97-arr-n)" marker-end="url(#p97-arr-n)"/>
      <text x="172" y="223" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">ระยะรับแรง = 3(B/2 − e)</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_G,
    title: 'ออกแบบฐานรากแผ่รับโมเมนต์',
    subtitle: 'กฎ Middle-Third (e ≤ B/6) การกระจายแรงดันใต้ฐาน และวิธีพื้นที่ประสิทธิผลของ Meyerhof',
    pageNum: '97',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">รายการตรวจสอบ</th>
              <th style="width:41%;">สูตรคำนวณมาตรฐาน</th>
              <th style="width:32%;">เกณฑ์ออกแบบทางวิศวกรรม</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ระยะเยื้องศูนย์ (e)</td>
              <td class="col-formula">e = M &divide; P</td>
              <td>เทียบกับค่าวิกฤต <strong>B/6</strong> (กฎ 1 ใน 3 ตรงกลาง)</td>
            </tr>
            <tr>
              <td class="col-key">แรงดันเมื่อ e &le; B/6</td>
              <td class="col-formula">q<span class="sub">max,min</span> = (P / BL) &middot; (1 &plusmn; 6e / B)</td>
              <td>ฐานรับแรงอัดเต็มพื้นที่ · เช็ก q<span class="sub">max</span> &le; q<span class="sub">all</span></td>
            </tr>
            <tr>
              <td class="col-key">แรงดันเมื่อ e &gt; B/6</td>
              <td class="col-formula">q<span class="sub">max</span> = 2P &divide; [3L(B/2 &minus; e)]</td>
              <td>เกิดแรงดันสามเหลี่ยม · ควรหลีกเลี่ยงในงานจริง</td>
            </tr>
            <tr>
              <td class="col-key">ความกว้างประสิทธิผล (Meyerhof)</td>
              <td class="col-formula">B' = B &minus; 2e<span class="sub">B</span> &nbsp;|&nbsp; L' = L &minus; 2e<span class="sub">L</span></td>
              <td>แทน B', L' ในสูตรกำลังแบกทาน q<span class="sub">u</span> และคิด A' = B'L'</td>
            </tr>
            <tr>
              <td class="col-key">โมเมนต์ 2 แกน (Biaxial Kern)</td>
              <td class="col-formula">(6e<span class="sub">B</span> / B) + (6e<span class="sub">L</span> / L) &le; 1.0</td>
              <td>ขอบเขตรูปสี่เหลี่ยมข้าวหลามตัดที่ไม่ให้ฐานยกตัว</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างเช็กกฎ Middle-Third (e &le; B/6)',
      html: 'ฐานรากขนาด <strong>B = 2.4 ม., L = 2.4 ม.</strong> รับแรงแนวดิ่ง P = 600 kN และโมเมนต์ M = 180 kN&middot;m: หา <strong>e = 180/600 = 0.30 ม.</strong> ซึ่ง <strong>&le; B/6 (= 0.40 ม.)</strong> จึงไม่ยกตัว! แทนสูตรได้ q<span class="sub">max,min</span> = (600/5.76)&times;(1 &plusmn; 6&times;0.30/2.4) = 104.2(1 &plusmn; 0.75) &rarr; <strong>q<span class="sub">max</span> = 182.3 kPa, q<span class="sub">min</span> = 26.0 kPa</strong>',
    },
  });
}

/* ============================================================================
   PAGE 98 — แรงดึงผิวเสาเข็มด้านลบ (Negative Skin Friction / Downdrag)
   ============================================================================ */
function renderPage98() {
  const svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p98-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p98-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#059669"/>
      </marker>
      <marker id="p98-arr-n" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- LEFT SECTION: Soil Profile & Pile Dragload -->
    <rect x="6" y="6" width="388" height="230" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>

    <!-- Layer 1: New Fill -->
    <rect x="14" y="42" width="372" height="26" fill="#fed7aa" stroke="#ea580c" stroke-width="1"/>
    <text x="24" y="59" font-size="9" font-weight="700" fill="#9a3412">ดินถมใหม่ (Δq)</text>
    <!-- Surcharge arrows -->
    <line x1="60" y1="22" x2="60" y2="39" stroke="#ea580c" stroke-width="1.6" marker-end="url(#p98-arr-r)"/>
    <line x1="94" y1="22" x2="94" y2="39" stroke="#ea580c" stroke-width="1.6" marker-end="url(#p98-arr-r)"/>
    <line x1="306" y1="22" x2="306" y2="39" stroke="#ea580c" stroke-width="1.6" marker-end="url(#p98-arr-r)"/>
    <line x1="340" y1="22" x2="340" y2="39" stroke="#ea580c" stroke-width="1.6" marker-end="url(#p98-arr-r)"/>

    <!-- Layer 2: Soft Consolidating Clay -->
    <rect x="14" y="68" width="372" height="92" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="24" y="88" font-size="9.5" font-weight="700" fill="#334155">ดินเหนียวอ่อน (เช่น กทม.)</text>
    <text x="24" y="102" font-size="8.5" fill="#b91c1c" font-weight="600">กำลังทรุดตัว: S_ดิน &gt; S_เข็ม</text>
    <text x="256" y="96" font-size="9" font-weight="700" fill="#dc2626">แรงดึงผิวด้านลบ</text>
    <text x="256" y="110" font-size="8.8" font-weight="700" fill="#dc2626">(Negative Q_nf)</text>
    <text x="256" y="123" font-size="8" fill="#7f1d1d">ฉุดเสาเข็มลง!</text>

    <!-- Layer 3: Dense Sand Bearing Layer -->
    <rect x="14" y="160" width="372" height="68" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>
    <text x="24" y="182" font-size="9.5" font-weight="700" fill="#92400e">ชั้นทรายแน่นรับปลายเข็ม</text>
    <text x="24" y="196" font-size="8.5" fill="#047857" font-weight="600">S_เข็ม &gt; S_ดิน</text>
    <text x="256" y="184" font-size="9" font-weight="700" fill="#047857">แรงต้านผิวบวก (Q_s)</text>
    <text x="256" y="218" font-size="9" font-weight="700" fill="#047857">แรงต้านปลายเข็ม (Q_p)</text>

    <!-- Neutral Plane line -->
    <line x1="14" y1="154" x2="386" y2="154" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 3"/>
    <rect x="24" y="142" width="136" height="17" rx="4" fill="#f3e8ff" stroke="#c084fc"/>
    <text x="92" y="154" text-anchor="middle" font-size="8.6" font-weight="700" fill="#6b21a8">ระนาบสะเทิน (Neutral Plane)</text>

    <!-- Pile Cap + Working Load Q_dead -->
    <rect x="172" y="28" width="60" height="18" rx="3" fill="#64748b" stroke="#1e293b" stroke-width="1.4"/>
    <line x1="202" y1="8" x2="202" y2="26" stroke="#0e2240" stroke-width="2.4" marker-end="url(#p98-arr-n)"/>
    <text x="210" y="20" font-size="9.5" font-weight="700" fill="#0e2240">P_ใช้งาน</text>

    <!-- Pile Shaft -->
    <rect x="190" y="46" width="24" height="156" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>

    <!-- RED Downward Drag arrows above Neutral Plane -->
    <line x1="181" y1="74" x2="181" y2="96" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p98-arr-r)"/>
    <line x1="181" y1="112" x2="181" y2="138" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p98-arr-r)"/>
    <line x1="223" y1="74" x2="223" y2="96" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p98-arr-r)"/>
    <line x1="223" y1="112" x2="223" y2="138" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p98-arr-r)"/>

    <!-- GREEN Upward Positive Skin Friction below Neutral Plane -->
    <line x1="181" y1="196" x2="181" y2="168" stroke="#059669" stroke-width="2.2" marker-end="url(#p98-arr-g)"/>
    <line x1="223" y1="196" x2="223" y2="168" stroke="#059669" stroke-width="2.2" marker-end="url(#p98-arr-g)"/>
    <!-- End bearing Qp -->
    <line x1="202" y1="224" x2="202" y2="205" stroke="#059669" stroke-width="2.5" marker-end="url(#p98-arr-g)"/>

    <!-- RIGHT SECTION: Axial Load Profile Q(z) -->
    <rect x="404" y="6" width="190" height="230" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/>
    <text x="499" y="24" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e40af">แรงอัดในเสาเข็ม Q(z)</text>

    <!-- Axes -->
    <line x1="426" y1="44" x2="578" y2="44" stroke="#334155" stroke-width="1.4" marker-end="url(#p98-arr-n)"/>
    <line x1="426" y1="44" x2="426" y2="212" stroke="#334155" stroke-width="1.4" marker-end="url(#p98-arr-n)"/>
    <text x="572" y="39" text-anchor="end" font-size="8.5" font-weight="700" fill="#334155">แรงอัด Q</text>
    <text x="419" y="218" font-size="8.5" font-weight="700" fill="#334155">ลึก z</text>

    <!-- Neutral Plane line extended -->
    <line x1="426" y1="154" x2="578" y2="154" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 3"/>

    <!-- Axial load curve -->
    <polygon points="426,44 476,44 554,154 466,202 426,202" fill="rgba(220,38,38,0.12)"/>
    <polyline points="476,44 554,154 466,202" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <circle cx="554" cy="154" r="4.5" fill="#7c3aed"/>

    <text x="478" y="60" font-size="8.5" font-weight="700" fill="#0e2240">P_ใช้งาน</text>
    <text x="515" y="102" font-size="8.2" font-weight="700" fill="#dc2626">+ Q_nf</text>
    <rect x="444" y="130" width="136" height="19" rx="4" fill="#f3e8ff"/>
    <text x="512" y="143" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6b21a8">Q_max = P + Q_nf สูงสุด!</text>
    <text x="472" y="206" font-size="8.5" font-weight="700" fill="#047857">Q_p (ปลายเข็ม)</text>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_G,
    title: 'แรงดึงผิวเสาเข็มด้านลบ',
    subtitle: 'กลไก Negative Skin Friction ในชั้นดินเหนียวอ่อน ระนาบสะเทิน และการป้องกันความเสียหาย',
    pageNum: '98',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ประเด็นสำคัญ</th>
              <th style="width:36%;">สูตร / หลักการ</th>
              <th style="width:37%;">รายละเอียดและการประยุกต์ใช้งาน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">สาเหตุการเกิด Q<span class="sub">nf</span></td>
              <td class="col-formula">S<span class="sub">ดิน</span> &gt; S<span class="sub">เสาเข็ม</span></td>
              <td>ถมดินใหม่บนดินอ่อน · สูบน้ำบาดาลจนดินทรุด · ดินอ่อนถูกรบกวนจากการตอกเข็ม</td>
            </tr>
            <tr>
              <td class="col-key">ระนาบสะเทิน (Neutral Plane)</td>
              <td class="col-formula">S<span class="sub">ดิน</span> = S<span class="sub">เสาเข็ม</span></td>
              <td>จุดเปลี่ยนจากแรงดึงลงเป็นแรงต้านขึ้น และเป็นจุดที่ <strong>แรงอัดในเสาเข็มสูงที่สุด</strong></td>
            </tr>
            <tr>
              <td class="col-key">สูตรคำนวณ (&beta;-Method)</td>
              <td class="col-formula">Q<span class="sub">nf</span> = &Sigma;(&beta; &middot; &sigma;'<span class="sub">v</span> &middot; A<span class="sub">s</span>)</td>
              <td>&beta; = K<span class="sub">0</span>tan&delta; &approx; 0.25–0.35 (ดินเหนียวอ่อน) · ดินเหนียวระยะสั้นใช้ &alpha;&middot;s<span class="sub">u</span></td>
            </tr>
            <tr>
              <td class="col-key">การตรวจสอบกำลังเสาเข็ม</td>
              <td class="col-formula">P<span class="sub">dead</span> + Q<span class="sub">nf</span> &le; P<span class="sub">struct</span></td>
              <td>เช็กกำลังวัสดุเสาเข็มที่ระดับ Neutral Plane (ไม่รวม Live Load ชั่วคราวกับ Q<span class="sub">nf</span>)</td>
            </tr>
            <tr>
              <td class="col-key">วิธีลดแรงดึงผิวด้านลบ</td>
              <td class="col-formula">ลดแรงเสียดทานผิว / ลดดินทรุด</td>
              <td><strong>ทาเคลือบ Bitumen</strong> (ลดได้ 70–90%) · Preloading ดินก่อนตอก · สวมปลอก (Sleeve)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ความเข้าใจผิดที่ออกสอบบ่อยที่สุด',
      html: 'แรงดึงผิวด้านลบ (Negative Skin Friction) <strong>ไม่ได้ลดกำลังแบกทานประลัยของดินชั้นล่าง (Q<span class="sub">ult</span>)</strong> แต่ทำหน้าที่เป็น <strong>"น้ำหนักบรรทุกเพิ่ม (Dragload)"</strong> ที่ฉุดตัวเสาเข็มให้ทรุดตัวเพิ่ม (Downdrag) และเพิ่มแรงอัดในเนื้อเสาเข็ม! สำหรับกลุ่มเข็มที่ตอกชิดกัน ให้คิด Q<span class="sub">nf</span> รอบเส้นรอบรูปของกลุ่มเข็มแทนการบวกแยกทุกต้น',
    },
  });
}

/* ============================================================================
   PAGE 99 — การสำรวจและเก็บตัวอย่างดิน (Site Investigation & Soil Sampling)
   ============================================================================ */
function renderPage99() {
  const svg = `
  <svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p99-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#1d4ed8"/>
      </marker>
      <marker id="p99-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#d97706"/>
      </marker>
    </defs>

    <!-- Left: Boring Rig & Borehole Soil Profile -->
    <rect x="6" y="6" width="234" height="228" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="123" y="23" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">การเจาะสำรวจชั้นดิน (Borehole)</text>

    <!-- Tripod Rig -->
    <line x1="108" y1="30" x2="72" y2="86" stroke="#334155" stroke-width="2.2"/>
    <line x1="108" y1="30" x2="144" y2="86" stroke="#334155" stroke-width="2.2"/>
    <line x1="108" y1="30" x2="108" y2="86" stroke="#64748b" stroke-width="1.4"/>
    <circle cx="108" cy="34" r="4" fill="#ea580c"/>
    <text x="160" y="54" font-size="8.6" font-weight="700" fill="#334155">ขาหยั่งเจาะ</text>
    <text x="160" y="66" font-size="8" fill="#64748b">Wash / Rotary</text>

    <!-- Ground surface -->
    <line x1="14" y1="86" x2="232" y2="86" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Soil Layers -->
    <rect x="14" y="86" width="218" height="46" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.8"/>
    <text x="20" y="106" font-size="8.6" font-weight="700" fill="#334155">ดินเหนียวอ่อน</text>
    <text x="20" y="119" font-size="7.8" fill="#1d4ed8">เก็บ Shelby Tube</text>

    <rect x="14" y="132" width="218" height="46" fill="#fed7aa" stroke="#ea580c" stroke-width="0.8"/>
    <text x="20" y="152" font-size="8.6" font-weight="700" fill="#9a3412">ดินเหนียวแข็ง</text>
    <text x="20" y="165" font-size="7.8" fill="#9a3412">ตอก SPT ทุก 1.5 ม.</text>

    <rect x="14" y="178" width="218" height="48" fill="#fef3c7" stroke="#b45309" stroke-width="0.8"/>
    <text x="20" y="198" font-size="8.6" font-weight="700" fill="#92400e">ชั้นทรายแน่น</text>
    <text x="20" y="211" font-size="7.8" fill="#92400e">เจาะเข้า ≥ 3–5 ม.</text>

    <!-- Borehole Casing + Drill Rod -->
    <rect x="98" y="86" width="20" height="126" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
    <rect x="106" y="38" width="4" height="156" fill="#1e293b"/>
    <!-- Groundwater symbol -->
    <polygon points="154,104 148,96 160,96" fill="#0284c7"/>
    <line x1="145" y1="106" x2="163" y2="106" stroke="#0284c7" stroke-width="1.2"/>
    <text x="166" y="105" font-size="8.2" font-weight="700" fill="#0369a1">GWT</text>

    <!-- Sampling points highlighted -->
    <rect x="101" y="106" width="14" height="20" fill="#2563eb" opacity="0.85"/>
    <rect x="101" y="186" width="14" height="20" fill="#d97706" opacity="0.85"/>

    <!-- Connector arrows to right comparison cards -->
    <path d="M118,116 L252,68" fill="none" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4 2" marker-end="url(#p99-arr-b)"/>
    <path d="M118,196 L252,174" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 2" marker-end="url(#p99-arr-o)"/>

    <!-- Right Top Card: Undisturbed Sample (Thin-Walled Shelby Tube) -->
    <g transform="translate(254, 6)">
      <rect x="0" y="0" width="340" height="108" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
      <rect x="0" y="0" width="340" height="24" rx="10" fill="#dbeafe"/>
      <rect x="0" y="14" width="340" height="10" fill="#dbeafe"/>
      <text x="170" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">1. ตัวอย่างคงสภาพ (Undisturbed · Shelby Tube)</text>

      <!-- Cross section of thin-walled tube -->
      <circle cx="48" cy="65" r="24" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
      <circle cx="48" cy="65" r="21" fill="#e2e8f0" stroke="#1d4ed8" stroke-width="1.2"/>
      <text x="48" y="68" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0e2240">ผนังบาง</text>
      <text x="48" y="100" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">A_r ≤ 10%</text>

      <text x="88" y="45" font-size="9.2" font-weight="700" fill="#0e2240">วิธีเก็บ: กดไฮดรอลิกช้าๆ ลงดินเหนียว (ห้ามตอก!)</text>
      <text x="88" y="61" font-size="8.8" fill="#334155">• คงโครงสร้างเม็ดดินและค่า e ตามธรรมชาติไว้ได้</text>
      <text x="88" y="76" font-size="8.8" fill="#334155">• ใช้ทดสอบ: <tspan font-weight="700" fill="#1e40af">Consolidation, Triaxial, q_u</tspan></text>
      <text x="88" y="92" font-size="8.5" fill="#475569">• เคลือบพาราฟินปิดหัว–ท้ายทันทีเพื่อรักษาความชื้น</text>
    </g>

    <!-- Right Bottom Card: Disturbed Sample (Split-Spoon SPT) -->
    <g transform="translate(254, 124)">
      <rect x="0" y="0" width="340" height="110" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
      <rect x="0" y="0" width="340" height="24" rx="10" fill="#fef3c7"/>
      <rect x="0" y="14" width="340" height="10" fill="#fef3c7"/>
      <text x="170" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">2. ตัวอย่างถูกรบกวน (Disturbed · Split-Spoon SPT)</text>

      <!-- Cross section of thick-walled tube -->
      <circle cx="48" cy="65" r="24" fill="#d97706" stroke="#78350f" stroke-width="1.5"/>
      <circle cx="48" cy="65" r="15" fill="#fef3c7" stroke="#78350f" stroke-width="1.2"/>
      <text x="48" y="68" text-anchor="middle" font-size="8" font-weight="700" fill="#78350f">ผนังหนา</text>
      <text x="48" y="101" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">A_r ≈ 110%</text>

      <text x="88" y="45" font-size="9.2" font-weight="700" fill="#0e2240">วิธีเก็บ: ตอกด้วยลูกตุ้ม SPT หรือขุดเก็บด้วยสว่านมือ</text>
      <text x="88" y="61" font-size="8.8" fill="#334155">• โครงสร้างดินเดิมเสียรูป แต่ขนาดเม็ดดินยังครบถ้วน</text>
      <text x="88" y="76" font-size="8.8" fill="#334155">• ใช้ทดสอบ: <tspan font-weight="700" fill="#b45309">จำแนกดิน, Sieve, Atterberg, G_s</tspan></text>
      <text x="88" y="92" font-size="8.5" fill="#475569">• ห้ามนำไปทดสอบ Consolidation หรือกำลังเฉือนดินเดิม</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_G,
    title: 'การสำรวจและเก็บตัวอย่างดิน',
    subtitle: 'การวางแผนหลุมเจาะ ความต่างระหว่างตัวอย่างคงสภาพกับถูกรบกวน และการทดสอบในสนาม',
    pageNum: '99',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">หัวข้อการสำรวจดิน</th>
              <th style="width:36%;">เกณฑ์มาตรฐาน / สูตร</th>
              <th style="width:37%;">การประยุกต์ใช้ในงานก่อสร้างไทย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ความลึกหลุมเจาะ</td>
              <td class="col-formula">1.5B – 3B หรือ &Delta;&sigma; &le; 0.1&sigma;'<span class="sub">0</span></td>
              <td>ฐานรากเข็มต้องเจาะทะลุเข้าชั้นทรายแน่น/หินอย่างน้อย 3–5 ม.</td>
            </tr>
            <tr>
              <td class="col-key">ระยะห่างหลุมเจาะ</td>
              <td class="col-formula">อาคาร 15–30 ม. · ถนน 100–300 ม.</td>
              <td>อาคารสูง/ดินแปรปรวนลดเหลือ 10–15 ม. (อย่างน้อย 2–3 หลุม)</td>
            </tr>
            <tr>
              <td class="col-key">อัตราส่วนพื้นที่กระบอก (A<span class="sub">r</span>)</td>
              <td class="col-formula">A<span class="sub">r</span> = [(D<span class="sub">o</span><span class="sup">2</span> &minus; D<span class="sub">i</span><span class="sup">2</span>) / D<span class="sub">i</span><span class="sup">2</span>] &times; 100%</td>
              <td>ตัวอย่างคงสภาพต้องได้ <strong>A<span class="sub">r</span> &le; 10%</strong> (Shelby Tube 3 นิ้ว)</td>
            </tr>
            <tr>
              <td class="col-key">Wash vs Rotary Boring</td>
              <td class="col-formula">ฉีดน้ำล้างดิน / หัวเจาะหมุน</td>
              <td>Wash นิยมในดินอ่อน กทม. · Rotary ใช้เจาะดินแข็ง/ชั้นหิน</td>
            </tr>
            <tr>
              <td class="col-key">Field Vane Shear &amp; CPT</td>
              <td class="col-formula">s<span class="sub">u</span> (ใบพัดหมุน) / q<span class="sub">c</span>, f<span class="sub">s</span> (หัวกรวย)</td>
              <td>Vane Shear เหมาะกับดินเหนียวอ่อน กทม. · CPT ได้ชั้นดินต่อเนื่องแม่นยำ</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · จับคู่ตัวอย่างดินกับผลแล็บให้แม่น',
      html: 'ข้อสอบมักถามสลับชนิดตัวอย่าง: งานทดสอบ <strong>การอัดตัวคายน้ำ (Consolidation)</strong> และ <strong>กำลังรับแรงเฉือนดินเดิม (Triaxial / q<span class="sub">u</span>)</strong> ต้องใช้ <strong>Undisturbed Sample (Shelby Tube, A<span class="sub">r</span> &le; 10%)</strong> เท่านั้น ส่วนการหา <strong>LL/PL, Sieve Analysis, G<span class="sub">s</span> และ Compaction</strong> ใช้ Disturbed Sample ได้',
    },
  });
}

/* ============================================================================
   PAGE 100 — การประมาณราคาและจัดทำ BOQ ตามหลักวิชาการ
   ============================================================================ */
function renderPage100() {
  const svg = `
  <svg viewBox="0 0 600 218" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p100-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="210" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="300" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">โครงสร้างราคากลางงานก่อสร้าง (หลักเกณฑ์กรมบัญชีกลาง)</text>

    <!-- Left Block: Direct Cost -->
    <g transform="translate(18, 34)">
      <rect x="0" y="0" width="174" height="164" rx="9" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
      <rect x="0" y="0" width="174" height="26" rx="9" fill="#1d4ed8"/>
      <rect x="0" y="16" width="174" height="10" fill="#1d4ed8"/>
      <text x="87" y="17" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">1. ค่างานต้นทุน (Direct Cost)</text>

      <rect x="10" y="36" width="154" height="44" rx="6" fill="#ffffff" stroke="#93c5fd"/>
      <text x="87" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">ค่าวัสดุ (Material)</text>
      <text x="87" y="68" text-anchor="middle" font-size="8.2" fill="#475569">ราคาพาณิชย์จังหวัด + เผื่อสูญเสีย</text>

      <text x="87" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">+</text>

      <rect x="10" y="98" width="154" height="56" rx="6" fill="#ffffff" stroke="#93c5fd"/>
      <text x="87" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">ค่าแรงงาน (Labor)</text>
      <text x="87" y="130" text-anchor="middle" font-size="8.2" fill="#475569">ตามบัญชีค่าแรงกรมบัญชีกลาง</text>
      <text x="87" y="144" text-anchor="middle" font-size="8" fill="#64748b">(รวมเครื่องจักรหน้างาน)</text>
    </g>

    <!-- Multiply symbol -->
    <circle cx="212" cy="116" r="14" fill="#0e2240"/>
    <text x="212" y="121" text-anchor="middle" font-size="15" font-weight="700" fill="#facc15">×</text>

    <!-- Middle Block: Factor F -->
    <g transform="translate(232, 34)">
      <rect x="0" y="0" width="166" height="164" rx="9" fill="#fff7ed" stroke="#f97316" stroke-width="1.6"/>
      <rect x="0" y="0" width="166" height="26" rx="9" fill="#ea580c"/>
      <rect x="0" y="16" width="166" height="10" fill="#ea580c"/>
      <text x="83" y="17" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">2. ค่า Factor F</text>

      <rect x="10" y="34" width="146" height="24" rx="5" fill="#ffffff" stroke="#fed7aa"/>
      <text x="83" y="50" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9a3412">1) ค่าอำนวยการ (Overhead)</text>

      <rect x="10" y="63" width="146" height="24" rx="5" fill="#ffffff" stroke="#fed7aa"/>
      <text x="83" y="79" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9a3412">2) ค่าดอกเบี้ย (Interest)</text>

      <rect x="10" y="92" width="146" height="24" rx="5" fill="#ffffff" stroke="#fed7aa"/>
      <text x="83" y="108" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9a3412">3) กำไร (Profit)</text>

      <rect x="10" y="121" width="146" height="24" rx="5" fill="#ffffff" stroke="#fed7aa"/>
      <text x="83" y="137" text-anchor="middle" font-size="8.8" font-weight="700" fill="#9a3412">4) ภาษีมูลค่าเพิ่ม (VAT 7%)</text>

      <text x="83" y="158" text-anchor="middle" font-size="7.8" fill="#c2410c">*แยกตาราง: อาคาร / ทาง / ชลประทาน</text>
    </g>

    <!-- Equals symbol -->
    <circle cx="418" cy="116" r="14" fill="#0e2240"/>
    <text x="418" y="122" text-anchor="middle" font-size="16" font-weight="700" fill="#facc15">=</text>

    <!-- Right Block: Total Estimated Cost -->
    <g transform="translate(438, 34)">
      <rect x="0" y="0" width="146" height="164" rx="9" fill="#0e2240" stroke="#091830" stroke-width="1.6"/>
      <text x="73" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#facc15">ราคากลางโครงการ</text>
      <text x="73" y="50" text-anchor="middle" font-size="9" fill="#cbd5e1">(Total Cost)</text>

      <line x1="16" y1="62" x2="130" y2="62" stroke="#334155" stroke-width="1"/>
      <text x="73" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">Direct Cost × F</text>
      <text x="73" y="99" text-anchor="middle" font-size="8.4" fill="#93c5fd">+ ครุภัณฑ์ (ถ้ามี)</text>
      <text x="73" y="114" text-anchor="middle" font-size="8.4" fill="#93c5fd">+ ค่าใช้จ่ายพิเศษ</text>

      <rect x="12" y="126" width="122" height="28" rx="6" fill="#1e3a5f"/>
      <text x="73" y="144" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fde047">ใช้เปิดประมูล / คุมงบ</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_H,
    title: 'การประมาณราคาและจัดทำ BOQ ตามหลักวิชาการ',
    subtitle: 'องค์ประกอบของราคากลาง Factor F รูปแบบตาราง BOQ มาตรฐาน และอัตราเผื่อสูญเสียวัสดุ',
    pageNum: '100',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:31%;">รายการ (ตัวอย่างโครงสร้าง BOQ)</th>
              <th style="width:11%;">ปริมาณ</th>
              <th style="width:10%;">หน่วย</th>
              <th style="width:16%;">ค่าวัสดุ/หน่วย</th>
              <th style="width:15%;">ค่าแรง/หน่วย</th>
              <th style="width:17%;">รวม (บาท)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. คอนกรีตโครงสร้าง 240 ksc</td>
              <td class="col-center">105</td>
              <td class="col-center">ลบ.ม.</td>
              <td class="col-center">2,350</td>
              <td class="col-center">420</td>
              <td class="col-formula">290,850</td>
            </tr>
            <tr>
              <td class="col-key">2. เหล็กข้ออ้อย DB16 (SD40)</td>
              <td class="col-center">8,500</td>
              <td class="col-center">กก.</td>
              <td class="col-center">26.00</td>
              <td class="col-center">4.50</td>
              <td class="col-formula">259,250</td>
            </tr>
            <tr>
              <td class="col-key">3. งานปูกระเบื้องแกรนิตโต้</td>
              <td class="col-center">120</td>
              <td class="col-center">ตร.ม.</td>
              <td class="col-center">450</td>
              <td class="col-center">220</td>
              <td class="col-formula">80,400</td>
            </tr>
            <tr>
              <td class="col-key" colspan="5" style="text-align:right;">รวมค่างานต้นทุน (Direct Cost) &rarr; นำไปคูณ Factor F (เช่น 1.25–1.36)</td>
              <td class="col-formula">630,500</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="two-cards">
        <div class="info-card blue">
          <span class="info-card-title">อัตราเผื่อสูญเสียวัสดุมาตรฐาน (Waste)</span>
          <p><strong>คอนกรีต:</strong> 5% · <strong>เหล็กเสริม:</strong> 7–10% (ตามขนาด RB/DB) · <strong>กระเบื้อง/อิฐก่อ:</strong> 5–10% · <strong>ไม้แบบ:</strong> คิดสัดส่วนตามจำนวนรอบการใช้งาน</p>
        </div>
        <div class="info-card peach">
          <span class="info-card-title">หลักการเปิดตาราง Factor F</span>
          <p>ยิ่งค่างานต้นทุนสูง ค่า Factor F จะ<strong>ลดลง</strong> (เทียบแทรกเชิงเส้น) และต้องเลือกเงื่อนไขเงินล่วงหน้าจ่าย / เงินประกันผลงานให้ตรงกับสัญญา</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · อย่าคิดค่าใช้จ่ายซ้ำซ้อนใน BOQ และ Factor F',
      html: '<strong>BOQ (Direct Cost)</strong> ใส่เฉพาะค่าวัสดุ ค่าแรง และเครื่องจักรที่ใช้สร้างงานโดยตรง ส่วนเงินเดือนวิศวกรคุมงาน สำนักงานสนาม ค่าสาธารณูปโภคชั่วคราว ดอกเบี้ย กำไร และ VAT 7% ถูกรวมอยู่ใน <strong>Factor F</strong> แล้ว ห้ามนำไปบวกซ้ำในรายการ BOQ เด็ดขาด',
    },
  });
}

/* ============================================================================
   PAGE 101 — การบริหารทรัพยากรและปรับระดับกำลังคน (Resource Leveling)
   ============================================================================ */
function renderPage101() {
  const beforeBars = [4, 6, 12, 12, 10, 5, 3, 2, 2, 4]; // sum = 60 man-days
  const afterBars = [6, 6, 7, 7, 7, 6, 6, 5, 5, 5];     // sum = 60 man-days

  const renderChart = (x0, title, headerBg, titleColor, bars, limit) => {
    const barW = 19;
    const gap = 4.5;
    const baseY = 192;
    const scaleY = 10.5; // 12 workers = 126 px
    const limitY = baseY - limit * scaleY;

    const rects = bars.map((val, idx) => {
      const bx = x0 + 28 + idx * (barW + gap);
      const bh = val * scaleY;
      const by = baseY - bh;
      const isOver = val > limit;
      const fill = isOver ? '#ef4444' : (headerBg === '#fee2e2' ? '#60a5fa' : '#10b981');
      return `
        <rect x="${bx}" y="${by}" width="${barW}" height="${bh}" rx="2" fill="${fill}" opacity="0.88"/>
        <text x="${bx + barW / 2}" y="${by - 3}" text-anchor="middle" font-size="8.2" font-weight="700" fill="${isOver ? '#b91c1c' : '#334155'}">${val}</text>
        <text x="${bx + barW / 2}" y="${baseY + 12}" text-anchor="middle" font-size="8" fill="#475569">${idx + 1}</text>
      `;
    }).join('');

    return `
      <rect x="${x0}" y="6" width="268" height="222" rx="10" fill="#ffffff" stroke="${headerBg === '#fee2e2' ? '#fecaca' : '#a7f3d0'}" stroke-width="1.4"/>
      <rect x="${x0}" y="6" width="268" height="25" rx="10" fill="${headerBg}"/>
      <rect x="${x0}" y="21" width="268" height="10" fill="${headerBg}"/>
      <text x="${x0 + 134}" y="22" text-anchor="middle" font-size="10.2" font-weight="700" fill="${titleColor}">${title}</text>

      <!-- Axes -->
      <line x1="${x0 + 24}" y1="48" x2="${x0 + 24}" y2="${baseY}" stroke="#475569" stroke-width="1.3"/>
      <line x1="${x0 + 24}" y1="${baseY}" x2="${x0 + 260}" y2="${baseY}" stroke="#475569" stroke-width="1.3"/>
      <text x="${x0 + 12}" y="54" font-size="8" font-weight="700" fill="#475569">คน</text>
      <text x="${x0 + 142}" y="${baseY + 25}" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">วันที่ดำเนินการ (รวม = 60 คน-วัน)</text>

      <!-- Resource Limit line -->
      <line x1="${x0 + 24}" y1="${limitY}" x2="${x0 + 258}" y2="${limitY}" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 3"/>
      <text x="${x0 + 256}" y="${limitY - 4}" text-anchor="end" font-size="8" font-weight="700" fill="#dc2626">ขีดจำกัด ${limit} คน</text>

      ${rects}
    `;
  };

  const svg = `
  <svg viewBox="0 0 600 234" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p101-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    ${renderChart(6, 'ก่อนปรับระดับ (Early Start · แกว่งสูง)', '#fee2e2', '#991b1b', beforeBars, 8)}

    <!-- Center arrow -->
    <line x1="278" y1="118" x2="318" y2="118" stroke="#0e2240" stroke-width="2.6" marker-end="url(#p101-arr)"/>
    <text x="300" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0e2240">เลื่อนงาน</text>
    <text x="300" y="108" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">ในกรอบ</text>
    <text x="300" y="135" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">Total Float</text>

    ${renderChart(326, 'หลังปรับระดับ (Leveled · ราบเรียบ)', '#d1fae5', '#065f46', afterBars, 8)}
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_H,
    title: 'การบริหารทรัพยากรและปรับระดับกำลังคน',
    subtitle: 'แก้ปัญหาแรงงานล้น–ขาดในไซต์งานด้วย Resource Histogram โดยเทียบ Resource Leveling กับ Allocation',
    pageNum: '101',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อเปรียบเทียบ</th>
              <th style="width:38%;">Resource Leveling / Smoothing (เวลาคงที่)</th>
              <th style="width:38%;">Resource Allocation (ทรัพยากรจำกัด)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ข้อจำกัดหลัก</td>
              <td>ระยะเวลาจบโครงการ<strong>ห้ามเลื่อน</strong> (Time-Constrained)</td>
              <td>จำนวนคน/เครื่องจักร<strong>มีจำกัด</strong> (Resource-Constrained)</td>
            </tr>
            <tr>
              <td class="col-key">หลักการเลื่อนงาน</td>
              <td>เลื่อนเฉพาะงานไม่วิกฤตภายในกรอบ <strong>Total Float</strong></td>
              <td>จัดคิวงานตามลำดับความสำคัญ (เช่น TF น้อยสุดทำก่อน)</td>
            </tr>
            <tr>
              <td class="col-key">ผลต่อวันจบโครงการ</td>
              <td><strong>ไม่ยืดเวลาโครงการ</strong> (สายงานวิกฤตยังคงเดิม)</td>
              <td><strong>อาจต้องยืดเวลาโครงการ</strong> หากทรัพยากรไม่พอพร้อมกัน</td>
            </tr>
            <tr>
              <td class="col-key">เป้าหมายหลัก</td>
              <td>เกลี่ยยอดแหลม (Peak) และหุบเหว (Valley) ให้เรียบ</td>
              <td>ทำให้แผนทำงานได้จริงภายใต้โควตาช่างหรือเครนที่มี</td>
            </tr>
            <tr>
              <td class="col-key">ประโยชน์หน้างาน</td>
              <td>จ้างแรงงานสม่ำเสมอ ลดความแออัดและต้นทุนระดมคน</td>
              <td>ป้องกันงานสะดุดจากการแย่งใช้เครื่องจักรหรือช่างชุดเดียวกัน</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · หลักการปรับระดับกำลังคนที่ออกสอบบ่อย',
      html: 'การทำ Resource Smoothing ต้องเริ่มจากแผน <strong>Early Start</strong> เสมอ และเลือกเลื่อนกิจกรรมที่มี <strong>Total Float มากที่สุดก่อน</strong> เพื่อให้ไม่กระทบสายวิกฤต ข้อสำคัญคือ <strong>พื้นที่ใต้กราฟ (จำนวน คน-วัน รวม)</strong> ก่อนและหลังการปรับระดับจะต้องเท่าเดิมเสมอ (ดังภาพ = 60 คน-วัน)',
    },
  });
}

/* ============================================================================
   PAGE 102 — การเร่งรัดงานก่อสร้างด้วยวิธีเร่งรัดลดค่าใช้จ่าย (Time-Cost Crashing)
   ============================================================================ */
function renderPage102() {
  const svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p102-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#1e293b"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="218" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="300" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">กราฟความสัมพันธ์ระหว่างเวลาและค่าใช้จ่าย (Time–Cost Trade-off Curve)</text>

    <!-- Plot area x=70..520, y=38..188 -->
    <!-- Grid lines -->
    <line x1="70" y1="74" x2="515" y2="74" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="70" y1="112" x2="515" y2="112" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="70" y1="150" x2="515" y2="150" stroke="#e2e8f0" stroke-width="1"/>

    <!-- Axes -->
    <line x1="70" y1="188" x2="528" y2="188" stroke="#1e293b" stroke-width="1.8" marker-end="url(#p102-arr)"/>
    <line x1="70" y1="188" x2="70" y2="34" stroke="#1e293b" stroke-width="1.8" marker-end="url(#p102-arr)"/>
    <text x="58" y="46" text-anchor="end" font-size="9.5" font-weight="700" fill="#0e2240">ค่าใช้จ่าย</text>
    <text x="58" y="58" text-anchor="end" font-size="8.5" fill="#475569">(บาท)</text>
    <text x="534" y="192" font-size="9.5" font-weight="700" fill="#0e2240">เวลา (วัน)</text>

    <!-- Optimum vertical guide line -->
    <line x1="274" y1="76" x2="274" y2="188" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/>
    <!-- Crash & Normal guides -->
    <line x1="138" y1="54" x2="138" y2="188" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 3"/>
    <line x1="454" y1="62" x2="454" y2="188" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 3"/>

    <!-- Indirect Cost Line (linear upward with duration) -->
    <line x1="116" y1="172" x2="484" y2="96" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="6 3"/>
    <text x="488" y="100" font-size="9.2" font-weight="700" fill="#c2410c">ค่าใช้จ่ายทางอ้อม</text>
    <text x="488" y="112" font-size="8" fill="#ea580c">(Indirect Cost)</text>

    <!-- Direct Cost Curve (falls steeply when moving right from Crash to Normal) -->
    <path d="M138,94 C180,148 250,164 454,174" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <text x="462" y="176" font-size="9.2" font-weight="700" fill="#1d4ed8">ค่าใช้จ่ายทางตรง</text>
    <text x="462" y="187" font-size="8" fill="#2563eb">(Direct Cost)</text>

    <!-- Total Cost U-Curve (Direct + Indirect) -->
    <path d="M138,54 C188,88 232,102 274,102 C330,102 400,82 454,60" fill="none" stroke="#0e2240" stroke-width="3"/>
    <text x="460" y="57" font-size="9.8" font-weight="700" fill="#0e2240">ค่าใช้จ่ายรวม</text>
    <text x="460" y="69" font-size="8.2" fill="#475569">(Total Cost)</text>

    <!-- Optimum Point Highlight -->
    <circle cx="274" cy="102" r="5.5" fill="#10b981" stroke="#ffffff" stroke-width="2"/>
    <rect x="196" y="34" width="166" height="36" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.4"/>
    <text x="279" y="49" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">ระยะเวลาที่เหมาะสมที่สุด</text>
    <text x="279" y="63" text-anchor="middle" font-size="8.6" font-weight="600" fill="#047857">(Optimum Duration · ต้นทุนรวมต่ำสุด)</text>
    <line x1="274" y1="70" x2="274" y2="95" stroke="#059669" stroke-width="1.4"/>

    <!-- X-axis labels -->
    <text x="138" y="203" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">T_crash</text>
    <text x="138" y="214" text-anchor="middle" font-size="7.8" fill="#64748b">(เร่งสุด)</text>

    <text x="274" y="203" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">T_opt</text>
    <text x="274" y="214" text-anchor="middle" font-size="7.8" fill="#059669">(คุ้มค่าสุด)</text>

    <text x="454" y="203" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">T_normal</text>
    <text x="454" y="214" text-anchor="middle" font-size="7.8" fill="#64748b">(แผนปกติ)</text>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_H,
    title: 'การเร่งรัดงานก่อสร้างด้วยวิธีเร่งรัดลดค่าใช้จ่าย',
    subtitle: 'หลักการ Time–Cost Trade-off สูตร Cost Slope และขั้นตอนการเร่งงาน (Crashing) ให้ประหยัดที่สุด',
    pageNum: '102',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">องค์ประกอบ / ขั้นตอน</th>
              <th style="width:37%;">สูตร / หลักเกณฑ์</th>
              <th style="width:36%;">คำอธิบายการนำไปใช้จริง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ความชันต้นทุน (Cost Slope)</td>
              <td class="col-formula">Cost Slope = (C<span class="sub">c</span> &minus; C<span class="sub">n</span>) &divide; (T<span class="sub">n</span> &minus; T<span class="sub">c</span>)</td>
              <td>ต้นทุนทางตรงที่เพิ่มขึ้นต่อการเร่งงาน 1 วัน (บาท/วัน)</td>
            </tr>
            <tr>
              <td class="col-key">ค่าใช้จ่ายทางตรง (Direct)</td>
              <td class="col-formula">เร่งเวลา &rarr; Direct Cost เพิ่ม</td>
              <td>ค่าล่วงเวลา OT เพิ่มทีมช่าง เปลี่ยนวัสดุเร่งแข็งตัว/เพิ่มเครื่องจักร</td>
            </tr>
            <tr>
              <td class="col-key">ค่าใช้จ่ายทางอ้อม (Indirect)</td>
              <td class="col-formula">เร่งเวลา &rarr; Indirect Cost ลด</td>
              <td>ค่าอำนวยการสนาม เงินเดือนวิศวกร ดอกเบี้ย และค่าปรับล่าช้า</td>
            </tr>
            <tr>
              <td class="col-key">กฎการเร่งงาน 3 ขั้นตอน</td>
              <td class="col-formula">CP เท่านั้น &rarr; Slope ต่ำสุด &rarr; เช็ก CP ใหม่</td>
              <td>หากเกิดสายวิกฤตคู่ขนาน (Parallel CP) ต้องเร่งพร้อมกันทั้งสองสาย</td>
            </tr>
            <tr>
              <td class="col-key">จุดหยุดเร่งงาน (Optimum)</td>
              <td class="col-formula">หยุดเมื่อ Cost Slope &gt; Indirect/วัน</td>
              <td>หากฝืนเร่งต่อ ค่าใช้จ่ายที่จ่ายเพิ่มจะแพงกว่าค่าโสหุ้ยที่ประหยัดได้</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณ Cost Slope เพื่อตัดสินใจเร่งงาน',
      html: 'โครงการมีค่าใช้จ่ายทางอ้อม <strong>12,000 บาท/วัน</strong> งานบนสายวิกฤต 2 งาน: <strong>งาน A</strong> ปกติ 10 วัน (100,000 บ.) เร่งได้ 7 วัน (124,000 บ.) &rarr; <strong>Slope<span class="sub">A</span> = 24,000/3 = 8,000 บ./วัน</strong> | <strong>งาน B</strong> ปกติ 8 วัน (90,000 บ.) เร่งได้ 6 วัน (120,000 บ.) &rarr; <strong>Slope<span class="sub">B</span> = 15,000 บ./วัน</strong> &rarr; <strong>เลือกเร่งงาน A</strong> (ประหยัดสุทธิ 4,000 บ./วัน) และ <strong>ไม่เร่งงาน B</strong>!',
    },
  });
}

/* ============================================================================
   PAGE 103 — การบริหารความเสี่ยงในโครงการก่อสร้าง (Construction Risk Management)
   ============================================================================ */
function renderPage103() {
  // 4x4 Risk Matrix colors: row 0 = Prob 4 (top) down to row 3 = Prob 1 (bottom)
  const cellColors = [
    ['#fef08a', '#fdba74', '#f87171', '#ef4444'], // P=4: scores 4, 8, 12, 16
    ['#bbf7d0', '#fef08a', '#fdba74', '#f87171'], // P=3: scores 3, 6, 9, 12
    ['#86efac', '#fef08a', '#fef08a', '#fdba74'], // P=2: scores 2, 4, 6, 8
    ['#86efac', '#bbf7d0', '#bbf7d0', '#fef08a'], // P=1: scores 1, 2, 3, 4
  ];
  const scores = [
    [4, 8, 12, 16],
    [3, 6, 9, 12],
    [2, 4, 6, 8],
    [1, 2, 3, 4],
  ];
  const probLabels = ['4 สูงมาก', '3 สูง', '2 กลาง', '1 ต่ำ'];
  const impLabels = ['1 น้อย', '2 กลาง', '3 สูง', '4 วิกฤต'];

  let matrixCells = '';
  for (let r = 0; r < 4; r++) {
    const cy = 34 + r * 40;
    matrixCells += `<text x="72" y="${cy + 24}" text-anchor="end" font-size="8.8" font-weight="700" fill="#334155">${probLabels[r]}</text>`;
    for (let c = 0; c < 4; c++) {
      const cx = 80 + c * 68;
      const sc = scores[r][c];
      const textColor = sc >= 12 ? '#ffffff' : '#1e293b';
      matrixCells += `
        <rect x="${cx}" y="${cy}" width="64" height="36" rx="5" fill="${cellColors[r][c]}" stroke="#ffffff" stroke-width="1.5"/>
        <text x="${cx + 12}" y="${cy + 14}" font-size="8" font-weight="700" fill="${textColor}" opacity="0.8">${sc}</text>
      `;
    }
  }
  const impRow = impLabels.map((lbl, c) =>
    `<text x="${112 + c * 68}" y="208" text-anchor="middle" font-size="8.8" font-weight="700" fill="#334155">${lbl}</text>`
  ).join('');

  const svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <!-- Left panel: 4x4 Risk Matrix -->
    <rect x="6" y="4" width="356" height="224" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="196" y="23" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">ตารางประเมินความเสี่ยง 4×4 (Risk Score = โอกาส × ผลกระทบ)</text>

    <!-- Y-axis title -->
    <text x="18" y="114" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240" transform="rotate(-90 18 114)">โอกาสเกิด (Probability)</text>
    <!-- X-axis title -->
    <text x="214" y="222" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">ระดับผลกระทบต่อเวลา/งบ/คุณภาพ (Impact)</text>

    ${matrixCells}
    ${impRow}

    <!-- Risk Markers plotted inside cells -->
    <!-- R1: ผู้รับเหมาทิ้งงาน (P=4, I=4 => r=0,c=3) -->
    <rect x="292" y="44" width="54" height="20" rx="10" fill="#0e2240"/>
    <text x="319" y="57" text-anchor="middle" font-size="8.4" font-weight="700" fill="#facc15">R1 ทิ้งงาน</text>

    <!-- R2: วัสดุก่อสร้างขึ้นราคา (P=3, I=4 => r=1,c=3) -->
    <rect x="292" y="84" width="54" height="20" rx="10" fill="#0e2240"/>
    <text x="319" y="97" text-anchor="middle" font-size="8.4" font-weight="700" fill="#fde047">R2 ของแพง</text>

    <!-- R3: ฝนตกหนัก/น้ำท่วม (P=3, I=3 => r=1,c=2) -->
    <rect x="224" y="84" width="54" height="20" rx="10" fill="#1e3a5f"/>
    <text x="251" y="97" text-anchor="middle" font-size="8.4" font-weight="700" fill="#ffffff">R3 ฝนตก</text>

    <!-- R4: ดินทรุดรอบบ่อขุด (P=2, I=3 => r=2,c=2) -->
    <rect x="224" y="124" width="54" height="20" rx="10" fill="#1e3a5f"/>
    <text x="251" y="137" text-anchor="middle" font-size="8.4" font-weight="700" fill="#ffffff">R4 ดินทรุด</text>

    <!-- Right panel: Legend & 4-Step Risk Process -->
    <rect x="372" y="4" width="222" height="224" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.3"/>
    <text x="483" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">ระดับความรุนแรง &amp; ขั้นตอนจัดการ</text>

    <!-- 4 color legends -->
    <rect x="386" y="34" width="16" height="14" rx="3" fill="#ef4444"/>
    <text x="408" y="45" font-size="8.8" font-weight="700" fill="#991b1b">12–16 วิกฤต: หยุด/แก้ไขเร่งด่วน</text>

    <rect x="386" y="54" width="16" height="14" rx="3" fill="#fdba74"/>
    <text x="408" y="65" font-size="8.8" font-weight="700" fill="#9a3412">8–9 สูง: ต้องมีแผนลด/โอนความเสี่ยง</text>

    <rect x="386" y="74" width="16" height="14" rx="3" fill="#fef08a"/>
    <text x="408" y="85" font-size="8.8" font-weight="700" fill="#854d0e">4–6 ปานกลาง: เฝ้าระวังและควบคุม</text>

    <rect x="386" y="94" width="16" height="14" rx="3" fill="#86efac"/>
    <text x="408" y="105" font-size="8.8" font-weight="700" fill="#065f46">1–3 ต่ำ: ยอมรับได้ตามขั้นตอนปกติ</text>

    <line x1="384" y1="118" x2="582" y2="118" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="483" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">วงจรบริหารความเสี่ยง (ISO 31000)</text>

    <rect x="386" y="143" width="90" height="32" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="431" y="157" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">1. ระบุความเสี่ยง</text>
    <text x="431" y="169" text-anchor="middle" font-size="7.6" fill="#475569">Identify</text>

    <rect x="490" y="143" width="90" height="32" rx="6" fill="#fff7ed" stroke="#fed7aa"/>
    <text x="535" y="157" text-anchor="middle" font-size="8.5" font-weight="700" fill="#c2410c">2. ประเมิน P×I</text>
    <text x="535" y="169" text-anchor="middle" font-size="7.6" fill="#475569">Assess</text>

    <rect x="490" y="185" width="90" height="32" rx="6" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="535" y="199" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">3. ตอบสนอง 4 แบบ</text>
    <text x="535" y="211" text-anchor="middle" font-size="7.6" fill="#475569">Response</text>

    <rect x="386" y="185" width="90" height="32" rx="6" fill="#f3e8ff" stroke="#d8b4fe"/>
    <text x="431" y="199" text-anchor="middle" font-size="8.5" font-weight="700" fill="#6b21a8">4. ติดตามทบทวน</text>
    <text x="431" y="211" text-anchor="middle" font-size="7.6" fill="#475569">Monitor</text>

    <!-- small arrows connecting cycle -->
    <text x="483" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">→</text>
    <text x="535" y="183" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">↓</text>
    <text x="483" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">←</text>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_H,
    title: 'การบริหารความเสี่ยงในโครงการก่อสร้าง',
    subtitle: 'การประเมินระดับความเสี่ยงด้วย Risk Matrix 4×4 และกลยุทธ์การตอบสนองความเสี่ยง 4 แนวทางหลัก',
    pageNum: '103',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:22%;">กลยุทธ์ตอบสนอง</th>
              <th style="width:32%;">หลักการจัดการ</th>
              <th style="width:46%;">ตัวอย่างงานก่อสร้างจริงในประเทศไทย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">Avoid<br/><span style="font-weight:400;font-size:8.2pt;">(หลีกเลี่ยง)</span></td>
              <td>เปลี่ยนแผนหรือวิธีทำงานเพื่อขจัดต้นตอความเสี่ยงให้เป็นศูนย์</td>
              <td>เลี่ยงงานขุดดินลึกช่วงหน้าฝน · เปลี่ยนจากเข็มตอกเป็นเข็มเจาะเมื่อติดชุมชน</td>
            </tr>
            <tr>
              <td class="col-key">Mitigate<br/><span style="font-weight:400;font-size:8.2pt;">(ลดผลกระทบ)</span></td>
              <td>ลดโอกาสเกิดหรือความรุนแรงให้อยู่ในระดับที่ควบคุมได้</td>
              <td>ทำระบบ Sheet Pile + ติดตั้งเครื่องวัดดินเคลื่อน · ล็อกราคาเหล็ก/ปูนล่วงหน้า</td>
            </tr>
            <tr>
              <td class="col-key">Transfer<br/><span style="font-weight:400;font-size:8.2pt;">(โอนย้าย)</span></td>
              <td>ถ่ายโอนภาระความเสียหายทางการเงินให้บุคคลที่สามรับแทน</td>
              <td>ทำประกันภัยก่อสร้าง (CAR) · เรียก Bank Guarantee กันผู้รับเหมาทิ้งงาน · สัญญา Lump Sum</td>
            </tr>
            <tr>
              <td class="col-key">Accept<br/><span style="font-weight:400;font-size:8.2pt;">(ยอมรับ)</span></td>
              <td>ยอมรับความเสี่ยงที่เหลืออยู่พร้อมเตรียมงบและเวลาสำรองไว้</td>
              <td>ตั้ง <strong>Contingency Reserve 5–10%</strong> และเผื่อวันฝนตกในแผนก่อสร้าง</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · Contingency Reserve vs Management Reserve',
      html: '<strong>Contingency Reserve (5–10% ของงบโครงการ)</strong> ใช้รองรับความเสี่ยงที่คาดการณ์ได้ (<em>Known-Unknowns</em> เช่น ฝนตก ดินอ่อนกว่าที่คาด) อยู่ในอำนาจผู้จัดการโครงการ ส่วน <strong>Management Reserve</strong> ใช้รับมือเหตุสุดวิสัยที่คาดไม่ถึง (<em>Unknown-Unknowns</em> เช่น ภัยพิบัติรุนแรง) ต้องขออนุมัติผู้บริหารระดับสูง',
    },
  });
}

/* ============================================================================
   PAGE 104 — การตรวจรับงานและการจัดทำงวดงานก่อสร้าง
   ============================================================================ */
function renderPage104() {
  const stepBox = (x, y, num, title, sub1, sub2, fill, border, badgeBg) => `
    <g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="174" height="82" rx="9" fill="${fill}" stroke="${border}" stroke-width="1.5"/>
      <circle cx="20" cy="20" r="12" fill="${badgeBg}"/>
      <text x="20" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${num}</text>
      <text x="38" y="24" font-size="9.8" font-weight="700" fill="#0e2240">${title}</text>
      <text x="12" y="47" font-size="8.5" fill="#334155">${sub1}</text>
      <text x="12" y="62" font-size="8.5" fill="#475569">${sub2}</text>
    </g>
  `;

  const svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p104-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="218" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="300" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">ขั้นตอนการตรวจรับงานและเบิกจ่ายงวดงานก่อสร้างในประเทศไทย</text>

    <!-- Row 1: Steps 1 -> 2 -> 3 -->
    ${stepBox(16, 32, '1', 'ผู้รับเหมาส่งมอบงวดงาน', 'ยื่นหนังสือส่งงานตามงวดสัญญา', '+ แนบเอกสารผลทดสอบวัสดุ', '#eff6ff', '#93c5fd', '#2563eb')}
    <line x1="192" y1="73" x2="210" y2="73" stroke="#0e2240" stroke-width="2" marker-end="url(#p104-arr)"/>

    ${stepBox(213, 32, '2', 'วิศวกรผู้ควบคุมงานตรวจ', 'ตรวจคุณภาพตรงตามแบบ/Spec', '+ วัดปริมาณงานจริงที่ทำสำเร็จ', '#eff6ff', '#93c5fd', '#1d4ed8')}
    <line x1="389" y1="73" x2="407" y2="73" stroke="#0e2240" stroke-width="2" marker-end="url(#p104-arr)"/>

    ${stepBox(410, 32, '3', 'คณะกรรมการตรวจรับงาน', 'ตรวจรับพัสดุ/งานจ้างตามระเบียบ', 'ลงนามรับรองหากครบถ้วนถูกต้อง', '#fff7ed', '#fdba74', '#ea580c')}

    <!-- Connector Step 3 -> Step 4 (right vertical turn) -->
    <path d="M497,114 L497,128" fill="none" stroke="#0e2240" stroke-width="2" marker-end="url(#p104-arr)"/>

    <!-- Row 2: Steps 6 <- 5 <- 4 (serpentine flow) -->
    ${stepBox(410, 132, '4', 'หักเงินประกันผลงาน', 'หัก Retention 5–10% ทุกงวด', '(+ หักคืนล่วงหน้า / ค่าปรับถ้ามี)', '#fff7ed', '#fdba74', '#d97706')}
    <line x1="408" y1="173" x2="390" y2="173" stroke="#0e2240" stroke-width="2" marker-end="url(#p104-arr)"/>

    ${stepBox(213, 132, '5', 'อนุมัติเบิกจ่ายเงินงวด', 'ผู้ว่าจ้างโอนจ่ายค่างวดสุทธิ', 'บันทึกยอดสะสมตาม S-Curve', '#ecfdf5', '#6ee7b7', '#059669')}
    <line x1="211" y1="173" x2="193" y2="173" stroke="#0e2240" stroke-width="2" marker-end="url(#p104-arr)"/>

    ${stepBox(16, 132, '6', 'งวดสุดท้าย & ระยะ DLP', 'ตรวจรับมอบอาคาร + Punch List', 'ประกันชำรุด 1–2 ปี → คืนเงินประกัน', '#f3e8ff', '#c084fc', '#7c3aed')}
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_H,
    title: 'การตรวจรับงานและการจัดทำงวดงานก่อสร้าง',
    subtitle: 'วงจรตรวจรับและเบิกจ่ายงวดงาน เงินประกันผลงาน (Retention) และเอกสารตรวจสอบก่อนส่งมอบ',
    pageNum: '104',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">รายการตรวจสอบ (Checklist)</th>
              <th style="width:36%;">รายละเอียดหลักฐานที่ต้องตรวจ</th>
              <th style="width:37%;">ความสำคัญทางเทคนิคและสัญญา</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ผลทดสอบวัสดุโครงสร้าง</td>
              <td>ผลกดลูกปูน <strong>7 และ 28 วัน</strong> · ใบรับรองเหล็ก <strong>มอก.</strong></td>
              <td>ยืนยันกำลังอัด f'<span class="sub">c</span> และกำลังดึง f<span class="sub">y</span> ก่อนเบิกจ่ายงวดโครงสร้าง</td>
            </tr>
            <tr>
              <td class="col-key">แบบก่อสร้างจริง (As-Built)</td>
              <td>แบบแก้ไขตรงตามติดตั้งจริง (โครงสร้าง/สถาปัตย์/MEP)</td>
              <td>จำเป็นสำหรับการบำรุงรักษาและต่อเติมอาคารในอนาคต</td>
            </tr>
            <tr>
              <td class="col-key">รายการเก็บงาน (Punch List)</td>
              <td>รายการจุดบกพร่อง (Defect List) พร้อมกำหนดวันแก้</td>
              <td>ต้องแก้ไขให้แล้วเสร็จก่อนลงนามตรวจรับงวดสุดท้าย</td>
            </tr>
            <tr>
              <td class="col-key">ทดสอบระบบ &amp; คู่มือ O&amp;M</td>
              <td>ผลเทสต์ท่อประปา ไฟฟ้า ลิฟต์ ปั๊มดับเพลิง + คู่มือ</td>
              <td>ยืนยันความปลอดภัยของระบบประกอบอาคารก่อนเปิดใช้งาน</td>
            </tr>
            <tr>
              <td class="col-key">เงินประกัน &amp; ค่าปรับล่าช้า</td>
              <td>Retention 5–10% · ค่าปรับงานรัฐ <strong>0.01%–0.10%/วัน</strong></td>
              <td>คืนเงินประกันหลังครบระยะรับประกันชำรุดบกพร่อง (DLP 1–2 ปี)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ · หน้าที่และจรรยาบรรณวิศวกรผู้ควบคุมงาน',
      html: 'วิศวกรควบคุมงาน<strong>ห้ามลงนามรับรองงวดงานที่ไม่เป็นไปตามแบบและรายการประกอบแบบ</strong> หากพบวัสดุตกเกณฑ์หรือทำผิดแบบต้องสั่งหยุดและให้แก้ไขทันที พร้อมจัดทำ <strong>รายงานควบคุมงานประจำวัน (Daily Report)</strong> ครบถ้วนเพื่อใช้เป็นหลักฐานทางกฎหมายกรณีเกิดข้อพิพาทหรือขอขยายอายุสัญญา',
    },
  });
}

/* ============================================================================
   PAGE 105 — กฎหมายจ้างแรงงานและมาตรการความปลอดภัย
   ============================================================================ */
function renderPage105() {
  const svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <!-- Left Card: Labor Protection Act (OT & Working Hours) -->
    <g transform="translate(6, 6)">
      <rect x="0" y="0" width="288" height="214" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
      <rect x="0" y="0" width="288" height="26" rx="10" fill="#1e40af"/>
      <rect x="0" y="16" width="288" height="10" fill="#1e40af"/>
      <text x="144" y="17" text-anchor="middle" font-size="10.4" font-weight="700" fill="#ffffff">พ.ร.บ. คุ้มครองแรงงาน · เวลาทำงาน &amp; อัตราค่าจ้าง</text>

      <!-- Normal hours badge -->
      <rect x="12" y="34" width="264" height="32" rx="6" fill="#ffffff" stroke="#bfdbfe"/>
      <text x="144" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">เวลาทำงานปกติ ≤ 8 ชม./วัน (≤ 48 ชม./สัปดาห์)</text>
      <text x="144" y="61" text-anchor="middle" font-size="8.2" fill="#475569">งานอันตรายต่อสุขภาพ ≤ 7 ชม./วัน · พัก ≥ 1 ชม. หลังทำครบ 5 ชม.</text>

      <!-- Bar chart for 1x, 1.5x, 2x, 3x -->
      <text x="16" y="88" font-size="8.8" font-weight="700" fill="#334155">ค่าจ้างปกติ</text>
      <rect x="116" y="76" width="52" height="16" rx="4" fill="#64748b"/>
      <text x="174" y="88" font-size="9.2" font-weight="700" fill="#334155">1.0×</text>

      <text x="16" y="116" font-size="8.8" font-weight="700" fill="#1d4ed8">OT วันทำงานปกติ</text>
      <rect x="116" y="104" width="78" height="16" rx="4" fill="#2563eb"/>
      <text x="200" y="116" font-size="9.5" font-weight="700" fill="#1d4ed8">1.5×</text>

      <text x="16" y="144" font-size="8.8" font-weight="700" fill="#d97706">ทำงานในวันหยุด*</text>
      <rect x="116" y="132" width="104" height="16" rx="4" fill="#f59e0b"/>
      <text x="226" y="144" font-size="9.5" font-weight="700" fill="#b45309">2.0×</text>

      <text x="16" y="172" font-size="8.8" font-weight="700" fill="#dc2626">OT ในวันหยุด</text>
      <rect x="116" y="160" width="134" height="16" rx="4" fill="#dc2626"/>
      <text x="256" y="172" font-size="9.5" font-weight="700" fill="#dc2626">3.0×</text>

      <text x="144" y="198" text-anchor="middle" font-size="7.9" fill="#475569">*รายวันได้ 2.0× (รายเดือนได้เพิ่มอีก 1.0× รวมเป็น 2.0×)</text>
    </g>

    <!-- Right Card: Safety Officer Structure (จป.) -->
    <g transform="translate(306, 6)">
      <rect x="0" y="0" width="288" height="214" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.4"/>
      <rect x="0" y="0" width="288" height="26" rx="10" fill="#c2410c"/>
      <rect x="0" y="16" width="288" height="10" fill="#c2410c"/>
      <text x="144" y="17" text-anchor="middle" font-size="10.4" font-weight="700" fill="#ffffff">โครงสร้าง จป. (พ.ร.บ. ความปลอดภัยฯ)</text>

      <!-- 4 Tiers of Safety Officers -->
      <rect x="14" y="36" width="260" height="34" rx="6" fill="#ffffff" stroke="#fed7aa"/>
      <rect x="20" y="42" width="76" height="22" rx="4" fill="#ea580c"/>
      <text x="58" y="57" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">จป. บริหาร</text>
      <text x="104" y="51" font-size="8.6" font-weight="700" fill="#0e2240">ผู้บริหารระดับผู้จัดการขึ้นไป</text>
      <text x="104" y="63" font-size="7.8" fill="#475569">กำหนดนโยบายและงบความปลอดภัย</text>

      <rect x="14" y="76" width="260" height="34" rx="6" fill="#ffffff" stroke="#fed7aa"/>
      <rect x="20" y="82" width="76" height="22" rx="4" fill="#f97316"/>
      <text x="58" y="97" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">จป. หัวหน้างาน</text>
      <text x="104" y="91" font-size="8.6" font-weight="700" fill="#0e2240">โฟร์แมน / วิศวกรคุมงานทุกคน</text>
      <text x="104" y="103" font-size="7.8" fill="#475569">กำกับดูแลความปลอดภัยหน้างานทุกวัน</text>

      <rect x="14" y="116" width="260" height="34" rx="6" fill="#ffffff" stroke="#fed7aa"/>
      <rect x="20" y="122" width="76" height="22" rx="4" fill="#2563eb"/>
      <text x="58" y="137" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">จป. เทคนิค/ขั้นสูง</text>
      <text x="104" y="131" font-size="8.6" font-weight="700" fill="#0e2240">ลูกจ้าง 20–99 คน (กิจการก่อสร้าง)</text>
      <text x="104" y="143" font-size="7.8" fill="#475569">ตรวจประเมินความเสี่ยงตามกฎหมาย</text>

      <rect x="14" y="156" width="260" height="46" rx="6" fill="#fef2f2" stroke="#f87171" stroke-width="1.3"/>
      <rect x="20" y="167" width="76" height="24" rx="4" fill="#dc2626"/>
      <text x="58" y="183" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">จป. วิชาชีพ</text>
      <text x="104" y="172" font-size="8.8" font-weight="700" fill="#991b1b">ลูกจ้าง ≥ 100 คน (หรือก่อสร้างตามเกณฑ์)</text>
      <text x="104" y="185" font-size="8" fill="#7f1d1d">จบ ป.ตรี อาชีวอนามัยฯ ดูแลประจำไซต์</text>
      <text x="104" y="197" font-size="7.8" font-weight="700" fill="#b91c1c">+ ตั้งคณะกรรมการ คปอ. เมื่อ ≥ 50 คน</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_H,
    title: 'กฎหมายจ้างแรงงานและมาตรการความปลอดภัย',
    subtitle: 'สิทธิแรงงาน โครงสร้าง จป. ดัชนีวัดสถิติอุบัติเหตุ (IFR/ISR) และระบบขออนุญาตทำงานเสี่ยงอันตราย',
    pageNum: '105',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ดัชนี / มาตรการความปลอดภัย</th>
              <th style="width:40%;">สูตรคำนวณ / เกณฑ์กฎหมาย</th>
              <th style="width:33%;">ข้อปฏิบัติในไซต์ก่อสร้าง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">อัตราความถี่บาดเจ็บ (IFR)</td>
              <td class="col-formula">(จำนวนครั้งบาดเจ็บหยุดงาน &times; 10<span class="sup">6</span>) &divide; ชม.ทำงานรวม</td>
              <td>วัดความถี่ของอุบัติเหตุต่อ 1 ล้านชั่วโมงทำงาน</td>
            </tr>
            <tr>
              <td class="col-key">อัตราความรุนแรง (ISR)</td>
              <td class="col-formula">(จำนวนวันหยุดงานทั้งหมด &times; 10<span class="sup">6</span>) &divide; ชม.ทำงานรวม</td>
              <td>วัดความสูญเสียวันทำงาน (เสียชีวิต = 6,000 วัน)</td>
            </tr>
            <tr>
              <td class="col-key">งานบนที่สูง (Height)</td>
              <td class="col-formula">สูงตั้งแต่ 2 เมตรขึ้นไป</td>
              <td>ติดตั้งนั่งร้าน+ราวกันตก · สวม Full Body Harness</td>
            </tr>
            <tr>
              <td class="col-key">งานในที่อับอากาศ</td>
              <td class="col-formula">O<span class="sub">2</span> = 19.5%–23.5% · ก๊าซไวไฟ &lt; 10% LEL</td>
              <td>ต้องมี Permit-to-Work ตรวจอากาศ และมีผู้เฝ้าปากทาง</td>
            </tr>
            <tr>
              <td class="col-key">งานเชื่อม/ประกายไฟ</td>
              <td class="col-formula">Hot Work Permit · เคลียร์ไวไฟรัศมี 10 ม.</td>
              <td>เตรียมถังดับเพลิง ผ้ากันสะเก็ดไฟ และเฝ้าระวังหลังเชื่อม</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ · ลำดับขั้นการควบคุมอันตรายและระบบ Permit-to-Work',
      html: 'ตาม <strong>พ.ร.บ. ความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงาน พ.ศ. 2554</strong> ห้ามเริ่มงานเสี่ยงสูง (ที่สูง/ที่อับอากาศ/งานเชื่อม/ยกของหนัก) โดยไม่มีใบอนุญาต <strong>Permit-to-Work</strong> และต้องควบคุมอันตรายตามลำดับ: <strong>กำจัดต้นเหตุ &rarr; ป้องกันทางวิศวกรรม &rarr; บริหารจัดการ &rarr; สวมใส่ PPE</strong> (PPE คือด่านสุดท้ายไม่ใช่ด่านแรก!)',
    },
  });
}

/* ============================================================================
   PAGE 106 — การใช้ระบบ BIM และเทคโนโลยีในการบริหารงานก่อสร้าง (Final Page!)
   ============================================================================ */
function renderPage106() {
  const dims = [
    { d: '7D', title: 'บริหารและบำรุงรักษาอาคาร (FM)', desc: 'ข้อมูล As-Built, รอบซ่อมบำรุง, อายุอุปกรณ์', y: 30, fill: '#f3e8ff', stroke: '#a855f7', badge: '#7e22ce', text: '#581c87' },
    { d: '6D', title: 'พลังงานและความยั่งยืน (Sustainability)', desc: 'วิเคราะห์การใช้พลังงาน คาร์บอน และอาคารเขียว', y: 66, fill: '#ecfdf5', stroke: '#10b981', badge: '#047857', text: '#065f46' },
    { d: '5D', title: 'ถอดปริมาณ BOQ และต้นทุน (Cost)', desc: 'QTO อัตโนมัติ อัปเดตงบประมาณทันเวลาเมื่อแก้แบบ', y: 102, fill: '#fff7ed', stroke: '#f97316', badge: '#c2410c', text: '#9a3412' },
    { d: '4D', title: 'เวลาและแผนก่อสร้าง (Schedule)', desc: 'เชื่อมโมเดลกับ CPM/Gantt จำลองลำดับงานก่อนสร้างจริง', y: 138, fill: '#eff6ff', stroke: '#3b82f6', badge: '#1d4ed8', text: '#1e3a8a' },
    { d: '3D', title: 'โมเดลเรขาคณิต & ตรวจชน (Clash Detection)', desc: 'รวมแบบโครงสร้าง–สถาปัตย์–MEP ลดงานทุบแก้หน้างาน', y: 174, fill: '#e2e8f0', stroke: '#0e2240', badge: '#0e2240', text: '#0e2240' },
  ];

  const stackSvg = dims.map((item) => `
    <g transform="translate(14, ${item.y})">
      <rect x="0" y="0" width="388" height="31" rx="7" fill="${item.fill}" stroke="${item.stroke}" stroke-width="1.4"/>
      <rect x="5" y="4" width="38" height="23" rx="5" fill="${item.badge}"/>
      <text x="24" y="19" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">${item.d}</text>
      <text x="52" y="14" font-size="9.5" font-weight="700" fill="${item.text}">${item.title}</text>
      <text x="52" y="26" font-size="8" fill="#475569">${item.desc}</text>
    </g>
  `).join('');

  const svg = `
  <svg viewBox="0 0 600 218" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p106-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M0 1 L10 5 L0 9 z" fill="#1d4ed8"/>
      </marker>
    </defs>

    <!-- Left container: BIM Dimension Stack 3D -> 7D -->
    <rect x="4" y="4" width="408" height="210" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
    <text x="208" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">ลำดับมิติของระบบ BIM (3D → 7D Dimension Stack)</text>
    ${stackSvg}

    <!-- Right container: CDE Cloud Hub -->
    <rect x="422" y="4" width="174" height="210" rx="10" fill="#0e2240" stroke="#091830" stroke-width="1.4"/>
    <text x="509" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#facc15">ศูนย์กลางข้อมูล CDE</text>
    <text x="509" y="37" text-anchor="middle" font-size="8.2" fill="#cbd5e1">(Common Data Environment)</text>

    <!-- Central CDE Circle -->
    <circle cx="509" cy="108" r="32" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/>
    <text x="509" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">CDE</text>
    <text x="509" y="118" text-anchor="middle" font-size="7.8" fill="#dbeafe">ISO 19650</text>

    <!-- 4 Stakeholder Nodes around CDE -->
    <rect x="430" y="48" width="68" height="22" rx="5" fill="#1e3a5f" stroke="#60a5fa"/>
    <text x="464" y="62" text-anchor="middle" font-size="8.2" font-weight="700" fill="#ffffff">สถาปนิก</text>
    <line x1="478" y1="70" x2="490" y2="83" stroke="#93c5fd" stroke-width="1.3"/>

    <rect x="520" y="48" width="68" height="22" rx="5" fill="#1e3a5f" stroke="#60a5fa"/>
    <text x="554" y="62" text-anchor="middle" font-size="8.2" font-weight="700" fill="#ffffff">โครงสร้าง</text>
    <line x1="540" y1="70" x2="528" y2="83" stroke="#93c5fd" stroke-width="1.3"/>

    <rect x="430" y="146" width="68" height="22" rx="5" fill="#1e3a5f" stroke="#60a5fa"/>
    <text x="464" y="160" text-anchor="middle" font-size="8.2" font-weight="700" fill="#ffffff">ระบบ MEP</text>
    <line x1="478" y1="146" x2="490" y2="133" stroke="#93c5fd" stroke-width="1.3"/>

    <rect x="520" y="146" width="68" height="22" rx="5" fill="#1e3a5f" stroke="#60a5fa"/>
    <text x="554" y="160" text-anchor="middle" font-size="8.2" font-weight="700" fill="#ffffff">ผู้รับเหมา</text>
    <line x1="540" y1="146" x2="528" y2="133" stroke="#93c5fd" stroke-width="1.3"/>

    <rect x="434" y="178" width="150" height="26" rx="6" fill="#1e293b" stroke="#facc15" stroke-width="1"/>
    <text x="509" y="190" text-anchor="middle" font-size="8" font-weight="700" fill="#fde047">Single Source of Truth</text>
    <text x="509" y="200" text-anchor="middle" font-size="7.4" fill="#cbd5e1">ทุกฝ่ายใช้แบบเวอร์ชันล่าสุดร่วมกัน</text>
  </svg>
  `;

  return renderInteriorPage({
    ...SEC_H,
    title: 'การใช้ระบบ BIM และเทคโนโลยีในการบริหารงานก่อสร้าง',
    subtitle: 'มิติการทำงาน 3D–7D ระดับความละเอียดโมเดล (LOD 100–500) และมาตรฐานพื้นที่ข้อมูลกลาง CDE',
    pageNum: '106',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:22%;">ระดับ LOD / CDE</th>
              <th style="width:31%;">ระยะโครงการ</th>
              <th style="width:47%;">รายละเอียดโมเดลและการใช้งานจริง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">LOD 100</td>
              <td>แนวคิด (Conceptual)</td>
              <td>มวลอาคารและปริมาตรคร่าวๆ ใช้ศึกษาความเป็นไปได้และงบเบื้องต้น</td>
            </tr>
            <tr>
              <td class="col-key">LOD 200</td>
              <td>แบบร่าง (Schematic)</td>
              <td>ขนาด รูปทรง และตำแหน่งโดยประมาณ ใช้วางผังโครงสร้างและงานระบบ</td>
            </tr>
            <tr>
              <td class="col-key">LOD 300 / 350</td>
              <td>แบบก่อสร้าง &amp; ประสานแบบ</td>
              <td>ขนาด ตำแหน่ง และจุดต่อเชื่อมแม่นยำ ใช้ทำแบบขออนุญาต &amp; <strong>Clash Detection</strong></td>
            </tr>
            <tr>
              <td class="col-key">LOD 400</td>
              <td>ผลิตและติดตั้ง (Fabrication)</td>
              <td>รายละเอียดครบระดับ Shop Drawing / เหล็กเสริม / ชิ้นส่วนสำเร็จรูป</td>
            </tr>
            <tr>
              <td class="col-key">LOD 500</td>
              <td>สร้างเสร็จจริง (As-Built)</td>
              <td>โมเดลที่ตรวจยืนยันตรงตามอาคารจริง ใช้ส่งมอบและบริหารอาคาร <strong>7D FM</strong></td>
            </tr>
            <tr>
              <td class="col-key">CDE (ISO 19650)</td>
              <td>4 สถานะไฟล์บนระบบกลาง</td>
              <td><strong>WIP</strong> (กำลังทำ) &rarr; <strong>Shared</strong> (แบ่งปัน) &rarr; <strong>Published</strong> (อนุมัติใช้) &rarr; <strong>Archived</strong> (จัดเก็บ)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ยินดีด้วย! คุณอ่านครบทั้ง 106 หน้าแล้ว',
      html: '<strong>ขอแสดงความยินดีอย่างยิ่ง!</strong> จากพื้นฐานกลศาสตร์โครงสร้าง ปฐพีกลศาสตร์ ไปจนถึงการบริหารงานยุค BIM 7D คุณได้เก็บครบทุกหัวใจสำคัญของวิศวกรโยธาไทยตลอด <strong>106 หน้า</strong> แล้ว ขอให้ภาพและหลักการในเล่มนี้ช่วยพาคุณสอบผ่าน <strong>ใบอนุญาต กว. โยธา</strong> อย่างมั่นใจ และเติบโตเป็นวิศวกรมืออาชีพที่สร้างสรรค์โครงสร้างที่ปลอดภัยและยั่งยืน!',
    },
  });
}

export function renderBatchDeepGH() {
  return {
    93: renderPage93(),
    94: renderPage94(),
    95: renderPage95(),
    96: renderPage96(),
    97: renderPage97(),
    98: renderPage98(),
    99: renderPage99(),
    100: renderPage100(),
    101: renderPage101(),
    102: renderPage102(),
    103: renderPage103(),
    104: renderPage104(),
    105: renderPage105(),
    106: renderPage106(),
  };
}
