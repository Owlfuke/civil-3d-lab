import { renderInteriorPage } from '../components/layout.mjs';

/* ============================================================================
   PART V: วิเคราะห์โครงสร้าง (pp. 22–26)
   ============================================================================ */

function renderPage22() {
  const svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p22-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p22-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- Dividers -->
    <line x1="200" y1="16" x2="200" y2="210" stroke="#e2e8f0" stroke-width="1.3" stroke-dasharray="4 3"/>
    <line x1="400" y1="16" x2="400" y2="210" stroke="#e2e8f0" stroke-width="1.3" stroke-dasharray="4 3"/>

    <!-- === PANEL 1: BEAM === -->
    <rect x="20" y="14" width="164" height="22" rx="6" fill="#dbeafe"/>
    <text x="102" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1. คาน (Beam)</text>

    <!-- Fixed wall left -->
    <rect x="30" y="64" width="10" height="58" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <line x1="30" y1="72" x2="23" y2="79" stroke="#64748b" stroke-width="1.2"/>
    <line x1="30" y1="86" x2="23" y2="93" stroke="#64748b" stroke-width="1.2"/>
    <line x1="30" y1="100" x2="23" y2="107" stroke="#64748b" stroke-width="1.2"/>
    <line x1="30" y1="114" x2="23" y2="121" stroke="#64748b" stroke-width="1.2"/>
    <!-- Beam bar -->
    <line x1="40" y1="93" x2="176" y2="93" stroke="#0e2240" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Internal hinge -->
    <circle cx="106" cy="93" r="5" fill="#ffffff" stroke="#ea580c" stroke-width="2"/>
    <text x="106" y="79" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">Hinge (c=1)</text>
    <!-- Roller right -->
    <polygon points="168,95 160,109 176,109" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.4"/>
    <circle cx="163.5" cy="113" r="3" fill="#ffffff" stroke="#0e2240" stroke-width="1.2"/>
    <circle cx="172.5" cy="113" r="3" fill="#ffffff" stroke="#0e2240" stroke-width="1.2"/>
    <line x1="156" y1="117" x2="180" y2="117" stroke="#0e2240" stroke-width="1.5"/>

    <!-- Reaction arrows (r=4: Rx, Ry, M at fixed + Ry at roller) -->
    <line x1="44" y1="142" x2="44" y2="122" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p22-arr-red)"/>
    <line x1="14" y1="93" x2="28" y2="93" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p22-arr-red)"/>
    <path d="M 48 64 A 14 14 0 0 1 60 76" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p22-arr-red)"/>
    <line x1="168" y1="142" x2="168" y2="122" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p22-arr-red)"/>
    <text x="44" y="154" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">3 แรง</text>
    <text x="168" y="154" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">1 แรง</text>

    <!-- Formula box 1 -->
    <rect x="20" y="164" width="164" height="46" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.3"/>
    <text x="102" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">เทียบ r กับ 3 + c</text>
    <text x="102" y="200" text-anchor="middle" font-size="9.2" font-weight="600" fill="#059669">r=4, 3+c=4 → ดีเทอร์มิเนต</text>

    <!-- === PANEL 2: TRUSS === -->
    <rect x="218" y="14" width="164" height="22" rx="6" fill="#fff7ed"/>
    <text x="300" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">2. โครงข้อหมุน (Truss)</text>

    <!-- Truss members (j=4, m=5 solid + 1 dashed redundant) -->
    <line x1="242" y1="120" x2="358" y2="120" stroke="#0e2240" stroke-width="2.6"/>
    <line x1="242" y1="62" x2="358" y2="62" stroke="#0e2240" stroke-width="2.6"/>
    <line x1="242" y1="62" x2="242" y2="120" stroke="#0e2240" stroke-width="2.6"/>
    <line x1="358" y1="62" x2="358" y2="120" stroke="#0e2240" stroke-width="2.6"/>
    <line x1="242" y1="120" x2="358" y2="62" stroke="#0e2240" stroke-width="2.4"/>
    <!-- Redundant extra diagonal -->
    <line x1="242" y1="62" x2="358" y2="120" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/>
    <rect x="280" y="79" width="76" height="16" rx="4" fill="rgba(255,255,255,0.92)"/>
    <text x="318" y="90" text-anchor="middle" font-size="8.4" font-weight="700" fill="#2563eb">ชิ้นเกิน (+1°)</text>

    <!-- Joints -->
    <circle cx="242" cy="62" r="4" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <circle cx="358" cy="62" r="4" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <circle cx="242" cy="120" r="4" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <circle cx="358" cy="120" r="4" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <!-- Pin left + Roller right -->
    <polygon points="242,124 233,138 251,138" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="229" y1="140" x2="255" y2="140" stroke="#0e2240" stroke-width="1.5"/>
    <polygon points="358,124 349,135 367,135" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.4"/>
    <circle cx="353.5" cy="138.5" r="2.6" fill="#fff" stroke="#0e2240" stroke-width="1.2"/>
    <circle cx="362.5" cy="138.5" r="2.6" fill="#fff" stroke="#0e2240" stroke-width="1.2"/>
    <line x1="346" y1="142" x2="370" y2="142" stroke="#0e2240" stroke-width="1.5"/>
    <text x="242" y="155" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">Pin (2)</text>
    <text x="358" y="155" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">Roller (1)</text>

    <!-- Formula box 2 -->
    <rect x="218" y="164" width="164" height="46" rx="8" fill="#ffffff" stroke="#fed7aa" stroke-width="1.3"/>
    <text x="300" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">เทียบ m + r กับ 2j</text>
    <text x="300" y="200" text-anchor="middle" font-size="9.2" font-weight="600" fill="#2563eb">m=6, r=3, 2j=8 → อินดีฯ 1°</text>

    <!-- === PANEL 3: FRAME === -->
    <rect x="416" y="14" width="166" height="22" rx="6" fill="#f3e8ff"/>
    <text x="499" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#6b21a8">3. โครงข้อแข็ง (Frame)</text>

    <!-- Portal frame (m=3, j=4, r=6 fixed-fixed) -->
    <polyline points="448,132 448,66 550,66 550,132" fill="none" stroke="#0e2240" stroke-width="4.2" stroke-linejoin="miter"/>
    <!-- Rigid corner squares -->
    <rect x="448" y="66" width="9" height="9" fill="#0e2240"/>
    <rect x="541" y="66" width="9" height="9" fill="#0e2240"/>
    <text x="499" y="57" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">m = 3 ชิ้น, j = 4 จุดต่อ</text>
    <!-- Fixed supports bottom -->
    <rect x="434" y="132" width="28" height="8" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.4"/>
    <rect x="536" y="132" width="28" height="8" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.4"/>
    <text x="448" y="154" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">Fixed (3)</text>
    <text x="550" y="154" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">Fixed (3)</text>

    <!-- Formula box 3 -->
    <rect x="416" y="164" width="166" height="46" rx="8" fill="#ffffff" stroke="#d8b4fe" stroke-width="1.3"/>
    <text x="499" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">เทียบ 3m + r กับ 3j + c</text>
    <text x="499" y="200" text-anchor="middle" font-size="9.2" font-weight="600" fill="#6b21a8">3(3)+6=15 vs 12 → อินดีฯ 3°</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'V',
    sectionName: 'วิเคราะห์โครงสร้าง',
    badge: 'วิเคราะห์',
    title: 'ดีเทอร์มิเนตและอินดีเทอร์มิเนต',
    subtitle: 'แยกประเภทโครงสร้างและนับดีกรีความไม่แน่นอน (Degree of Indeterminacy) ก่อนเริ่มคำนวณ',
    pageNum: '22',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:20%;">ประเภทโครงสร้าง</th>
              <th style="width:25%;">เงื่อนไขเปรียบเทียบ</th>
              <th style="width:23%;">ดีเทอร์มิเนต (แก้ด้วยสมดุลได้)</th>
              <th style="width:32%;">อินดีเทอร์มิเนต / ดีกรี (D<span class="sub">s</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">คาน (Beam)</td>
              <td class="col-formula">r &nbsp;vs&nbsp; 3 + c</td>
              <td class="col-center"><span class="math">r = 3 + c</span></td>
              <td><span class="math">r &gt; 3 + c</span> &rarr; ดีกรี = <span class="math">r &minus; (3 + c)</span></td>
            </tr>
            <tr>
              <td class="col-key">โครงข้อหมุน (Truss)</td>
              <td class="col-formula">m + r &nbsp;vs&nbsp; 2j</td>
              <td class="col-center"><span class="math">m + r = 2j</span></td>
              <td><span class="math">m + r &gt; 2j</span> &rarr; ดีกรี = <span class="math">(m + r) &minus; 2j</span></td>
            </tr>
            <tr>
              <td class="col-key">โครงข้อแข็ง (Frame)</td>
              <td class="col-formula">3m + r &nbsp;vs&nbsp; 3j + c</td>
              <td class="col-center"><span class="math">3m + r = 3j + c</span></td>
              <td><span class="math">3m + r &gt; 3j + c</span> &rarr; ดีกรี = <span class="math">(3m + r) &minus; (3j + c)</span></td>
            </tr>
            <tr>
              <td class="col-key">ไม่เสถียร (Unstable)</td>
              <td class="col-formula">แรงไม่รู้ค่า &lt; สมการ</td>
              <td colspan="2">เกิดเมื่อฝั่งซ้ายน้อยกว่าฝั่งขวา <strong>หรือ</strong> แรงปฏิกิริยาเรียงตัวผิดหลักเรขาคณิต (ดูกรอบด้านล่าง)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card peach">
          <div class="info-card-title">กรณีไม่เสถียรแม้จำนวนสมการครบ! (Geometric Instability)</div>
          <ul>
            <li><strong>แรงปฏิกิริยาขนานกันทั้งหมด</strong> (เช่น รองรับ Roller 3 ตัว ไม่มีแรงต้านแนวราบ)</li>
            <li><strong>แนวแรงปฏิกิริยาตัดกันที่จุดเดียว</strong> (Concurrent) &rarr; โครงสร้างหมุนรอบจุดตัดได้</li>
            <li><strong>จุดหมุน 3 จุดเรียงเส้นตรงเดียวกัน</strong> &rarr; เกิดกลไกยุบตัวทันที (Collapse Mechanism)</li>
          </ul>
        </div>
        <div class="info-card blue">
          <div class="info-card-title">นิยามตัวแปรที่ห้ามนับผิดในห้องสอบ</div>
          <ul>
            <li><strong>r</strong> = จำนวนแรงปฏิกิริยา (Roller = 1, Pin = 2, Fixed = 3)</li>
            <li><strong>m</strong> = จำนวนชิ้นส่วน, <strong>j</strong> = จำนวนจุดต่อ (รวมจุดรองรับด้วย!)</li>
            <li><strong>c</strong> = สมการเงื่อนไขจาก Internal Hinge (เชื่อม n ชิ้น &rarr; <span class="math">c = n &minus; 1</span>)</li>
          </ul>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคิดเร็วโครงข้อหมุน (m + r − 2j)',
      html: 'โครงข้อหมุนมี <strong>6 จุดต่อ (j = 6)</strong>, <strong>10 ชิ้นส่วน (m = 10)</strong>, รองรับ Pin + Roller (<strong>r = 2 + 1 = 3</strong>) &rarr; คิดค่า <span class="math">m + r = 10 + 3 = 13</span> เทียบกับ <span class="math">2j = 2(6) = 12</span> ได้ <span class="math">13 &minus; 12 = 1</span> &rarr; <strong>อินดีเทอร์มิเนต ดีกรี 1</strong> (และเสถียรเพราะแรงปฏิกิริยาไม่ขนานและไม่ตัดจุดเดียว)',
    },
  });
}

function renderPage23() {
  const svg = `
  <svg viewBox="0 0 600 246" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p23-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p23-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="238" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- Vertical guide lines for A (x=150), C (x=310), B (x=550) -> L=400, a=160 (0.4L), b=240 (0.6L) -->
    <line x1="150" y1="42" x2="150" y2="232" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="4 3"/>
    <line x1="310" y1="30" x2="310" y2="232" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="550" y1="42" x2="550" y2="232" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="4 3"/>

    <!-- === TOP: BEAM WITH MOVING UNIT LOAD === -->
    <text x="16" y="42" font-size="10.2" font-weight="700" fill="#0e2240">คานช่วงเดี่ยว</text>
    <text x="16" y="55" font-size="8.8" fill="#64748b">(น้ำหนัก 1 หน่วยเคลื่อนที่)</text>

    <!-- Moving load P=1 at x=415 -->
    <line x1="415" y1="12" x2="415" y2="36" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p23-arr-red)"/>
    <rect x="422" y="12" width="110" height="17" rx="4" fill="#fef2f2" stroke="#fecaca"/>
    <text x="477" y="24" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">P = 1 เคลื่อนที่ (ระยะ x)</text>

    <!-- Beam bar -->
    <line x1="150" y1="41" x2="550" y2="41" stroke="#0e2240" stroke-width="4"/>
    <!-- Section C marker -->
    <circle cx="310" cy="41" r="4" fill="#ea580c" stroke="#ffffff" stroke-width="1.4"/>
    <text x="310" y="32" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">C</text>
    <!-- Pin A & Roller B -->
    <polygon points="150,43 142,55 158,55" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.3"/>
    <text x="135" y="45" font-size="10" font-weight="700" fill="#0e2240">A</text>
    <polygon points="550,43 542,52 558,52" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.3"/>
    <circle cx="546" cy="55" r="2.2" fill="#fff" stroke="#0e2240" stroke-width="1.1"/>
    <circle cx="554" cy="55" r="2.2" fill="#fff" stroke="#0e2240" stroke-width="1.1"/>
    <text x="564" y="45" font-size="10" font-weight="700" fill="#0e2240">B</text>

    <!-- Dimensions a & b -->
    <line x1="154" y1="62" x2="306" y2="62" stroke="#475569" stroke-width="1" marker-start="url(#p23-arr-navy)" marker-end="url(#p23-arr-navy)"/>
    <text x="230" y="60" text-anchor="middle" font-size="9.5" font-style="italic" font-weight="700" fill="#0e2240">a</text>
    <line x1="314" y1="62" x2="546" y2="62" stroke="#475569" stroke-width="1" marker-start="url(#p23-arr-navy)" marker-end="url(#p23-arr-navy)"/>
    <text x="430" y="60" text-anchor="middle" font-size="9.5" font-style="italic" font-weight="700" fill="#0e2240">b</text>

    <!-- === 1. IL FOR RA (baseline y=106, peak y=76 height=30) === -->
    <rect x="14" y="80" width="114" height="28" rx="6" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="71" y="93" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">1. IL ของ Rₐ</text>
    <text x="71" y="104" text-anchor="middle" font-size="8.3" fill="#047857">(ดัน A ขึ้น 1 หน่วย)</text>

    <polygon points="150,106 150,76 550,106" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
    <line x1="146" y1="106" x2="554" y2="106" stroke="#334155" stroke-width="1.2"/>
    <text x="166" y="84" font-size="9.5" font-weight="700" fill="#065f46">+1.0</text>
    <text x="320" y="95" font-size="9" font-weight="700" fill="#047857">b/L</text>
    <circle cx="310" cy="88" r="2.8" fill="#059669"/>

    <!-- === 2. IL FOR VC (baseline y=150, -a/L = -14px -> 164, +b/L = +21px -> 129) === -->
    <rect x="14" y="133" width="114" height="30" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
    <text x="71" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">2. IL ของแรงเฉือน Vc</text>
    <text x="71" y="158" text-anchor="middle" font-size="8.3" fill="#2563eb">(ตัดเฉือนที่ C ห่าง 1)</text>

    <polygon points="150,150 310,166 310,150" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
    <polygon points="310,150 310,126 550,150" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
    <line x1="146" y1="150" x2="554" y2="150" stroke="#334155" stroke-width="1.2"/>
    <text x="292" y="175" text-anchor="end" font-size="9.2" font-weight="700" fill="#dc2626">−a/L</text>
    <text x="318" y="129" font-size="9.2" font-weight="700" fill="#1d4ed8">+b/L</text>
    <text x="415" y="146" font-size="8.5" font-weight="600" fill="#1e40af">กระโดดรวม = 1.0</text>

    <!-- === 3. IL FOR MC (baseline y=224, peak at C y=188) === -->
    <rect x="14" y="196" width="114" height="30" rx="6" fill="#f3e8ff" stroke="#d8b4fe"/>
    <text x="71" y="209" text-anchor="middle" font-size="10" font-weight="700" fill="#6b21a8">3. IL ของโมเมนต์ Mc</text>
    <text x="71" y="221" text-anchor="middle" font-size="8.3" fill="#7e22ce">(ใส่ Hinge หักมุม 1 rad)</text>

    <polygon points="150,224 310,188 550,224" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
    <line x1="146" y1="224" x2="554" y2="224" stroke="#334155" stroke-width="1.2"/>
    <circle cx="310" cy="188" r="3.4" fill="#7c3aed"/>
    <rect x="317" y="180" width="84" height="17" rx="4" fill="#ffffff" stroke="#c4b5fd"/>
    <text x="359" y="192" text-anchor="middle" font-size="9.6" font-weight="700" fill="#6b21a8">ยอด = ab / L</text>
    <text x="225" y="218" font-size="9" font-weight="600" fill="#6b21a8">+</text>
    <text x="435" y="218" font-size="9" font-weight="600" fill="#6b21a8">+</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'V',
    sectionName: 'วิเคราะห์โครงสร้าง',
    badge: 'วิเคราะห์',
    title: 'เส้นอิทธิพล',
    subtitle: 'หลักการ Müller–Breslau — หาตำแหน่งวางน้ำหนักบรรทุกจรให้เกิดแรงและโมเมนต์สูงสุด',
    pageNum: '23',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th style="width:28%;">ประเภทน้ำหนักบรรทุก</th>
              <th style="width:30%;">สูตรคำนวณจาก IL</th>
              <th style="width:42%;">หลักการจัดวางเพื่อให้ได้ค่าสูงสุด (Max)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">น้ำหนักบรรทุกจุดเดี่ยว (P)</td>
              <td class="col-formula">ค่าแรง = P &times; y</td>
              <td>วางแรง <span class="math">P</span> ลงที่ตำแหน่ง <strong>ยอดสูงสุด (<span class="math">y<span class="sub">max</span></span>)</strong> ของกราฟ IL</td>
            </tr>
            <tr>
              <td class="col-key">น้ำหนักจุดหลายตัว (ขบวนรถ)</td>
              <td class="col-formula">ค่าแรง = &Sigma;(P<span class="sub">i</span> &times; y<span class="sub">i</span>)</td>
              <td>ทดลองวางล้อหนักที่สุดไว้ที่จุดยอด แล้วเปรียบเทียบแต่ละตำแหน่ง</td>
            </tr>
            <tr>
              <td class="col-key">น้ำหนักแผ่สม่ำเสมอ (w)</td>
              <td class="col-formula">ค่าแรง = w &times; พื้นที่ใต้กราฟ</td>
              <td>แผ่ <span class="math">w</span> เฉพาะช่วง <strong>พื้นที่เครื่องหมายเดียวกัน</strong> (+ หรือ &minus;) ที่ต้องการ</td>
            </tr>
            <tr>
              <td class="col-key">หลัก Müller–Breslau</td>
              <td class="col-formula">ปลดแรงยึดรั้ง &rarr; ดัน 1 หน่วย</td>
              <td>โครงสร้างดีเทอร์มิเนตให้เส้น IL เป็น <strong>เส้นตรงเสมอ</strong> (อินดีฯ เป็นเส้นโค้ง)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ข้อแตกต่างสำคัญ: IL ไม่ใช่ SFD / BMD!</div>
          <p><strong>SFD/BMD</strong> แสดงแรงทุกจุดจากน้ำหนักที่ <em>อยู่กับที่</em> ส่วน <strong>IL</strong> แสดงแรงที่ <em>จุดเดียวคงที่ (เช่น จุด C)</em> เมื่อน้ำหนัก 1 หน่วยเคลื่อนที่ไปทั่วคาน</p>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">คานช่วงเดี่ยว: จุดยอดที่ต้องจำแม่น</div>
          <p>แรงเฉือนที่ C: ช่วงลบ <span class="math">&minus;a/L</span>, ช่วงบวก <span class="math">+b/L</span> (ผลต่าง = 1)<br/>โมเมนต์ดัดที่ C: ยอดสามเหลี่ยม <span class="math">ab/L</span> (กึ่งกลางคาน = <span class="math">L/4</span>)</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคิด M_C จากเส้นอิทธิพล',
      html: 'คานช่วงเดี่ยว L = 10 ม. จุด C ห่าง A เท่ากับ a = 4 ม. (b = 6 ม.) &rarr; ยอด IL ของ M<span class="sub">C</span> = <strong>ab/L = (4 &times; 6)/10 = 2.4 ม.</strong><br/>&bull; ถ้าน้ำหนักจุด P = 10 ตัน วิ่งผ่าน: <strong>M<span class="sub">C,max</span> = 10 &times; 2.4 = 24 ตัน&middot;ม.</strong> &nbsp;|&nbsp; &bull; ถ้าน้ำหนักแผ่ w = 2 ตัน/ม. เต็มช่วง: พื้นที่ = &frac12;(10)(2.4) = 12 &rarr; <strong>M<span class="sub">C</span> = 2 &times; 12 = 24 ตัน&middot;ม.</strong>',
    },
  });
}

function renderPage24() {
  const svg = `
  <svg viewBox="0 0 600 206" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p24-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p24-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="198" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- Header title inside SVG -->
    <text x="300" y="23" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">คานต่อเนื่อง 2 ช่วง (Fixed A – Roller B – Pin C) : เทียบค่า Stiffness K และ COF</text>

    <!-- Fixed wall at A (x=66) -->
    <rect x="54" y="58" width="12" height="58" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <line x1="54" y1="67" x2="46" y2="75" stroke="#64748b" stroke-width="1.2"/>
    <line x1="54" y1="81" x2="46" y2="89" stroke="#64748b" stroke-width="1.2"/>
    <line x1="54" y1="95" x2="46" y2="103" stroke="#64748b" stroke-width="1.2"/>
    <line x1="54" y1="109" x2="46" y2="117" stroke="#64748b" stroke-width="1.2"/>

    <!-- Beam A(66) to B(300) to C(534) -->
    <line x1="66" y1="88" x2="534" y2="88" stroke="#0e2240" stroke-width="4.6" stroke-linecap="round"/>

    <!-- Joint B roller -->
    <circle cx="300" cy="88" r="4.5" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <polygon points="300,92 291,105 309,105" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.4"/>
    <circle cx="295" cy="109" r="2.7" fill="#fff" stroke="#0e2240" stroke-width="1.2"/>
    <circle cx="305" cy="109" r="2.7" fill="#fff" stroke="#0e2240" stroke-width="1.2"/>
    <line x1="286" y1="113" x2="314" y2="113" stroke="#0e2240" stroke-width="1.5"/>

    <!-- Joint C pin -->
    <polygon points="534,91 525,107 543,107" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="521" y1="109" x2="547" y2="109" stroke="#0e2240" stroke-width="1.5"/>

    <!-- Node labels -->
    <text x="60" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">A (Fixed)</text>
    <text x="60" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">DFₐ = 0</text>

    <text x="300" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">B (Roller)</text>
    <text x="300" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">DF = K / ΣK (ΣDF = 1)</text>

    <text x="534" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">C (Pin)</text>
    <text x="534" y="144" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">DFc = 1 (M = 0)</text>

    <!-- Carry-Over arrow B -> A (curved above beam) -->
    <path d="M 282 78 Q 183 34 86 76" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#p24-arr-blue)"/>
    <rect x="132" y="37" width="102" height="19" rx="5" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="183" y="50" text-anchor="middle" font-size="9.4" font-weight="700" fill="#1e40af">COF = +0.5</text>

    <!-- No Carry-Over B -> C -->
    <path d="M 318 78 Q 417 44 514 76" fill="none" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="3 4"/>
    <rect x="358" y="37" width="118" height="19" rx="5" fill="#fff7ed" stroke="#fdba74"/>
    <text x="417" y="50" text-anchor="middle" font-size="9.4" font-weight="700" fill="#c2410c">COF = 0 (ปลาย Pin)</text>

    <!-- Span Stiffness Badges bottom -->
    <rect x="92" y="156" width="182" height="36" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.3"/>
    <text x="183" y="171" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e40af">ปลายไกลยึดแน่น (Fixed): K = 4EI / L</text>
    <text x="183" y="185" text-anchor="middle" font-size="8.6" fill="#475569">ช่วง AB (ส่งถ่ายโมเมนต์ไป A ครึ่งหนึ่ง)</text>

    <rect x="326" y="156" width="188" height="36" rx="8" fill="#fff7ed" stroke="#fed7aa" stroke-width="1.3"/>
    <text x="420" y="171" text-anchor="middle" font-size="10.2" font-weight="700" fill="#c2410c">ปลายไกลจุดหมุน (Pin): K = 3EI / L</text>
    <text x="420" y="185" text-anchor="middle" font-size="8.6" fill="#475569">ช่วง BC (Modified K · ลดรอบคำนวณ!)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'V',
    sectionName: 'วิเคราะห์โครงสร้าง',
    badge: 'วิเคราะห์',
    title: 'วิธีกระจายโมเมนต์',
    subtitle: 'Moment Distribution Method (Hardy Cross) — วิเคราะห์คานต่อเนื่องอินดีเทอร์มิเนตทีละขั้น',
    pageNum: '24',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:23%;">4 ขั้นตอนหลัก</th>
              <th style="width:33%;">สูตร / การดำเนินการ</th>
              <th style="width:44%;">หลักคิดสำคัญ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. หาค่า FEM</td>
              <td class="col-formula">ล็อกทุกจุดต่อไม่ให้หมุน</td>
              <td>คำนวณโมเมนต์ยึดแน่น (Fixed-End Moment) ของแต่ละช่วง (CW = +, CCW = &minus;)</td>
            </tr>
            <tr>
              <td class="col-key">2. หาค่า K และ DF</td>
              <td class="col-formula">DF<span class="sub">ij</span> = K<span class="sub">ij</span> / &Sigma;K<span class="sub">i</span></td>
              <td>ปลายไกล Fixed ใช้ <span class="math">4EI/L</span>, ปลายไกล Pin ใช้ <span class="math">3EI/L</span> (ผลรวม DF ที่จุดต่อ = 1)</td>
            </tr>
            <tr>
              <td class="col-key">3. สมดุล (Balance)</td>
              <td class="col-formula">Bal = &minus;(&Sigma;M<span class="sub">จุดต่อ</span>) &times; DF</td>
              <td>ปลดล็อกจุดต่อ &rarr; แจกโมเมนต์เครื่องหมาย <strong>ตรงข้าม</strong> เพื่อหักล้างให้ผลรวมเป็น 0</td>
            </tr>
            <tr>
              <td class="col-key">4. ส่งถ่าย (Carry-Over)</td>
              <td class="col-formula">CO = +0.5 &times; Bal</td>
              <td>ส่งโมเมนต์ครึ่งหนึ่งไปปลายไกลที่ล็อกอยู่ (ปลาย Pin ที่ใช้ <span class="math">3EI/L</span> ไม่ต้องส่งต่อ)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th colspan="5" style="font-size:9.6pt;padding:4.5px 8px;">ตัวอย่างตารางจริง: L<span class="sub">AB</span> = L<span class="sub">BC</span> = 6 ม. (EI คงที่), น้ำหนักแผ่ w = 2 ตัน/ม. เฉพาะช่วง AB (หน่วย: ตัน&middot;ม.)</th>
            </tr>
            <tr style="background:#1e3a5f;">
              <th style="width:24%;">รายการ / จุดต่อ</th>
              <th style="width:19%;">AB (Fixed)</th>
              <th style="width:19%;">BA (K=4EI/L)</th>
              <th style="width:19%;">BC (K=3EI/L)</th>
              <th style="width:19%;">CB (Pin)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">DF (สัดส่วนกระจาย)</td>
              <td class="col-center">0.000</td>
              <td class="col-center"><strong>0.571</strong> (4/7)</td>
              <td class="col-center"><strong>0.429</strong> (3/7)</td>
              <td class="col-center">1.000</td>
            </tr>
            <tr>
              <td class="col-key">FEM (&plusmn;wL<span class="sup">2</span>/12)</td>
              <td class="col-center">&minus;6.00</td>
              <td class="col-center">+6.00</td>
              <td class="col-center">0.00</td>
              <td class="col-center">0.00</td>
            </tr>
            <tr>
              <td class="col-key">Balance ที่จุด B</td>
              <td class="col-center">&mdash;</td>
              <td class="col-center">&minus;3.43</td>
              <td class="col-center">&minus;2.57</td>
              <td class="col-center">&mdash;</td>
            </tr>
            <tr>
              <td class="col-key">Carry-Over (&times;0.5)</td>
              <td class="col-center">&minus;1.71</td>
              <td class="col-center">0.00</td>
              <td class="col-center">0.00</td>
              <td class="col-center">0.00</td>
            </tr>
            <tr style="background:#eff6ff;font-weight:700;">
              <td class="col-key">โมเมนต์สุทธิ (&Sigma;M)</td>
              <td class="col-center" style="color:#1e40af;">&minus;7.71</td>
              <td class="col-center" style="color:#1e40af;">+2.57</td>
              <td class="col-center" style="color:#1e40af;">&minus;2.57</td>
              <td class="col-center" style="color:#1e40af;">0.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · สูตร FEM ออกสอบทุกปี (CW = บวก, CCW = ลบ)',
      html: '&bull; น้ำหนักแผ่สม่ำเสมอเต็มช่วง w: <strong>FEM = &plusmn;wL<span class="sup">2</span>/12</strong> &nbsp;|&nbsp; &bull; น้ำหนักจุด P กึ่งกลางคาน: <strong>FEM = &plusmn;PL/8</strong><br/>&bull; น้ำหนักจุด P ที่ระยะ a, b: <strong>FEM<span class="sub">ซ้าย</span> = &minus;Pab<span class="sup">2</span>/L<span class="sup">2</span></strong>, <strong>FEM<span class="sub">ขวา</span> = +Pa<span class="sup">2</span>b/L<span class="sup">2</span></strong> &nbsp;(จำง่าย: ปลายใกล้กำลังหนึ่ง ปลายไกลยกกำลังสอง!)',
    },
  });
}

function renderPage25() {
  const svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p25-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p25-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p25-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
      </marker>
      <marker id="p25-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="224" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- Ground line -->
    <line x1="150" y1="196" x2="462" y2="196" stroke="#64748b" stroke-width="2"/>
    <rect x="150" y="196" width="312" height="22" fill="#f1f5f9"/>

    <!-- 2-Story Thai RC Building Frame (x: 200 to 412) -->
    <!-- Gable Roof -->
    <polygon points="186,62 306,22 426,62" fill="#fee2e2" stroke="#0e2240" stroke-width="2" stroke-linejoin="round"/>
    <line x1="202" y1="62" x2="410" y2="62" stroke="#0e2240" stroke-width="5"/>
    <!-- 2nd Floor Slab -->
    <rect x="200" y="122" width="212" height="9" fill="#94a3b8" stroke="#0e2240" stroke-width="1.5"/>
    <!-- 1st Floor Slab -->
    <rect x="200" y="182" width="212" height="9" fill="#94a3b8" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Columns (Left, Mid, Right) -->
    <rect x="200" y="62" width="11" height="134" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="300" y="62" width="11" height="134" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="401" y="62" width="11" height="134" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Footings -->
    <rect x="190" y="196" width="31" height="12" rx="1" fill="#64748b" stroke="#0e2240" stroke-width="1.3"/>
    <rect x="290" y="196" width="31" height="12" rx="1" fill="#64748b" stroke="#0e2240" stroke-width="1.3"/>
    <rect x="391" y="196" width="31" height="12" rx="1" fill="#64748b" stroke="#0e2240" stroke-width="1.3"/>

    <!-- Room labels inside building -->
    <text x="255" y="114" text-anchor="middle" font-size="8.6" font-weight="600" fill="#1e40af">บ้านพัก (150)</text>
    <text x="356" y="114" text-anchor="middle" font-size="8.6" font-weight="600" fill="#1e40af">สำนักงาน (250)</text>
    <text x="255" y="174" text-anchor="middle" font-size="8.6" font-weight="600" fill="#1e40af">ทางเดิน/บันได (400)</text>
    <text x="356" y="174" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">พื้น คสล. (DL)</text>

    <!-- === DEAD LOAD (DL) arrows (navy) === -->
    <line x1="334" y1="136" x2="334" y2="156" stroke="#0e2240" stroke-width="2" marker-end="url(#p25-arr-navy)"/>
    <line x1="378" y1="136" x2="378" y2="156" stroke="#0e2240" stroke-width="2" marker-end="url(#p25-arr-navy)"/>
    <rect x="436" y="18" width="150" height="48" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
    <text x="511" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0e2240">DL · น้ำหนักคงที่</text>
    <text x="511" y="48" text-anchor="middle" font-size="8.6" fill="#334155">คสล. = 2,400 กก./ม.³</text>
    <text x="511" y="60" text-anchor="middle" font-size="8.6" fill="#334155">ผนังอิฐมอญ = 1,800 กก./ม.³</text>

    <!-- === LIVE LOAD (LL) arrows (blue) === -->
    <line x1="238" y1="78" x2="238" y2="99" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p25-arr-blue)"/>
    <line x1="272" y1="78" x2="272" y2="99" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p25-arr-blue)"/>
    <line x1="340" y1="78" x2="340" y2="99" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p25-arr-blue)"/>
    <line x1="374" y1="78" x2="374" y2="99" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p25-arr-blue)"/>
    <line x1="238" y1="138" x2="238" y2="159" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p25-arr-blue)"/>
    <line x1="272" y1="138" x2="272" y2="159" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p25-arr-blue)"/>

    <rect x="436" y="76" width="150" height="58" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
    <text x="511" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">LL · น้ำหนักบรรทุกจร</text>
    <text x="511" y="106" text-anchor="middle" font-size="8.5" fill="#1e3a8a">บ้านพักอาศัย: 150 กก./ม.²</text>
    <text x="511" y="118" text-anchor="middle" font-size="8.5" fill="#1e3a8a">สำนักงาน: 250 กก./ม.²</text>
    <text x="511" y="130" text-anchor="middle" font-size="8.5" fill="#1e3a8a">บันได/ทางเดิน: 400 กก./ม.²</text>

    <!-- === WIND LOAD (WL) arrows (teal, left side) === -->
    <line x1="146" y1="48" x2="188" y2="48" stroke="#0d9488" stroke-width="2.4" marker-end="url(#p25-arr-teal)"/>
    <line x1="146" y1="86" x2="192" y2="86" stroke="#0d9488" stroke-width="2.4" marker-end="url(#p25-arr-teal)"/>
    <line x1="146" y1="126" x2="192" y2="126" stroke="#0d9488" stroke-width="2.4" marker-end="url(#p25-arr-teal)"/>
    <rect x="14" y="42" width="124" height="56" rx="8" fill="#ecfdf5" stroke="#5eead4" stroke-width="1.2"/>
    <text x="76" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">WL · แรงลม</text>
    <text x="76" y="73" text-anchor="middle" font-size="8.4" fill="#115e59">กฎกระทรวงฯ ฉบับที่ 6:</text>
    <text x="76" y="86" text-anchor="middle" font-size="8.4" fill="#115e59">สูง ≤10 ม. ใช้ 50 กก./ม.²</text>

    <!-- === SEISMIC LOAD (EL) arrows (red, base + lateral) === -->
    <line x1="416" y1="126" x2="452" y2="126" stroke="#dc2626" stroke-width="2.3" marker-end="url(#p25-arr-red)"/>
    <path d="M 158 208 L 166 202 L 174 214 L 182 204" fill="none" stroke="#dc2626" stroke-width="2"/>
    <line x1="146" y1="162" x2="192" y2="162" stroke="#dc2626" stroke-width="2.3" marker-end="url(#p25-arr-red)"/>

    <rect x="14" y="138" width="124" height="56" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
    <text x="76" y="155" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">EL · แรงแผ่นดินไหว</text>
    <text x="76" y="169" text-anchor="middle" font-size="8.4" fill="#7f1d1d">แรงเฉือนที่ฐาน (Base Shear)</text>
    <text x="76" y="182" text-anchor="middle" font-size="8.4" fill="#7f1d1d">มาตรฐาน มยผ. 1301/1302</text>

    <rect x="436" y="146" width="150" height="44" rx="8" fill="#fff7ed" stroke="#fdba74" stroke-width="1.2"/>
    <text x="511" y="163" text-anchor="middle" font-size="9.4" font-weight="700" fill="#c2410c">แรงด้านข้าง (WL / EL)</text>
    <text x="511" y="178" text-anchor="middle" font-size="8.4" fill="#9a3412">คุมเสา คาน และกำแพงรับแรงเฉือน</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'V',
    sectionName: 'วิเคราะห์โครงสร้าง',
    badge: 'วิเคราะห์',
    title: 'น้ำหนักบรรทุกบนอาคาร',
    subtitle: 'เกณฑ์น้ำหนักบรรทุกจรตามกฎหมายไทย (กฎกระทรวง ฉบับที่ 6) และสมการรวมน้ำหนัก SDM',
    pageNum: '25',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:48%;">ประเภทพื้นที่ใช้งาน (กฎกระทรวง ฉบับที่ 6 พ.ศ. 2527)</th>
              <th style="width:24%;">น้ำหนักจร (กก./ม.<span class="sup">2</span>)</th>
              <th style="width:28%;">หมายเหตุสำหรับสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">หลังคาทั่วไป (ลาดเอียง) / ดาดฟ้าคอนกรีต</td>
              <td class="col-formula">30 &nbsp;/&nbsp; 100</td>
              <td>กันสาด คสล. ใช้ 100 กก./ม.<span class="sup">2</span></td>
            </tr>
            <tr>
              <td class="col-key">บ้านพักอาศัย / ห้องชุด / ห้องพักโรงแรม / หอพัก</td>
              <td class="col-formula">150</td>
              <td>ออกสอบบ่อยที่สุด!</td>
            </tr>
            <tr>
              <td class="col-key">สำนักงาน / ห้องเรียน / ธนาคาร / ห้องคนไข้</td>
              <td class="col-formula">250</td>
              <td>รวมห้องตรวจรักษาพยาบาล</td>
            </tr>
            <tr>
              <td class="col-key">ห้องประชุม (ไม่มีเก้าอี้ตรึง) / ร้านค้า / ภัตตาคาร</td>
              <td class="col-formula">300</td>
              <td>ห้องสมุด (ส่วนอ่านหนังสือ) = 300</td>
            </tr>
            <tr>
              <td class="col-key">บันได / ทางเดินสาธารณะ / ระเบียงสาธารณะ / ที่จอดรถเก๋ง</td>
              <td class="col-formula">400</td>
              <td>สูงกว่าพื้นที่ห้องเพื่อรับคนแออัด</td>
            </tr>
            <tr>
              <td class="col-key">คลังสินค้า / โรงงานเบา / ห้องเก็บหนังสือ</td>
              <td class="col-formula">500</td>
              <td>โรงงานหนัก/คลังหนัก &ge; 500+</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">สมการรวมน้ำหนัก SDM · มาตรฐาน วสท.</div>
          <p><strong>แรงโน้มถ่วงหลัก:</strong> <span class="math">U = 1.4D + 1.7L</span><br/><strong>รวมแรงลม:</strong> <span class="math">0.75(1.4D + 1.7L + 1.7W)</span> หรือ <span class="math">0.9D + 1.3W</span></p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">สมการรวมน้ำหนัก SDM · มยผ. / ACI 318</div>
          <p><strong>แรงโน้มถ่วงหลัก:</strong> <span class="math">U = 1.2D + 1.6L</span> (และ <span class="math">1.4D</span>)<br/><strong>รวมแผ่นดินไหว:</strong> <span class="math">1.2D + 1.0E + 1.0L</span> หรือ <span class="math">0.9D + 1.0E</span></p>
        </div>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ · อ่านโจทย์ให้ชัดก่อนเลือกตัวคูณน้ำหนัก',
      html: 'ข้อสอบ กว. ไทยส่วนใหญ่อ้างอิง <strong>กฎกระทรวง ฉบับที่ 6 (พ.ศ. 2527)</strong> (จำแม่น: พักอาศัย 150, สำนักงาน 250, บันได/ทางเดินสาธารณะ 400 กก./ม.<span class="sup">2</span>) และให้สังเกตว่าโจทย์ระบุมาตรฐาน <strong>วสท. (1.4D + 1.7L)</strong> หรือ <strong>มยผ./ACI (1.2D + 1.6L)</strong> เพราะคำตอบจะต่างกันชัดเจน!',
    },
  });
}

function renderPage26() {
  const svg = `
  <svg viewBox="0 0 600 236" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p26-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- === QUADRANT 1: UNIT CONVERSION === -->
    <rect x="4" y="4" width="290" height="110" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
    <rect x="14" y="12" width="24" height="20" rx="5" fill="#dc2626"/>
    <text x="26" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">1</text>
    <text x="46" y="26" font-size="10.8" font-weight="700" fill="#991b1b">ลืมแปลงหน่วย (ตัน / kN / กก.·ซม.)</text>

    <rect x="16" y="40" width="266" height="30" rx="6" fill="#ffffff" stroke="#fecaca"/>
    <text x="149" y="59" text-anchor="middle" font-size="10.4" font-weight="700" fill="#0e2240">1 ตัน·ม. = 100,000 กก.·ซม. (× 10⁵)</text>
    <rect x="16" y="76" width="128" height="28" rx="6" fill="#ffffff" stroke="#fecaca"/>
    <text x="80" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">1 ตัน = 9.81 kN</text>
    <rect x="154" y="76" width="128" height="28" rx="6" fill="#ffffff" stroke="#fecaca"/>
    <text x="218" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">1 MPa ≈ 10.2 ksc</text>

    <!-- === QUADRANT 2: OVERHANG NEGATIVE MOMENT === -->
    <rect x="306" y="4" width="290" height="110" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.4"/>
    <rect x="316" y="12" width="24" height="20" rx="5" fill="#ea580c"/>
    <text x="328" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2</text>
    <text x="348" y="26" font-size="10.8" font-weight="700" fill="#9a3412">สลับทิศโมเมนต์คานยื่น (Overhang)</text>

    <!-- Overhanging beam & BMD -->
    <line x1="330" y1="62" x2="562" y2="62" stroke="#0e2240" stroke-width="3.4"/>
    <polygon points="346,64 339,74 353,74" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
    <polygon points="484,64 477,74 491,74" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
    <!-- Tip load P -->
    <line x1="560" y1="36" x2="560" y2="57" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p26-arr-red)"/>
    <text x="572" y="47" font-size="9.5" font-weight="700" fill="#dc2626">P</text>
    <!-- Negative moment triangle on BMD -->
    <polygon points="346,96 484,78 560,96" fill="#fecaca" stroke="#dc2626" stroke-width="1.6"/>
    <line x1="336" y1="96" x2="570" y2="96" stroke="#475569" stroke-width="1"/>
    <text x="484" y="108" text-anchor="middle" font-size="8.8" font-weight="700" fill="#b91c1c">M = −Pa (ดึงบน → โมเมนต์ลบ!)</text>

    <!-- === QUADRANT 3: INTERNAL HINGE COUNT === -->
    <rect x="4" y="122" width="290" height="110" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
    <rect x="14" y="130" width="24" height="20" rx="5" fill="#2563eb"/>
    <text x="26" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3</text>
    <text x="46" y="144" font-size="10.8" font-weight="700" fill="#1e40af">นับ Internal Hinge ผิดในสูตร c</text>

    <!-- 3 members meeting at hinge -->
    <line x1="36" y1="194" x2="94" y2="194" stroke="#0e2240" stroke-width="3.2"/>
    <line x1="94" y1="194" x2="152" y2="194" stroke="#0e2240" stroke-width="3.2"/>
    <line x1="94" y1="194" x2="94" y2="222" stroke="#0e2240" stroke-width="3.2"/>
    <circle cx="94" cy="194" r="5.5" fill="#ffffff" stroke="#ea580c" stroke-width="2.2"/>
    <text x="94" y="178" text-anchor="middle" font-size="8.6" font-weight="700" fill="#475569">เชื่อม n = 3 ชิ้น</text>

    <rect x="164" y="160" width="118" height="26" rx="6" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="223" y="177" text-anchor="middle" font-size="9.6" font-weight="700" fill="#b91c1c">✗ นับ c = 1 (ผิด!)</text>
    <rect x="164" y="194" width="118" height="28" rx="6" fill="#d1fae5" stroke="#6ee7b7"/>
    <text x="223" y="212" text-anchor="middle" font-size="9.6" font-weight="700" fill="#065f46">✓ c = n − 1 = 2</text>

    <!-- === QUADRANT 4: WRONG AXIS I & PIN COF=0 === -->
    <rect x="306" y="122" width="290" height="110" rx="10" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="1.4"/>
    <rect x="316" y="130" width="24" height="20" rx="5" fill="#7c3aed"/>
    <text x="328" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">4</text>
    <text x="348" y="144" font-size="10.8" font-weight="700" fill="#581c87">ใช้แกน I ผิด / ลืม COF = 0 ที่ Pin</text>

    <!-- Rectangular section strong axis -->
    <rect x="334" y="160" width="26" height="54" fill="#ddd6fe" stroke="#581c87" stroke-width="1.6"/>
    <line x1="322" y1="187" x2="372" y2="187" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 2"/>
    <text x="347" y="226" text-anchor="middle" font-size="8.6" font-weight="700" fill="#581c87">Iₓ = bh³/12</text>
    <text x="366" y="180" font-size="8.4" font-weight="700" fill="#581c87">h</text>

    <!-- Pin end COF=0 box -->
    <rect x="408" y="160" width="174" height="60" rx="7" fill="#ffffff" stroke="#d8b4fe"/>
    <text x="495" y="177" text-anchor="middle" font-size="9.4" font-weight="700" fill="#581c87">ปลาย Pin ใน Moment Dist.</text>
    <text x="495" y="194" text-anchor="middle" font-size="9" fill="#334155">ใช้ Modified K = 3EI / L</text>
    <text x="495" y="210" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">ห้ามส่ง COF = 0.5 ไปปลาย Pin!</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'V',
    sectionName: 'วิเคราะห์โครงสร้าง',
    badge: 'วิเคราะห์',
    title: 'กับดักในโจทย์โครงสร้าง',
    subtitle: '4 จุดพลาดยอดฮิตที่ทำให้วิศวกรเสียคะแนนง่ายๆ พร้อมวิธีตรวจทานก่อนฝนคำตอบ',
    pageNum: '26',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:22%;">กับดักที่ออกบ่อย</th>
              <th style="width:37%;">ความผิดพลาดที่มักเกิดขึ้น</th>
              <th style="width:41%;">วิธีป้องกันและเช็กให้ถูก 100%</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. หน่วยไม่ตรงกัน</td>
              <td>แทนค่าโมเมนต์ (ตัน&middot;ม.) คู่กับหน้าตัด (ซม.) หรือปน kN กับ ตัน โดยไม่แปลง</td>
              <td>แปลงทุกค่าเป็น <strong>กก. และ ซม.</strong> (หรือ N และ มม.) ให้ครบตั้งแต่บรรทัดแรก (<span class="math">1 ตัน&middot;ม. = 10<span class="sup">5</span> กก.&middot;ซม.</span>)</td>
            </tr>
            <tr>
              <td class="col-key">2. โมเมนต์คานยื่น</td>
              <td>เผลอให้โมเมนต์เหนือรองรับเป็นบวก หรือสลับฝั่งรับแรงดึงของคานยื่น</td>
              <td>คานยื่นรับแรงกดลงจะ <strong>แอ่นคว่ำ (ดึงด้านบน)</strong> เกิดโมเมนต์ลบตลอดช่วงยื่น เหล็กหลักต้องอยู่บน!</td>
            </tr>
            <tr>
              <td class="col-key">3. นับจุดหมุนภายใน</td>
              <td>เจอ Internal Hinge ที่มี 3–4 ชิ้นส่วนชนกัน แต่ดันใส่ <span class="math">c = 1</span></td>
              <td>ใช้สูตร <strong><span class="math">c = n &minus; 1</span></strong> เสมอ (<span class="math">n</span> = จำนวนชิ้นส่วนที่เชื่อมจุดหมุนนั้น) เช่น 3 ชิ้นได้ <span class="math">c = 2</span></td>
            </tr>
            <tr>
              <td class="col-key">4. แกน I และปลาย Pin</td>
              <td>สลับ <span class="math">b</span> กับ <span class="math">h</span> ใน <span class="math">bh<span class="sup">3</span>/12</span> หรือส่ง Carry-Over ไปที่ปลาย Pin ทั้งที่ใช้ <span class="math">3EI/L</span></td>
              <td>ด้านที่ <strong>ขนานกับแรงดัด</strong> คือ <span class="math">h</span> (ยกกำลัง 3); เมื่อใช้ <span class="math">K = 3EI/L</span> ปลาย Pin มี <strong>COF = 0</strong></td>
            </tr>
            <tr>
              <td class="col-key">5. ลืมตรวจสมดุลรวม</td>
              <td>คำนวณปฏิกิริยาหรือแรงในชิ้นส่วนผิดเครื่องหมายโดยไม่รู้ตัว</td>
              <td>เช็ก <span class="math">&Sigma;F<span class="sub">y</span> = 0</span> และ <span class="math">&Sigma;M</span> รอบจุดรองรับอีกฝั่งหนึ่งก่อนเดินหน้าคำนวณต่อเสมอ</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · เช็กลิสต์ 10 วินาทีก่อนฝนคำตอบทุกข้อ',
      html: '<strong>1) เช็กหน่วย:</strong> 1 ตัน = 1,000 กก. &approx; 9.81 kN, 1 ตัน&middot;ม. = 10<span class="sup">5</span> กก.&middot;ซม. &nbsp;|&nbsp; <strong>2) เช็กเครื่องหมาย:</strong> ดึงล่าง = โมเมนต์บวก (+), ดึงบน = โมเมนต์ลบ (&minus;) &nbsp;|&nbsp; <strong>3) เช็กความสมเหตุสมผล:</strong> โครงสร้างสมมาตรต้องได้ปฏิกิริยาเท่ากันสองข้าง!',
    },
  });
}

/* ============================================================================
   PART VI: ออกแบบคอนกรีตและเหล็ก (pp. 27–28, 30–33)
   ============================================================================ */

function renderPage27() {
  const svg = `
  <svg viewBox="0 0 600 222" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p27-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="214" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <line x1="306" y1="16" x2="306" y2="206" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3"/>

    <!-- === LEFT PANEL: CONCRETE CYLINDER vs CUBE === -->
    <rect x="18" y="14" width="272" height="22" rx="6" fill="#dbeafe"/>
    <text x="154" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">คอนกรีต: ทรงกระบอก (fc′) vs ลูกบาศก์ (fcu)</text>

    <!-- Cylinder 15x30 cm -->
    <ellipse cx="82" cy="144" rx="30" ry="9" fill="#94a3b8" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="52" y="64" width="60" height="80" fill="#cbd5e1" stroke="none"/>
    <line x1="52" y1="64" x2="52" y2="144" stroke="#0e2240" stroke-width="1.5"/>
    <line x1="112" y1="64" x2="112" y2="144" stroke="#0e2240" stroke-width="1.5"/>
    <ellipse cx="82" cy="64" rx="30" ry="9" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.5"/>
    <text x="82" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e2240">fc′</text>
    <text x="82" y="118" text-anchor="middle" font-size="8.6" fill="#334155">Ø15 × 30 ซม.</text>
    <!-- Height dim 30 -->
    <line x1="36" y1="64" x2="36" y2="144" stroke="#475569" stroke-width="1.1" marker-start="url(#p27-arr-navy)" marker-end="url(#p27-arr-navy)"/>
    <text x="26" y="108" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">30</text>
    <text x="82" y="167" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e40af">ทรงกระบอกมาตรฐาน</text>

    <!-- Conversion pill in middle -->
    <rect x="122" y="92" width="58" height="32" rx="7" fill="#fefce8" stroke="#facc15" stroke-width="1.4"/>
    <text x="151" y="105" text-anchor="middle" font-size="8.6" font-weight="700" fill="#854d0e">fc′ ≈</text>
    <text x="151" y="118" text-anchor="middle" font-size="9.6" font-weight="700" fill="#854d0e">0.80 fcu</text>

    <!-- Cube 15x15x15 cm -->
    <polygon points="196,94 252,94 252,148 196,148" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <polygon points="196,94 214,78 270,78 252,94" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.5"/>
    <polygon points="252,94 270,78 270,132 252,148" fill="#94a3b8" stroke="#0e2240" stroke-width="1.5"/>
    <text x="224" y="121" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e2240">fcu</text>
    <text x="224" y="135" text-anchor="middle" font-size="8.2" fill="#1e293b">15×15×15 ซม.</text>
    <text x="232" y="167" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">ลูกบาศก์ (อายุ 28 วัน)</text>

    <!-- Ec note -->
    <rect x="18" y="178" width="272" height="28" rx="7" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="154" y="196" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0e2240">โมดูลัสคอนกรีต: Ec = 15,100√fc′ (หน่วย ksc)</text>

    <!-- === RIGHT PANEL: STEEL REBAR RB vs DB === -->
    <rect x="320" y="14" width="262" height="22" rx="6" fill="#fff7ed"/>
    <text x="451" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">เหล็กเสริม คสล.: RB (กลม) vs DB (ข้ออ้อย)</text>

    <!-- RB Round Bar -->
    <text x="326" y="60" font-size="9.8" font-weight="700" fill="#0e2240">RB · เหล็กเส้นกลม (SR24 · มอก. 20)</text>
    <rect x="326" y="67" width="174" height="16" rx="8" fill="#94a3b8" stroke="#0e2240" stroke-width="1.5"/>
    <line x1="336" y1="72" x2="490" y2="72" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="500" cy="75" rx="5" ry="8" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <text x="514" y="79" font-size="9.4" font-weight="700" fill="#1e40af">fy = 2,400</text>
    <text x="326" y="96" font-size="8.4" fill="#475569">ผิวเรียบ ใช้ทำเหล็กปลอก / เหล็กกันร้าว (RB6, RB9)</text>

    <!-- DB Deformed Bar -->
    <text x="326" y="119" font-size="9.8" font-weight="700" fill="#0e2240">DB · เหล็กข้ออ้อย (SD30 / SD40 / SD50 · มอก. 24)</text>
    <rect x="326" y="126" width="174" height="18" rx="4" fill="#64748b" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Ribs -->
    <path d="M 338 126 L 344 144 M 354 126 L 360 144 M 370 126 L 376 144 M 386 126 L 392 144 M 402 126 L 408 144 M 418 126 L 424 144 M 434 126 L 440 144 M 450 126 L 456 144 M 466 126 L 472 144 M 482 126 L 488 144" stroke="#e2e8f0" stroke-width="2.4"/>
    <ellipse cx="500" cy="135" rx="5" ry="9" fill="#94a3b8" stroke="#0e2240" stroke-width="1.5"/>
    <text x="514" y="139" font-size="9.4" font-weight="700" fill="#dc2626">fy = 3k–5k</text>
    <text x="326" y="157" font-size="8.4" fill="#475569">มีบั้งเพิ่มแรงยึดเกาะคอนกรีต ใช้เป็นเหล็กเสริมหลัก</text>

    <!-- Es note -->
    <rect x="320" y="178" width="262" height="28" rx="7" fill="#ffffff" stroke="#fed7aa"/>
    <text x="451" y="196" text-anchor="middle" font-size="9.8" font-weight="700" fill="#c2410c">โมดูลัสเหล็กทุกชั้น: Es = 2.04 × 10⁶ ksc</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VI',
    sectionName: 'ออกแบบคอนกรีตและเหล็ก',
    badge: 'ออกแบบ',
    title: 'วัสดุ: fc′ fy และชั้นคุณภาพเหล็ก',
    subtitle: 'กำลังประลัยคอนกรีต ชั้นคุณภาพเหล็กเสริม และเหล็กรูปพรรณตามมาตรฐานไทย (มอก. / วสท.)',
    pageNum: '27',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ชนิดวัสดุ / ชั้นคุณภาพ</th>
              <th style="width:28%;">กำลังคราก / กำลังอัด (ksc)</th>
              <th style="width:45%;">คุณสมบัติและการใช้งานตามมาตรฐานไทย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">คอนกรีต (f<span class="sub">c</span>′ ทรงกระบอก)</td>
              <td class="col-formula">210 – 280 ksc</td>
              <td>งานอาคารทั่วไปนิยม <strong>240 ksc</strong> (ลูกบาศก์ 300 ksc) · <span class="math">E<span class="sub">c</span> = 15,100&radic;f<span class="sub">c</span>′</span></td>
            </tr>
            <tr>
              <td class="col-key">เหล็กเส้นกลม RB · SR24</td>
              <td class="col-formula">f<span class="sub">y</span> = 2,400 ksc</td>
              <td>ขนาด 6, 9 มม. ใช้ทำเหล็กปลอกคาน–เสา และเหล็กกันร้าวพื้น (มอก. 20)</td>
            </tr>
            <tr>
              <td class="col-key">เหล็กข้ออ้อย DB · SD30</td>
              <td class="col-formula">f<span class="sub">y</span> = 3,000 ksc</td>
              <td>เหล็กเสริมหลักงานอาคารขนาดเล็ก–กลาง (มอก. 24)</td>
            </tr>
            <tr>
              <td class="col-key">เหล็กข้ออ้อย DB · SD40</td>
              <td class="col-formula">f<span class="sub">y</span> = 4,000 ksc</td>
              <td><strong>นิยมใช้มากที่สุด</strong> ในคาน เสา พื้น ฐานราก อาคารยุคใหม่</td>
            </tr>
            <tr>
              <td class="col-key">เหล็กข้ออ้อย DB · SD50</td>
              <td class="col-formula">f<span class="sub">y</span> = 5,000 ksc</td>
              <td>งานอาคารสูง สะพาน โครงสร้างรับน้ำหนักมาก ลดความแออัดเหล็ก</td>
            </tr>
            <tr>
              <td class="col-key">เหล็กรูปพรรณ · SS400</td>
              <td class="col-formula">F<span class="sub">y</span> = 2,400, F<span class="sub">u</span> = 4,000</td>
              <td>เหล็กโครงสร้างทั่วไป (H-Beam, เหล็กกล่อง, แผ่นเหล็ก · มอก. 1227)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">แปลงหน่วย ksc กับ MPa (SI)</div>
          <p><strong>1 MPa = 1 N/mm<span class="sup">2</span> &approx; 10.2 ksc</strong> (เช่น f<span class="sub">c</span>′ = 24 MPa &approx; 245 ksc, SD40 = 392 MPa &approx; 4,000 ksc)</p>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">กำลังดึงแตกคอนกรีต (Modulus of Rupture)</div>
          <p><span class="math">f<span class="sub">r</span> = 2.0&radic;f<span class="sub">c</span>′</span> (ksc) รับแรงดึงได้เพียง ~10% ของแรงอัด จึงต้องเสริมเหล็กดึงทุกจุดที่เกิดแรงดึง</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · 3 ตัวเลขที่ต้องระวังก่อนเข้าสูตร SDM',
      html: '<strong>1)</strong> หากโจทย์ให้กำลังลูกบาศก์ (f<span class="sub">cu</span> = 300 ksc) ต้องแปลงเป็นทรงกระบอกก่อน: <strong>f<span class="sub">c</span>′ &approx; 0.80 f<span class="sub">cu</span> = 240 ksc</strong> &nbsp;|&nbsp; <strong>2)</strong> ค่า <strong>E<span class="sub">s</span> = 2.04 &times; 10<span class="sup">6</span> ksc</strong> เท่ากันทุกเกรดเหล็ก (SR24–SD50–SS400) &nbsp;|&nbsp; <strong>3)</strong> ค่า E<span class="sub">c</span> ใช้สูตร 15,100&radic;f<span class="sub">c</span>′ (หน่วย ksc)',
    },
  });
}

function renderPage28() {
  const svg = `
  <svg viewBox="0 0 600 236" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p28-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p28-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p28-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- === LEFT: WSD === -->
    <rect x="4" y="4" width="290" height="228" rx="12" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.5"/>
    <rect x="18" y="13" width="262" height="24" rx="7" fill="#dbeafe"/>
    <text x="149" y="29" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e40af">WSD · วิธีหน่วยแรงใช้งาน (ยืดหยุ่น)</text>

    <!-- WSD Beam section -->
    <rect x="26" y="54" width="64" height="122" rx="2" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <rect x="27" y="55" width="62" height="44" fill="#dbeafe"/>
    <circle cx="42" cy="158" r="5" fill="#dc2626"/>
    <circle cx="58" cy="158" r="5" fill="#dc2626"/>
    <circle cx="74" cy="158" r="5" fill="#dc2626"/>
    <line x1="22" y1="99" x2="274" y2="99" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
    <text x="114" y="95" font-size="8.4" font-weight="700" fill="#475569">N.A.</text>

    <!-- WSD Triangular Stress Block -->
    <line x1="146" y1="54" x2="146" y2="176" stroke="#0e2240" stroke-width="1.5"/>
    <polygon points="146,54 216,54 146,99" fill="#93c5fd" stroke="#2563eb" stroke-width="1.6"/>
    <text x="182" y="48" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">fc = 0.45 fc′</text>
    <!-- kd dimension -->
    <line x1="134" y1="54" x2="134" y2="99" stroke="#1e40af" stroke-width="1.1" marker-start="url(#p28-arr-navy)" marker-end="url(#p28-arr-navy)"/>
    <text x="124" y="80" text-anchor="middle" font-size="9.2" font-style="italic" font-weight="700" fill="#1e40af">kd</text>

    <!-- Force C (at kd/3 = 54+15=69) and T (at 158) -->
    <line x1="258" y1="69" x2="200" y2="69" stroke="#2563eb" stroke-width="2.4" marker-end="url(#p28-arr-blue)"/>
    <text x="244" y="63" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">C</text>
    <line x1="146" y1="158" x2="250" y2="158" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p28-arr-red)"/>
    <text x="234" y="150" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">T = Asfs</text>

    <!-- Lever arm jd -->
    <line x1="264" y1="69" x2="264" y2="158" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p28-arr-navy)" marker-end="url(#p28-arr-navy)"/>
    <text x="276" y="118" text-anchor="middle" font-size="9.2" font-style="italic" font-weight="700" fill="#0e2240">jd</text>

    <!-- Bottom WSD summary pill -->
    <rect x="18" y="188" width="262" height="34" rx="7" fill="#eff6ff" stroke="#bfdbfe"/>
    <text x="149" y="202" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e40af">น้ำหนักใช้งานจริง: D + L</text>
    <text x="149" y="216" text-anchor="middle" font-size="8.6" fill="#334155">ใช้ Modular Ratio n = Es / Ec · บล็อกสามเหลี่ยม</text>

    <!-- === RIGHT: SDM === -->
    <rect x="306" y="4" width="290" height="228" rx="12" fill="#f8fafc" stroke="#fdba74" stroke-width="1.5"/>
    <rect x="320" y="13" width="262" height="24" rx="7" fill="#fff7ed"/>
    <text x="451" y="29" text-anchor="middle" font-size="11.2" font-weight="700" fill="#c2410c">SDM · วิธีหน่วยแรงประลัย (Whitney)</text>

    <!-- SDM Beam section -->
    <rect x="328" y="54" width="64" height="122" rx="2" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <rect x="329" y="55" width="62" height="44" fill="#ffedd5"/>
    <circle cx="344" cy="158" r="5" fill="#dc2626"/>
    <circle cx="360" cy="158" r="5" fill="#dc2626"/>
    <circle cx="376" cy="158" r="5" fill="#dc2626"/>
    <line x1="324" y1="99" x2="576" y2="99" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
    <text x="416" y="95" font-size="8.4" font-weight="700" fill="#475569">N.A.</text>

    <!-- SDM Rectangular Whitney Block -->
    <line x1="448" y1="54" x2="448" y2="176" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="448" y="54" width="68" height="36" fill="#fdba74" stroke="#ea580c" stroke-width="1.6"/>
    <text x="482" y="48" text-anchor="middle" font-size="9.6" font-weight="700" fill="#c2410c">0.85 fc′</text>
    <!-- a dimension -->
    <line x1="436" y1="54" x2="436" y2="90" stroke="#c2410c" stroke-width="1.1" marker-start="url(#p28-arr-navy)" marker-end="url(#p28-arr-navy)"/>
    <text x="427" y="75" text-anchor="middle" font-size="9.6" font-style="italic" font-weight="700" fill="#c2410c">a</text>

    <!-- Force C (at a/2 = 72) and T (at 158) -->
    <line x1="560" y1="72" x2="520" y2="72" stroke="#2563eb" stroke-width="2.4" marker-end="url(#p28-arr-blue)"/>
    <text x="548" y="65" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">C</text>
    <line x1="448" y1="158" x2="552" y2="158" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p28-arr-red)"/>
    <text x="536" y="150" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">T = Asfy</text>

    <!-- Lever arm d - a/2 -->
    <line x1="566" y1="72" x2="566" y2="158" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p28-arr-navy)" marker-end="url(#p28-arr-navy)"/>
    <rect x="536" y="106" width="52" height="17" rx="3" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="562" y="118" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">d − a/2</text>

    <!-- Bottom SDM summary pill -->
    <rect x="320" y="188" width="262" height="34" rx="7" fill="#fff7ed" stroke="#fed7aa"/>
    <text x="451" y="202" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">น้ำหนักประลัย: 1.4D + 1.7L (วสท.)</text>
    <text x="451" y="216" text-anchor="middle" font-size="8.6" fill="#334155">คูณตัวลดกำลัง φ · สี่เหลี่ยม Whitney (a = β₁c)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VI',
    sectionName: 'ออกแบบคอนกรีตและเหล็ก',
    badge: 'ออกแบบ',
    title: 'WSD กับ SDM',
    subtitle: 'เปรียบเทียบวิธีหน่วยแรงใช้งาน (Working Stress) กับวิธีหน่วยแรงประลัย (Strength Design)',
    pageNum: '28',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อเปรียบเทียบ</th>
              <th style="width:37%;">วิธีหน่วยแรงใช้งาน (WSD)</th>
              <th style="width:39%;">วิธีหน่วยแรงประลัย (SDM · นิยมปัจจุบัน)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">น้ำหนักบรรทุกออกแบบ</td>
              <td>น้ำหนักใช้งานจริง (Unfactored): <span class="math">D + L</span></td>
              <td>คูณตัวประกอบเพิ่ม (Factored): <span class="math">1.4D + 1.7L</span> (วสท.)</td>
            </tr>
            <tr>
              <td class="col-key">รูปทรงหน่วยแรงคอนกรีต</td>
              <td><strong>สามเหลี่ยมเชิงเส้น</strong> ยอมให้ <span class="math">f<span class="sub">c</span> = 0.45f<span class="sub">c</span>′</span></td>
              <td><strong>สี่เหลี่ยม Whitney</strong> คงที่ <span class="math">0.85f<span class="sub">c</span>′</span> ลึก <span class="math">a = &beta;<span class="sub">1</span>c</span></td>
            </tr>
            <tr>
              <td class="col-key">หลักการความปลอดภัย</td>
              <td>ลดหน่วยแรงวัสดุที่ยอมให้เป็นค่าเดียว (F.S.)</td>
              <td>แยก 2 ฝั่ง: เพิ่มน้ำหนัก (Load Factor) + ลดกำลัง (<span class="math">&phi;</span>)</td>
            </tr>
            <tr>
              <td class="col-key">การคำนวณหน้าตัด</td>
              <td>แปลงหน้าตัดด้วย <span class="math">n = E<span class="sub">s</span>/E<span class="sub">c</span></span>, แขน <span class="math">jd = d &minus; kd/3</span></td>
              <td>ไม่ต้องใช้ <span class="math">n</span>, จับสมดุล <span class="math">C = T</span>, แขน <span class="math">d &minus; a/2</span></td>
            </tr>
            <tr>
              <td class="col-key">จุดเด่น / การใช้งาน</td>
              <td>เหมาะเช็กการแตกร้าวและโก่งตัวที่สภาพใช้งาน</td>
              <td>ประหยัดกว่า สะท้อนพฤติกรรมใกล้วิบัติได้แม่นยำกว่า</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="three-cards">
        <div class="mini-card blue">
          <div class="mini-card-title">&phi; ดัด = 0.90</div>
          <p>คานและพื้นรับแรงดัด (วิบัติแบบเหนียว เตือนภัยก่อนพัง)</p>
        </div>
        <div class="mini-card peach">
          <div class="mini-card-title">&phi; เฉือน/บิด = 0.85</div>
          <p>แรงเฉือนในคาน เฉือนทะลุฐานราก และแรงบิด</p>
        </div>
        <div class="mini-card purple">
          <div class="mini-card-title">&phi; เสา = 0.70 / 0.75</div>
          <p><strong>เสาปลอกเดี่ยว 0.70</strong> (เปราะสุด) · <strong>เสาปลอกเกลียว 0.75</strong></p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ทำไมค่า φ ของเสาจึงน้อยกว่าคาน?',
      html: 'การวิบัติของคานออกแบบให้เหล็กครากก่อน (เหนียว มีรอยร้าวเตือน) จึงใช้ <strong>&phi; = 0.90</strong> ส่วนเสารับแรงอัดคอนกรีตเป็นหลักซึ่งแตกหักฉับพลันและส่งผลต่อโครงสร้างทั้งอาคาร จึงต้องลดกำลังมากสุด (<strong>ปลอกเดี่ยว 0.70, ปลอกเกลียว 0.75</strong> — เกลียวโอบรัดแกนคอนกรีตได้ดีกว่าจึงสูงกว่า 0.05)',
    },
  });
}

function renderPage30() {
  const svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p30-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p30-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="224" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <line x1="442" y1="16" x2="442" y2="214" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3"/>

    <!-- === LEFT: BEAM ELEVATION WITH 45° SHEAR CRACKS & STIRRUPS === -->
    <text x="224" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">รูปตัดตามยาวคาน คสล. : รอยร้าวเฉือน 45° และระยะเหล็กปลอก (s)</text>

    <!-- Support Column (left) -->
    <rect x="26" y="44" width="46" height="168" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.6"/>
    <text x="49" y="180" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">เสา</text>

    <!-- Concrete Beam -->
    <rect x="72" y="54" width="352" height="106" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.8"/>

    <!-- Top & Bottom longitudinal rebars -->
    <line x1="56" y1="68" x2="420" y2="68" stroke="#64748b" stroke-width="2.6"/>
    <line x1="56" y1="144" x2="420" y2="144" stroke="#991b1b" stroke-width="3.4"/>

    <!-- Vertical Closed Stirrups (blue) spaced at s near support, wider towards midspan -->
    <line x1="88" y1="66" x2="88" y2="146" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="116" y1="66" x2="116" y2="146" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="144" y1="66" x2="144" y2="146" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="172" y1="66" x2="172" y2="146" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="200" y1="66" x2="200" y2="146" stroke="#2563eb" stroke-width="2.4"/>
    <line x1="234" y1="66" x2="234" y2="146" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="274" y1="66" x2="274" y2="146" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="322" y1="66" x2="322" y2="146" stroke="#2563eb" stroke-width="2"/>
    <line x1="378" y1="66" x2="378" y2="146" stroke="#2563eb" stroke-width="2"/>

    <!-- Critical Section at distance d from face of support (x = 72 + 90 = 162) -->
    <line x1="162" y1="36" x2="162" y2="196" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="5 3"/>
    <rect x="167" y="34" width="112" height="17" rx="4" fill="#fff7ed" stroke="#fdba74"/>
    <text x="223" y="46" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">หน้าตัดวิกฤต (ระยะ d)</text>

    <!-- 45° Diagonal Tension Shear Cracks (red) -->
    <path d="M 96 158 L 114 138 L 128 126 L 146 105 L 166 86 L 182 72" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 134 158 L 154 136 L 172 120 L 194 98 L 212 82" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
    <rect x="206" y="100" width="114" height="30" rx="6" fill="rgba(254,242,242,0.95)" stroke="#fca5a5"/>
    <text x="263" y="113" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b91c1c">รอยร้าวเฉือนเอียง 45°</text>
    <text x="263" y="125" text-anchor="middle" font-size="8.2" fill="#991b1b">(Diagonal Tension Crack)</text>

    <!-- Dimension d from face of column -->
    <line x1="74" y1="184" x2="160" y2="184" stroke="#0e2240" stroke-width="1.3" marker-start="url(#p30-arr-navy)" marker-end="url(#p30-arr-navy)"/>
    <text x="117" y="179" text-anchor="middle" font-size="10.2" font-style="italic" font-weight="700" fill="#0e2240">d</text>
    <text x="117" y="200" text-anchor="middle" font-size="8.5" font-weight="600" fill="#475569">วัดจากขอบเสา</text>

    <!-- Spacing s dimension -->
    <line x1="172" y1="184" x2="200" y2="184" stroke="#2563eb" stroke-width="1.3" marker-start="url(#p30-arr-blue)" marker-end="url(#p30-arr-blue)"/>
    <text x="186" y="178" text-anchor="middle" font-size="10.2" font-style="italic" font-weight="700" fill="#1d4ed8">s</text>
    <text x="285" y="192" text-anchor="middle" font-size="8.8" font-weight="600" fill="#1d4ed8">เหล็กปลอกถี่ใกล้รองรับ &rarr; ห่างกลางคาน</text>

    <!-- === RIGHT: STIRRUP CROSS-SECTION === -->
    <text x="520" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">เหล็กปลอกปิด 2 ขา</text>
    <rect x="478" y="48" width="84" height="118" rx="2" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Closed stirrup with 135° hook -->
    <rect x="490" y="60" width="60" height="94" rx="5" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="494" y1="64" x2="504" y2="74" stroke="#2563eb" stroke-width="2.2"/>
    <circle cx="496" cy="66" r="3.5" fill="#64748b"/>
    <circle cx="544" cy="66" r="3.5" fill="#64748b"/>
    <circle cx="498" cy="146" r="5" fill="#dc2626"/>
    <circle cx="520" cy="146" r="5" fill="#dc2626"/>
    <circle cx="542" cy="146" r="5" fill="#dc2626"/>
    <!-- bw & d labels -->
    <line x1="478" y1="178" x2="562" y2="178" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p30-arr-navy)" marker-end="url(#p30-arr-navy)"/>
    <text x="520" y="191" text-anchor="middle" font-size="9.6" font-style="italic" font-weight="700" fill="#0e2240">b<tspan dy="2" font-size="7.2">w</tspan></text>
    <rect x="456" y="198" width="128" height="22" rx="5" fill="#dbeafe"/>
    <text x="520" y="213" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">Aᵥ = 2 × พื้นที่ 1 เส้น</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VI',
    sectionName: 'ออกแบบคอนกรีตและเหล็ก',
    badge: 'ออกแบบ',
    title: 'แรงเฉือนและเหล็กปลอก',
    subtitle: 'ออกแบบต้านทานแรงเฉือนทแยงมุมด้วยวิธี SDM (วสท.) และเกณฑ์คุมระยะเรียงเหล็กปลอก',
    pageNum: '30',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">รายการออกแบบเฉือน</th>
              <th style="width:35%;">สูตรหลัก (หน่วย ksc, ซม.)</th>
              <th style="width:38%;">เงื่อนไขและข้อกำหนด (วสท.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">เงื่อนไขกำลังต้านทาน</td>
              <td class="col-formula">V<span class="sub">u</span> &le; &phi;(V<span class="sub">c</span> + V<span class="sub">s</span>)</td>
              <td><strong>&phi; = 0.85</strong> · ตรวจค่า <span class="math">V<span class="sub">u</span></span> ที่ระยะ <strong>d</strong> จากขอบเสา</td>
            </tr>
            <tr>
              <td class="col-key">กำลังเฉือนคอนกรีต (V<span class="sub">c</span>)</td>
              <td class="col-formula">V<span class="sub">c</span> = 0.53&radic;f<span class="sub">c</span>′ &middot; b<span class="sub">w</span>d</td>
              <td>ถ้า <span class="math">V<span class="sub">u</span> &le; 0.5&phi;V<span class="sub">c</span></span> ไม่บังคับปลอก (ปกติยังใส่ยึดเหล็ก)</td>
            </tr>
            <tr>
              <td class="col-key">กำลังเหล็กปลอก (V<span class="sub">s</span>)</td>
              <td class="col-formula">V<span class="sub">s</span> = A<span class="sub">v</span> f<span class="sub">y</span> d &divide; s</td>
              <td>ปลอกปิด 2 ขา: RB6 <span class="math">A<span class="sub">v</span>=0.565</span>, RB9 <span class="math">A<span class="sub">v</span>=1.27</span> ซม.<span class="sup">2</span></td>
            </tr>
            <tr>
              <td class="col-key">ระยะเรียงสูงสุด (s<span class="sub">max</span>)</td>
              <td class="col-formula">s<span class="sub">max</span> = min(d/2, 60 ซม.)</td>
              <td>ถ้า <span class="math">V<span class="sub">s</span> &gt; 1.06&radic;f<span class="sub">c</span>′b<span class="sub">w</span>d</span> ลดเหลือ <strong>min(d/4, 30 ซม.)</strong></td>
            </tr>
            <tr>
              <td class="col-key">ขีดจำกัดหน้าตัดคาน</td>
              <td class="col-formula">V<span class="sub">s,max</span> = 2.12&radic;f<span class="sub">c</span>′ &middot; b<span class="sub">w</span>d</td>
              <td>หากต้องการ <span class="math">V<span class="sub">s</span></span> เกินนี้ <strong>ต้องขยายขนาดคาน</strong> (กันคอนกรีตอัดแตก)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">เหล็กปลอกขั้นต่ำ (เมื่อ V<span class="sub">u</span> &gt; 0.5&phi;V<span class="sub">c</span>)</div>
          <p><span class="math">A<span class="sub">v,min</span> = 3.5 b<span class="sub">w</span>s / f<span class="sub">y</span></span> (ksc) หรือจำระยะห่างสูงสุดจากขั้นต่ำคือ <span class="math">s &le; A<span class="sub">v</span>f<span class="sub">y</span> / (3.5b<span class="sub">w</span>)</span></p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">ข้อควรระวังในการสอบ</div>
          <p>ห้ามลืมหาร <strong>&phi; = 0.85</strong> ก่อนลบ <span class="math">V<span class="sub">c</span></span>! สูตรหาแรงที่ปลอกต้องรับคือ <strong><span class="math">V<span class="sub">s</span> = (V<span class="sub">u</span>/&phi;) &minus; V<span class="sub">c</span></span></strong></p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณระยะเรียงเหล็กปลอก (s)',
      html: 'คาน b<span class="sub">w</span> = 25 ซม., d = 45 ซม., f<span class="sub">c</span>′ = 240 ksc, V<span class="sub">u</span> = 14,000 กก. ใช้ปลอก RB6 (SR24: f<span class="sub">y</span> = 2,400, A<span class="sub">v</span> = 0.565 ซม.<span class="sup">2</span>)<br/>ได้ <strong>V<span class="sub">c</span> = 0.53&radic;240(25)(45) = 9,237 กก.</strong> &rarr; <strong>V<span class="sub">s</span> = 14,000/0.85 &minus; 9,237 = 7,234 กก.</strong> &rarr; <strong>s = (0.565&times;2,400&times;45)/7,234 = 8.4 ซม.</strong> (ใช้ @7.5 ซม.)',
    },
  });
}

function renderPage31() {
  const svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p31-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p31-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="224" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <line x1="322" y1="16" x2="322" y2="214" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3"/>

    <!-- === LEFT PANEL: ONE-WAY vs TWO-WAY SLAB === -->
    <rect x="18" y="14" width="288" height="22" rx="6" fill="#dbeafe"/>
    <text x="162" y="29" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e40af">พื้นทางเดียว (One-Way) vs พื้นสองทาง (Two-Way)</text>

    <!-- One-Way Slab (S/L < 0.5) -->
    <text x="162" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">พื้นทางเดียว: S / L &lt; 0.5 (ถ่ายน้ำหนักทิศสั้น S เท่านั้น)</text>
    <rect x="38" y="58" width="248" height="52" fill="#eff6ff" stroke="#0e2240" stroke-width="2.2"/>
    <!-- Load arrows across short span S -->
    <line x1="88" y1="64" x2="88" y2="104" stroke="#2563eb" stroke-width="2" marker-start="url(#p31-arr-blue)" marker-end="url(#p31-arr-blue)"/>
    <line x1="162" y1="64" x2="162" y2="104" stroke="#2563eb" stroke-width="2" marker-start="url(#p31-arr-blue)" marker-end="url(#p31-arr-blue)"/>
    <line x1="236" y1="64" x2="236" y2="104" stroke="#2563eb" stroke-width="2" marker-start="url(#p31-arr-blue)" marker-end="url(#p31-arr-blue)"/>
    <text x="27" y="88" text-anchor="middle" font-size="10.5" font-style="italic" font-weight="700" fill="#1e40af">S</text>
    <text x="298" y="88" text-anchor="middle" font-size="8.4" font-weight="700" fill="#2563eb">เหล็กหลัก</text>
    <text x="162" y="122" text-anchor="middle" font-size="9.2" font-style="italic" font-weight="700" fill="#475569">L (ยาว &gt; 2S · ใส่เหล็กกันร้าวตามยาว)</text>

    <!-- Two-Way Slab (S/L >= 0.5) -->
    <text x="162" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">พื้นสองทาง: S / L &ge; 0.5 (ถ่ายลงคานทั้ง 4 ด้าน)</text>
    <rect x="78" y="147" width="168" height="66" fill="#fff7ed" stroke="#0e2240" stroke-width="2.2"/>
    <!-- 45° tributary lines -->
    <line x1="78" y1="147" x2="111" y2="180" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="78" y1="213" x2="111" y2="180" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="246" y1="147" x2="213" y2="180" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="246" y1="213" x2="213" y2="180" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="111" y1="180" x2="213" y2="180" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 2"/>
    <!-- 2-way bidirectional arrows -->
    <line x1="162" y1="154" x2="162" y2="206" stroke="#ea580c" stroke-width="2" marker-start="url(#p31-arr-orange)" marker-end="url(#p31-arr-orange)"/>
    <line x1="126" y1="180" x2="198" y2="180" stroke="#ea580c" stroke-width="2" marker-start="url(#p31-arr-orange)" marker-end="url(#p31-arr-orange)"/>
    <text x="66" y="184" text-anchor="middle" font-size="10.5" font-style="italic" font-weight="700" fill="#c2410c">S</text>
    <text x="259" y="184" text-anchor="middle" font-size="9.5" font-style="italic" font-weight="700" fill="#c2410c">L</text>

    <!-- === RIGHT PANEL: TIED COLUMN CROSS SECTION === -->
    <rect x="336" y="14" width="246" height="22" rx="6" fill="#ecfdf5"/>
    <text x="459" y="29" text-anchor="middle" font-size="10.8" font-weight="700" fill="#065f46">หน้าตัดเสาปลอกเดี่ยว (Tied Column)</text>

    <!-- Square Column section -->
    <rect x="394" y="48" width="130" height="114" rx="4" fill="#e2e8f0" stroke="#0e2240" stroke-width="2"/>
    <!-- Tie stirrup -->
    <rect x="410" y="64" width="98" height="82" rx="6" fill="none" stroke="#2563eb" stroke-width="2.4"/>
    <!-- 135° hook -->
    <line x1="414" y1="68" x2="424" y2="78" stroke="#2563eb" stroke-width="2.2"/>
    <!-- 8 main vertical bars (Ast) -->
    <circle cx="418" cy="72" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="459" cy="72" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="500" cy="72" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="418" cy="105" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="500" cy="105" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="418" cy="138" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="459" cy="138" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="500" cy="138" r="5.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>

    <!-- Center Ag label -->
    <rect x="433" y="94" width="52" height="22" rx="4" fill="rgba(255,255,255,0.92)"/>
    <text x="459" y="109" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">A<tspan dy="2" font-size="7.5">g</tspan></text>

    <!-- Callout labels around column -->
    <text x="364" y="80" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">เหล็กยืน</text>
    <text x="364" y="92" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">(Aₛₜ)</text>
    <text x="556" y="108" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">เหล็กปลอก</text>
    <text x="556" y="120" text-anchor="middle" font-size="8.4" fill="#475569">กันโก่งเดาะ</text>

    <!-- Ratio & min bars badges -->
    <rect x="336" y="172" width="246" height="44" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.3"/>
    <text x="459" y="189" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">เหล็กยืนเสา: 1% ≤ ρg (= Ast / Ag) ≤ 8%</text>
    <text x="459" y="206" text-anchor="middle" font-size="8.8" fill="#334155">ปลอกเดี่ยว ≥ 4 เส้น (φ=0.70) · ปลอกเกลียว ≥ 6 เส้น (φ=0.75)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VI',
    sectionName: 'ออกแบบคอนกรีตและเหล็ก',
    badge: 'ออกแบบ',
    title: 'พื้น เสา และเหล็กยืน',
    subtitle: 'เกณฑ์แยกพื้นทางเดียว–สองทาง อัตราส่วนเหล็กยืน และกำลังรับแรงอัดเสาสั้นตามมาตรฐาน วสท.',
    pageNum: '31',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">องค์อาคาร / รายการ</th>
              <th style="width:36%;">สูตร / เกณฑ์หลัก (วสท.)</th>
              <th style="width:40%;">รายละเอียดที่ออกสอบบ่อย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">พื้นทางเดียว (S/L &lt; 0.5)</td>
              <td class="col-formula">h<span class="sub">min</span> = S/20 (ช่วงเดี่ยว)</td>
              <td>ต่อเนื่อง 1 ด้าน <span class="math">S/24</span>, ต่อเนื่อง 2 ด้าน <span class="math">S/28</span>, ยื่น <span class="math">S/10</span></td>
            </tr>
            <tr>
              <td class="col-key">พื้นสองทาง (S/L &ge; 0.5)</td>
              <td class="col-formula">h<span class="sub">min</span> &ge; เส้นรอบรูป &divide; 180</td>
              <td>ความหนาไม่น้อยกว่า 9–10 ซม. เสริมเหล็กหลักทั้งสองแกน</td>
            </tr>
            <tr>
              <td class="col-key">เหล็กกันร้าวพื้น (Temp)</td>
              <td class="col-formula">SR24: 0.0025bh · SD40: 0.0018bh</td>
              <td>SD30 ใช้ <span class="math">0.0020bh</span> · ระยะห่างไม่เกิน <span class="math">min(5h, 45 ซม.)</span></td>
            </tr>
            <tr>
              <td class="col-key">อัตราส่วนเหล็กยืนเสา</td>
              <td class="col-formula">1% &le; &rho;<span class="sub">g</span> &le; 8%</td>
              <td>ปลอกเดี่ยว &ge; 4 เส้น · ปลอกเกลียว &ge; 6 เส้น (ในงานจริงนิยม &le; 4%)</td>
            </tr>
            <tr>
              <td class="col-key">ระยะเหล็กปลอกเสาเดี่ยว</td>
              <td class="col-formula">min(16d<span class="sub">b</span>, 48d<span class="sub">t</span>, ด้านแคบเสา)</td>
              <td><span class="math">d<span class="sub">b</span></span> = ขนาดเหล็กยืน, <span class="math">d<span class="sub">t</span></span> = ขนาดเหล็กปลอก (กันเหล็กยืนโก่ง)</td>
            </tr>
            <tr>
              <td class="col-key">กำลังเสาสั้นรับแรงอัด</td>
              <td class="col-formula">&phi;P<span class="sub">n</span> = 0.80&phi;[0.85f<span class="sub">c</span>′(A<span class="sub">g</span>&minus;A<span class="sub">st</span>)+f<span class="sub">y</span>A<span class="sub">st</span>]</td>
              <td>ปลอกเดี่ยว: <strong>0.80, &phi;=0.70</strong> · ปลอกเกลียว: <strong>0.85, &phi;=0.75</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคิดกำลังรับแรงอัดเสาปลอกเดี่ยว (SDM)',
      html: 'เสา 30 &times; 30 ซม. (A<span class="sub">g</span> = 900 ซม.<span class="sup">2</span>), f<span class="sub">c</span>′ = 240 ksc, เสริม 4-DB20 (SD40: A<span class="sub">st</span> = 4 &times; 3.14 = 12.56 ซม.<span class="sup">2</span>)<br/>เช็ก &rho;<span class="sub">g</span> = 12.56/900 = <strong>1.40%</strong> (ผ่าน 1–8%) &rarr; <strong>&phi;P<span class="sub">n</span> = 0.80(0.70)[0.85(240)(900&minus;12.56) + 4,000(12.56)] = 129.5 ตัน</strong>',
    },
  });
}

function renderPage32() {
  const svg = `
  <svg viewBox="0 0 600 238" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p32-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p32-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <line x1="298" y1="16" x2="298" y2="220" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3"/>

    <!-- === LEFT: PLAN VIEW (แปลนฐานราก) === -->
    <text x="150" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">1. แปลนฐานราก: แนววิกฤตเฉือน 2 แบบ</text>

    <!-- Footing square B x L -->
    <rect x="58" y="40" width="184" height="148" rx="3" fill="#f1f5f9" stroke="#0e2240" stroke-width="2"/>
    <!-- Punching shear perimeter (red dashed) at d/2 around column -->
    <rect x="108" y="72" width="84" height="84" fill="#fee2e2" fill-opacity="0.45" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 3"/>
    <!-- Column in center -->
    <rect x="130" y="94" width="40" height="40" fill="#94a3b8" stroke="#0e2240" stroke-width="1.8"/>
    <text x="150" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">เสา</text>

    <!-- One-way / Beam shear line (blue dashed) at distance d from column face -->
    <line x1="210" y1="40" x2="210" y2="188" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="6 3"/>

    <!-- Distance labels d/2 and d -->
    <line x1="170" y1="114" x2="192" y2="114" stroke="#dc2626" stroke-width="1.2"/>
    <text x="181" y="109" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">d/2</text>
    <line x1="170" y1="168" x2="210" y2="168" stroke="#2563eb" stroke-width="1.2" marker-start="url(#p32-arr-navy)" marker-end="url(#p32-arr-navy)"/>
    <text x="190" y="164" text-anchor="middle" font-size="9.2" font-style="italic" font-weight="700" fill="#1d4ed8">d</text>

    <!-- Dimension B & L -->
    <text x="45" y="118" text-anchor="middle" font-size="10.2" font-style="italic" font-weight="700" fill="#0e2240">B</text>
    <text x="150" y="201" text-anchor="middle" font-size="10.2" font-style="italic" font-weight="700" fill="#0e2240">L</text>

    <!-- Legend pills below plan -->
    <rect x="16" y="207" width="130" height="20" rx="5" fill="#dbeafe"/>
    <text x="81" y="220" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1e40af">--- เฉือนทางเดียว (ระยะ d)</text>
    <rect x="152" y="207" width="136" height="20" rx="5" fill="#fee2e2"/>
    <text x="220" y="220" text-anchor="middle" font-size="8.4" font-weight="700" fill="#b91c1c">--- เฉือนทะลุ b₀ (ระยะ d/2)</text>

    <!-- === RIGHT: ELEVATION VIEW (รูปตัดฐานราก) === -->
    <text x="450" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">2. รูปตัดฐานราก: แรงดันดินและระยะหุ้ม</text>

    <!-- Column load Pu -->
    <line x1="450" y1="32" x2="450" y2="56" stroke="#dc2626" stroke-width="2.8" marker-end="url(#p32-arr-navy)"/>
    <text x="476" y="47" font-size="10.5" font-weight="700" fill="#dc2626">Pᵤ</text>

    <!-- Column stub -->
    <rect x="424" y="58" width="52" height="52" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Footing pad -->
    <rect x="330" y="110" width="240" height="62" rx="2" fill="#e2e8f0" stroke="#0e2240" stroke-width="2"/>

    <!-- Punching shear cone lines (45° red dashed) -->
    <line x1="424" y1="110" x2="376" y2="156" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="476" y1="110" x2="524" y2="156" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="372" y="128" font-size="8.2" font-weight="700" fill="#b91c1c">45° ทะลุ</text>

    <!-- Bottom steel mat -->
    <line x1="340" y1="156" x2="560" y2="156" stroke="#1e40af" stroke-width="3"/>
    <circle cx="352" cy="152" r="2.6" fill="#dc2626"/>
    <circle cx="378" cy="152" r="2.6" fill="#dc2626"/>
    <circle cx="404" cy="152" r="2.6" fill="#dc2626"/>
    <circle cx="430" cy="152" r="2.6" fill="#dc2626"/>
    <circle cx="456" cy="152" r="2.6" fill="#dc2626"/>
    <circle cx="482" cy="152" r="2.6" fill="#dc2626"/>
    <circle cx="508" cy="152" r="2.6" fill="#dc2626"/>
    <circle cx="534" cy="152" r="2.6" fill="#dc2626"/>

    <!-- Dimension d and cover 7.5 cm -->
    <line x1="578" y1="110" x2="578" y2="156" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p32-arr-navy)" marker-end="url(#p32-arr-navy)"/>
    <text x="588" y="137" text-anchor="middle" font-size="10" font-style="italic" font-weight="700" fill="#0e2240">d</text>
    <rect x="498" y="176" width="90" height="17" rx="4" fill="#fefce8" stroke="#fde047"/>
    <text x="543" y="188" text-anchor="middle" font-size="8.4" font-weight="700" fill="#854d0e">หุ้มดิน ≥ 7.5 ซม.</text>

    <!-- Upward soil bearing pressure qu arrows -->
    <line x1="350" y1="208" x2="350" y2="177" stroke="#059669" stroke-width="2" marker-end="url(#p32-arr-green)"/>
    <line x1="390" y1="208" x2="390" y2="177" stroke="#059669" stroke-width="2" marker-end="url(#p32-arr-green)"/>
    <line x1="430" y1="208" x2="430" y2="177" stroke="#059669" stroke-width="2" marker-end="url(#p32-arr-green)"/>
    <line x1="470" y1="208" x2="470" y2="177" stroke="#059669" stroke-width="2" marker-end="url(#p32-arr-green)"/>
    <line x1="336" y1="208" x2="484" y2="208" stroke="#059669" stroke-width="1.6"/>
    <text x="410" y="223" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">qᵤ = Pᵤ / Af (แรงดันดินประลัย)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VI',
    sectionName: 'ออกแบบคอนกรีตและเหล็ก',
    badge: 'ออกแบบ',
    title: 'ฐานรากและแรงเฉือนทะลุ',
    subtitle: 'ขั้นตอนหาขนาดฐานรากแผ่และตรวจเช็กหน้าตัดวิกฤต 2 จุด (เฉือนทางเดียว vs เฉือนทะลุ)',
    pageNum: '32',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:26%;">ขั้นตอนออกแบบฐานราก</th>
              <th style="width:37%;">สูตรหลัก (SDM · วสท., หน่วย ksc)</th>
              <th style="width:37%;">ตำแหน่งหน้าตัดวิกฤต / ข้อกำหนด</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. หาขนาดพื้นที่ (A<span class="sub">f</span>)</td>
              <td class="col-formula">A<span class="sub">f</span> &ge; (P<span class="sub">D</span> + P<span class="sub">L</span>) &divide; q<span class="sub">a</span></td>
              <td>ใช้น้ำหนัก<strong>ใช้งานจริง</strong>หารกำลังแบกทานดินที่ยอมให้ (q<span class="sub">a</span>)</td>
            </tr>
            <tr>
              <td class="col-key">2. แรงดันดินประลัย (q<span class="sub">u</span>)</td>
              <td class="col-formula">q<span class="sub">u</span> = P<span class="sub">u</span> &divide; A<span class="sub">f</span></td>
              <td>ใช้ <span class="math">P<span class="sub">u</span> = 1.4P<span class="sub">D</span> + 1.7P<span class="sub">L</span></span> เพื่อคำนวณเฉือนและเหล็กเสริม</td>
            </tr>
            <tr>
              <td class="col-key">3. เฉือนทางเดียว (1-Way)</td>
              <td class="col-formula">V<span class="sub">c1</span> = 0.53&radic;f<span class="sub">c</span>′ &middot; B d</td>
              <td>ตรวจห่างจากขอบเสาระยะ <strong>d</strong> (&phi; = 0.85)</td>
            </tr>
            <tr>
              <td class="col-key">4. เฉือนทะลุ (2-Way)</td>
              <td class="col-formula">V<span class="sub">c2</span> = 1.06&radic;f<span class="sub">c</span>′ &middot; b<span class="sub">0</span> d</td>
              <td>ตรวจรอบเสาที่ระยะ <strong>d/2</strong> · <span class="math">b<span class="sub">0</span> = 2(c<span class="sub">1</span> + c<span class="sub">2</span> + 2d)</span></td>
            </tr>
            <tr>
              <td class="col-key">5. โมเมนต์ดัด &amp; ระยะหุ้ม</td>
              <td class="col-formula">M<span class="sub">u</span> = &frac12; q<span class="sub">u</span> B [(L&minus;c)/2]<span class="sup">2</span></td>
              <td>ตรวจโมเมนต์ที่<strong>ขอบเสา</strong> · ระยะหุ้มคอนกรีตขั้นต่ำ <strong>7.5 ซม.</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ทำไมฐานรากมักหนามาก?</div>
          <p>ฐานรากไม่ใส่เหล็กปลอกรับแรงเฉือน ความหนา <span class="math">d</span> จึงถูกคุมโดย <strong>แรงเฉือนทะลุ (Punching Shear)</strong> เป็นหลักให้คอนกรีตรับเองทั้งหมด</p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">ข้อควรจำ: ฐานรากเสาเข็ม vs ฐานแผ่</div>
          <p>หลักตรวจเฉือนทะลุ (<span class="math">d/2</span>) และเฉือนทางเดียว (<span class="math">d</span>) ใช้เหมือนกัน โดยฐานเข็มคิดจากแรงปฏิกิริยาหัวเข็มที่อยู่นอกแนววิกฤต</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคิดเส้นรอบรูป b₀ และกำลังเฉือนทะลุ',
      html: 'เสาขนาด <strong>40 &times; 40 ซม.</strong> บนฐานรากลึกประสิทธิผล <strong>d = 35 ซม.</strong>, คอนกรีต f<span class="sub">c</span>′ = 240 ksc:<br/>&bull; เส้นรอบรูปวิกฤต <strong>b<span class="sub">0</span> = 4(c + d) = 4(40 + 35) = 300 ซม.</strong> &nbsp;|&nbsp; &bull; กำลังเฉือนทะลุ <strong>&phi;V<span class="sub">c2</span> = 0.85 &times; 1.06&radic;240 &times; 300 &times; 35 = 146.6 ตัน</strong>',
    },
  });
}

function renderPage33() {
  const svg = `
  <svg viewBox="0 0 600 228" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p33-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p33-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <line x1="274" y1="16" x2="274" y2="210" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="4 3"/>

    <!-- === LEFT PANEL: WIDE-FLANGE H-BEAM SECTION === -->
    <rect x="18" y="14" width="242" height="22" rx="6" fill="#dbeafe"/>
    <text x="139" y="29" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e40af">หน้าตัดเหล็ก Wide-Flange (H-Beam)</text>

    <!-- H-beam shape centered at x=138, y=118 -->
    <path d="M 80 62 L 196 62 L 196 76 L 145 76 L 145 162 L 196 162 L 196 176 L 80 176 L 80 162 L 131 162 L 131 76 L 80 76 Z" fill="#94a3b8" stroke="#0e2240" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- Axes X-X and Y-Y -->
    <line x1="60" y1="119" x2="216" y2="119" stroke="#2563eb" stroke-width="1.1" stroke-dasharray="4 3"/>
    <text x="223" y="122" font-size="8.8" font-weight="700" fill="#1d4ed8">X</text>
    <line x1="138" y1="48" x2="138" y2="190" stroke="#64748b" stroke-width="1" stroke-dasharray="4 3"/>

    <!-- Dimension bf (top) -->
    <line x1="80" y1="50" x2="196" y2="50" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p33-arr-navy)" marker-end="url(#p33-arr-navy)"/>
    <text x="138" y="46" text-anchor="middle" font-size="10" font-style="italic" font-weight="700" fill="#0e2240">b<tspan dy="2" font-size="7.4">f</tspan></text>

    <!-- Dimension d (left) -->
    <line x1="56" y1="62" x2="56" y2="176" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p33-arr-navy)" marker-end="url(#p33-arr-navy)"/>
    <text x="45" y="123" text-anchor="middle" font-size="10.5" font-style="italic" font-weight="700" fill="#0e2240">d</text>

    <!-- Dimension tf (top right) & tw (web) -->
    <line x1="206" y1="62" x2="206" y2="76" stroke="#0e2240" stroke-width="1.1"/>
    <text x="222" y="73" font-size="9.5" font-style="italic" font-weight="700" fill="#0e2240">t<tspan dy="2" font-size="7.2">f</tspan></text>
    <line x1="116" y1="104" x2="128" y2="104" stroke="#0e2240" stroke-width="1.1"/>
    <line x1="148" y1="104" x2="160" y2="104" stroke="#0e2240" stroke-width="1.1"/>
    <text x="171" y="107" font-size="9.5" font-style="italic" font-weight="700" fill="#0e2240">t<tspan dy="2" font-size="7.2">w</tspan></text>

    <!-- Role badges -->
    <rect x="20" y="192" width="238" height="22" rx="5" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="139" y="206" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e40af">ปีก (Flange) รับโมเมนต์ดัด · เอว (Web) รับแรงเฉือน</text>

    <!-- === RIGHT PANEL: TENSION PLATE NET AREA An === -->
    <rect x="290" y="14" width="292" height="22" rx="6" fill="#fff7ed"/>
    <text x="436" y="29" text-anchor="middle" font-size="10.8" font-weight="700" fill="#c2410c">แผ่นเหล็กรับแรงดึง &amp; พื้นที่สุทธิ (Net Area, Aₙ)</text>

    <!-- Steel Plate -->
    <rect x="334" y="62" width="204" height="74" rx="2" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.8"/>
    <!-- Net section cut line (red dashed) -->
    <line x1="472" y1="52" x2="472" y2="146" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
    <!-- 2 Bolt holes at x=472, y=83 and y=115 -->
    <circle cx="472" cy="83" r="9.5" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
    <circle cx="472" cy="115" r="9.5" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
    <circle cx="512" cy="83" r="9.5" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
    <circle cx="512" cy="115" r="9.5" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>

    <!-- Tension force arrows T left & right -->
    <line x1="330" y1="99" x2="292" y2="99" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p33-arr-red)"/>
    <text x="304" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">T</text>
    <line x1="542" y1="99" x2="580" y2="99" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p33-arr-red)"/>
    <text x="568" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">T</text>

    <!-- Width b dimension -->
    <line x1="354" y1="62" x2="354" y2="136" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p33-arr-navy)" marker-end="url(#p33-arr-navy)"/>
    <text x="366" y="103" font-size="10.2" font-style="italic" font-weight="700" fill="#0e2240">b</text>
    <text x="412" y="103" text-anchor="middle" font-size="9.4" font-weight="700" fill="#334155">หนา t</text>
    <text x="472" y="48" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b91c1c">แนวขาดสุทธิ (Aₙ)</text>

    <!-- Net area formula box -->
    <rect x="290" y="154" width="292" height="60" rx="8" fill="#ffffff" stroke="#fed7aa" stroke-width="1.3"/>
    <text x="436" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#0e2240">ขนาดรูเผื่อคำนวณ: dh = dbolt + 3 มม.</text>
    <text x="436" y="190" text-anchor="middle" font-size="9.8" font-weight="700" fill="#c2410c">Aₙ = (b − n · dh) · t</text>
    <text x="436" y="206" text-anchor="middle" font-size="8.4" fill="#475569">(เผื่อรูเจาะ +1.6 มม. และขอบเสียหายจากการเจาะ +1.6 มม.)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VI',
    sectionName: 'ออกแบบคอนกรีตและเหล็ก',
    badge: 'ออกแบบ',
    title: 'ออกแบบโครงสร้างเหล็กเบื้องต้น',
    subtitle: 'สูตรหลักวิธีหน่วยแรงที่ยอมให้ (ASD · วสท./AISC) สำหรับแรงดึง แรงอัด แรงดัด และแรงเฉือน',
    pageNum: '33',
    bodyHtml: `
      <div class="diagram-box">${svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">พฤติกรรมรับแรง</th>
              <th style="width:37%;">สูตรวิธี ASD (วสท. / AISC)</th>
              <th style="width:39%;">ข้อกำหนดและเทียบเคียง LRFD</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">แรงดึง (Tension)</td>
              <td class="col-formula">min(0.60F<span class="sub">y</span>A<span class="sub">g</span> , 0.50F<span class="sub">u</span>A<span class="sub">e</span>)</td>
              <td>เช็กครากหน้าตัดเต็ม vs ขาดที่รูสลัก (LRFD: <span class="math">0.90F<span class="sub">y</span>A<span class="sub">g</span></span>, <span class="math">0.75F<span class="sub">u</span>A<span class="sub">e</span></span>)</td>
            </tr>
            <tr>
              <td class="col-key">แรงอัด (Compression)</td>
              <td class="col-formula">P<span class="sub">a</span> = F<span class="sub">a</span> A<span class="sub">g</span> (คุมด้วย KL/r)</td>
              <td>เทียบ <span class="math">C<span class="sub">c</span> = &radic;(2&pi;<span class="sup">2</span>E/F<span class="sub">y</span>)</span> · อัตราส่วนชะลูด <strong>KL/r &le; 200</strong></td>
            </tr>
            <tr>
              <td class="col-key">แรงดัด (Compact Beam)</td>
              <td class="col-formula">F<span class="sub">b</span> = 0.66F<span class="sub">y</span> (M<span class="sub">a</span> = F<span class="sub">b</span>S<span class="sub">x</span>)</td>
              <td>เมื่อยึดรั้งข้างเพียงพอ (ไม่คอมแพกต์ใช้ 0.60F<span class="sub">y</span>; LRFD: <span class="math">0.90F<span class="sub">y</span>Z<span class="sub">x</span></span>)</td>
            </tr>
            <tr>
              <td class="col-key">แรงเฉือนในเอวคาน</td>
              <td class="col-formula">F<span class="sub">v</span> = 0.40F<span class="sub">y</span> (V<span class="sub">a</span> = F<span class="sub">v</span> d t<span class="sub">w</span>)</td>
              <td>คิดเฉพาะพื้นที่เอวคาน (<span class="math">A<span class="sub">w</span> = d &middot; t<span class="sub">w</span></span>) เป็นตัวรับแรงเฉือนหลัก</td>
            </tr>
            <tr>
              <td class="col-key">การโก่งตัว (Deflection)</td>
              <td class="col-formula">&Delta;<span class="sub">L</span> &le; L / 360</td>
              <td>คานรับน้ำหนักจร (ป้องกันฝ้าเพดานแตก) · รวม DL+LL &le; L/240</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ค่าความยาวประสิทธิผลเสา (K · แนะนำออกแบบ)</div>
          <p><strong>Pin–Pin:</strong> 1.0 &nbsp;|&nbsp; <strong>Fixed–Fixed:</strong> 0.65 (ทฤษฎี 0.5)<br/><strong>Fixed–Pin:</strong> 0.80 (ทฤษฎี 0.7) &nbsp;|&nbsp; <strong>Fixed–Free (ยื่น):</strong> 2.1</p>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">SS400 (F<span class="sub">y</span> = 2,400 ksc) แทนค่าเร็วในห้องสอบ</div>
          <p>แรงดึง: <span class="math">0.60F<span class="sub">y</span> = 1,440 ksc</span> &nbsp;|&nbsp; แรงดัด: <span class="math">0.66F<span class="sub">y</span> = 1,584 ksc</span><br/>แรงเฉือน: <span class="math">0.40F<span class="sub">y</span> = 960 ksc</span> &nbsp;|&nbsp; <span class="math">C<span class="sub">c</span> &approx; 129.5</span></p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างเช็กกำลังแผ่นเหล็กรับแรงดึง (ASD · SS400)',
      html: 'แผ่นเหล็ก SS400 (F<span class="sub">y</span>=2,400, F<span class="sub">u</span>=4,000 ksc) กว้าง 15 ซม. หนา 1.0 ซม. เจาะรูสลัก &Oslash;16 มม. 2 รูแนวขวาง (U = 1.0):<br/>&bull; A<span class="sub">g</span> = 15 ซม.<span class="sup">2</span>, d<span class="sub">h</span> = 1.6+0.3 = 1.9 ซม. &rarr; <strong>A<span class="sub">n</span> = (15&minus;2&times;1.9)&times;1 = 11.2 ซม.<span class="sup">2</span></strong> &rarr; min(0.60&times;2,400&times;15 = <strong>21.6 ตัน</strong>, 0.50&times;4,000&times;11.2 = 22.4 ตัน) = <strong>21.6 ตัน</strong>',
    },
  });
}

/* ============================================================================
   EXPORT BATCH MAP (pp. 22–28, 30–33)
   ============================================================================ */

export function renderBatchP5_6() {
  return {
    22: renderPage22(),
    23: renderPage23(),
    24: renderPage24(),
    25: renderPage25(),
    26: renderPage26(),
    27: renderPage27(),
    28: renderPage28(),
    30: renderPage30(),
    31: renderPage31(),
    32: renderPage32(),
    33: renderPage33(),
  };
}
