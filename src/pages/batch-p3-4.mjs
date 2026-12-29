import { renderInteriorPage } from '../components/layout.mjs';

/* ============================================================
   PART III (pp. 13–16) & PART IV (pp. 17–18, 20–21)
   Thai Civil Engineering Illustrated Guidebook (กว. โยธา)
   ============================================================ */

function renderPage13Equilibrium() {
  const svg = `
  <svg viewBox="0 0 600 264" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p13-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p13-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p13-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="p13-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
      </marker>
      <marker id="p13-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="252" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="300" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">การแตกแรงเอียง แขนโมเมนต์ตั้งฉาก (d&#8869;) และระบบเครื่องหมายบวกมาตรฐาน</text>

    <!-- === LEFT PANEL: RIGID BODY & FORCE RESOLUTION === -->
    <rect x="18" y="38" width="388" height="208" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="212" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">วัตถุแข็งเกร็งใน 2 มิติ (แตกแรง F และหาโมเมนต์รอบจุด A)</text>

    <!-- Extended line of action of F (3-4-5 slope: u = (0.8, -0.6) from C(228,142)) -->
    <line x1="112" y1="229" x2="228" y2="142" stroke="#fca5a5" stroke-width="1.4" stroke-dasharray="5 3"/>

    <!-- Perpendicular moment arm d_perp from A(80,153) to H(128,217) -->
    <line x1="80" y1="153" x2="128" y2="217" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="4 2" marker-start="url(#p13-dark)" marker-end="url(#p13-dark)"/>
    <!-- Exact 90-deg right angle mark at H(128,217) -->
    <polyline points="123.2,210.6 129.6,205.8 134.4,212.2" fill="none" stroke="#7c3aed" stroke-width="1.3"/>
    <rect x="106" y="176" width="26" height="17" rx="4" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="1"/>
    <text x="119" y="188.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">d&#8869;</text>

    <!-- Beam bar -->
    <rect x="70" y="148" width="290" height="11" rx="2" fill="#93c5fd" stroke="#0e2240" stroke-width="1.5"/>

    <!-- Pivot A dot & Pin reactions -->
    <circle cx="80" cy="153.5" r="3.2" fill="#0e2240"/>
    <text x="64" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">A</text>
    <!-- R_Ax -->
    <line x1="34" y1="153.5" x2="66" y2="153.5" stroke="#2563eb" stroke-width="2" marker-end="url(#p13-blue)"/>
    <text x="48" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">Rₐₓ</text>
    <!-- R_Ay -->
    <line x1="80" y1="205" x2="80" y2="164" stroke="#2563eb" stroke-width="2" marker-end="url(#p13-blue)"/>
    <text x="66" y="200" text-anchor="end" font-size="10.5" font-weight="700" fill="#2563eb">Rₐᵧ</text>

    <!-- Roller B reaction -->
    <circle cx="350" cy="153.5" r="2.8" fill="#0e2240"/>
    <text x="366" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">B</text>
    <line x1="350" y1="205" x2="350" y2="164" stroke="#2563eb" stroke-width="2" marker-end="url(#p13-blue)"/>
    <text x="360" y="200" font-size="10.5" font-weight="700" fill="#2563eb">Rᵦᵧ</text>

    <!-- Force resolution rectangle at C(228,142) -->
    <line x1="228" y1="82" x2="308" y2="82" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="308" y1="82" x2="308" y2="142" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3 2"/>

    <!-- F_x = F cos theta -->
    <line x1="228" y1="142" x2="304" y2="142" stroke="#059669" stroke-width="2" marker-end="url(#p13-green)"/>
    <text x="314" y="145" font-size="10.5" font-weight="700" fill="#059669">F cos &#952;</text>

    <!-- F_y = F sin theta -->
    <line x1="228" y1="142" x2="228" y2="86" stroke="#ea580c" stroke-width="2" marker-end="url(#p13-orange)"/>
    <text x="220" y="108" text-anchor="end" font-size="10.5" font-weight="700" fill="#ea580c">F sin &#952;</text>

    <!-- Resultant angled force F -->
    <line x1="228" y1="142" x2="305" y2="84" stroke="#dc2626" stroke-width="2.5" marker-end="url(#p13-red)"/>
    <circle cx="228" cy="142" r="3" fill="#dc2626"/>
    <text x="267" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">F</text>

    <!-- Angle arc theta -->
    <path d="M 260 142 A 32 32 0 0 0 253.6 122.8" fill="none" stroke="#0e2240" stroke-width="1.3"/>
    <text x="267" y="135" font-size="10.5" font-weight="700" fill="#0e2240">&#952;</text>

    <!-- Horizontal distance x from A to C -->
    <line x1="80" y1="170" x2="145" y2="170" stroke="#64748b" stroke-width="1" marker-start="url(#p13-dark)"/>
    <line x1="163" y1="170" x2="228" y2="170" stroke="#64748b" stroke-width="1" marker-end="url(#p13-dark)"/>
    <line x1="228" y1="161" x2="228" y2="175" stroke="#64748b" stroke-width="0.9"/>
    <text x="154" y="173.5" text-anchor="middle" font-size="10.5" font-style="italic" font-weight="700" fill="#334155">x</text>

    <!-- Moment equivalence pill at bottom-right of left panel -->
    <rect x="164" y="214" width="228" height="24" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="278" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">Mₐ = F &middot; d&#8869; = (F sin &#952;) &middot; x</text>

    <!-- === RIGHT PANEL: SIGN CONVENTIONS === -->
    <rect x="416" y="38" width="166" height="208" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="499" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">เครื่องหมายบวกมาตรฐาน</text>

    <!-- Box 1: Right + -->
    <rect x="428" y="66" width="142" height="46" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <line x1="440" y1="89" x2="472" y2="89" stroke="#2563eb" stroke-width="2.4" marker-end="url(#p13-blue)"/>
    <text x="456" y="81" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">+</text>
    <text x="486" y="85" font-size="11" font-weight="700" fill="#0e2240">&#931;Fₓ = 0</text>
    <text x="486" y="101" font-size="9.2" fill="#475569">แรงไปขวาเป็นบวก</text>

    <!-- Box 2: Up + -->
    <rect x="428" y="120" width="142" height="46" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
    <line x1="456" y1="158" x2="456" y2="130" stroke="#059669" stroke-width="2.4" marker-end="url(#p13-green)"/>
    <text x="467" y="148" font-size="10.5" font-weight="700" fill="#059669">+</text>
    <text x="486" y="139" font-size="11" font-weight="700" fill="#0e2240">&#931;Fᵧ = 0</text>
    <text x="486" y="155" font-size="9.2" fill="#475569">แรงชี้ขึ้นเป็นบวก</text>

    <!-- Box 3: CCW + -->
    <rect x="428" y="174" width="142" height="48" rx="8" fill="#fef2f2" stroke="#fecaca" stroke-width="1"/>
    <circle cx="456" cy="198" r="2.2" fill="#dc2626"/>
    <path d="M 468 198 A 12 12 0 1 0 456 210" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p13-red)"/>
    <text x="456" y="183" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">+</text>
    <text x="486" y="194" font-size="11" font-weight="700" fill="#0e2240">&#931;M = 0</text>
    <text x="486" y="210" font-size="9.2" fill="#475569">ทวนเข็มเป็นบวก</text>

    <text x="499" y="237" text-anchor="middle" font-size="8.8" font-weight="600" fill="#64748b">ได้ค่าลบ (−) = ทิศตรงข้ามที่สมมติ</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'III',
    sectionName: 'กลศาสตร์วิศวกรรม',
    badge: 'กลศาสตร์',
    title: 'สมการสมดุล',
    subtitle: 'เงื่อนไขเมื่อวัตถุอยู่นิ่งทั้งการเลื่อนที่และการหมุน รากฐานของการหาแรงปฏิกิริยาทุกโครงสร้าง',
    pageNum: '13',
    bodyHtml: `
      <div class="diagram-box">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">ระบบแรงสมดุล</th>
              <th style="width:36%;">สมการสมดุลที่ใช้</th>
              <th style="width:15%;">แก้ได้สูงสุด</th>
              <th style="width:25%;">หลักการตั้งสมการให้เร็ว</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">2 มิติ (Coplanar)</td>
              <td class="col-formula">&Sigma;F<span class="sub">x</span> = 0, &nbsp;&Sigma;F<span class="sub">y</span> = 0, &nbsp;&Sigma;M<span class="sub">z</span> = 0</td>
              <td class="col-center"><strong>3 ตัวแปร</strong></td>
              <td>เลือกจุดหมุนที่มีแรงไม่ทราบค่าผ่านมากสุด</td>
            </tr>
            <tr>
              <td class="col-key">3 มิติ (Spatial)</td>
              <td class="col-formula">&Sigma;F<span class="sub">x</span>=&Sigma;F<span class="sub">y</span>=&Sigma;F<span class="sub">z</span>=0 &nbsp;&amp;&nbsp; &Sigma;M<span class="sub">x</span>=&Sigma;M<span class="sub">y</span>=&Sigma;M<span class="sub">z</span>=0</td>
              <td class="col-center"><strong>6 ตัวแปร</strong></td>
              <td>ใช้เวกเตอร์ <span class="math">M = r &times; F</span> หรือหมุนรอบแกน</td>
            </tr>
            <tr>
              <td class="col-key">แรงพบกันที่จุดเดียว</td>
              <td class="col-formula">&Sigma;F<span class="sub">x</span> = 0, &nbsp;&Sigma;F<span class="sub">y</span> = 0 <span style="font-weight:400;">(+ &Sigma;F<span class="sub">z</span> = 0 ใน 3D)</span></td>
              <td class="col-center"><strong>2 หรือ 3 ตัวแปร</strong></td>
              <td>แนวแรงผ่านจุดเดียวกันทั้งหมด (M = 0)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        สูตรลัดคานช่วงเดียวรับแรงจุด P เยื้องศูนย์ (ห่าง A ระยะ a, ห่าง B ระยะ b): &nbsp; R<span class="sub">A</span> = Pb / L &nbsp;|&nbsp; R<span class="sub">B</span> = Pa / L
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">หลักการถ่ายทอดแรง (Transmissibility)</div>
          <p>เลื่อนแรงไปตาม <strong>แนวแรง (Line of Action)</strong> เดิมได้โดยไม่เปลี่ยนแรงปฏิกิริยาภายนอก ช่วยให้แตกแรงในตำแหน่งที่คิดแขนโมเมนต์ง่ายที่สุด</p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">ตรวจคำตอบใน 5 วินาที</div>
          <p>หลังหา <span class="math">R<span class="sub">A</span>, R<span class="sub">B</span></span> เสร็จ ให้ลองเทก <span class="math">&Sigma;M</span> รอบจุดอื่นอีกจุดหนึ่ง หากรวมกันได้ศูนย์เป๊ะ แปลว่าคำตอบถูกต้อง 100%</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ — ตัวอย่างหาแรงปฏิกิริยาคาน 6 ม.',
      html: 'คานช่วงเดียวยาว <strong>L = 6 ม.</strong> รับแรงลง <strong>P = 12 kN</strong> ที่ระยะ <strong>a = 2 ม.</strong> จากจุด A (และ b = 4 ม. จาก B)<br/>&bull; ตั้ง <strong>&Sigma;M<span class="sub">A</span> = 0 (&#8634; +):</strong> R<span class="sub">B</span>(6) &minus; 12(2) = 0 &rArr; <strong>R<span class="sub">B</span> = 4 kN</strong> &nbsp;|&nbsp; &bull; ตั้ง <strong>&Sigma;F<span class="sub">y</span> = 0 (&uarr; +):</strong> R<span class="sub">A</span> + 4 &minus; 12 = 0 &rArr; <strong>R<span class="sub">A</span> = 8 kN</strong>',
    },
  });
}

function renderPage14Truss() {
  const svg = `
  <svg viewBox="0 0 600 284" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p14-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p14-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p14-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="272" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- === TOP PANEL: PRATT TRUSS === -->
    <rect x="18" y="16" width="564" height="162" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="32" y="34" font-size="11.2" font-weight="700" fill="#0e2240">โครงข้อหมุนแบบ Pratt Truss</text>

    <!-- Legend pills top-right -->
    <g font-size="9.2" font-weight="700">
      <line x1="210" y1="30" x2="232" y2="30" stroke="#dc2626" stroke-width="2.6"/>
      <text x="236" y="33.5" fill="#dc2626">แรงดึง (T) ดึงออก</text>

      <line x1="332" y1="30" x2="354" y2="30" stroke="#2563eb" stroke-width="2.6"/>
      <text x="358" y="33.5" fill="#2563eb">แรงอัด (C) กดเข้า</text>

      <line x1="452" y1="30" x2="474" y2="30" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="4 3"/>
      <text x="478" y="33.5" fill="#64748b">แรงเป็นศูนย์ (F=0)</text>
    </g>

    <!-- External Load P at joint G(300, 74) -->
    <line x1="300" y1="42" x2="300" y2="67" stroke="#0e2240" stroke-width="2.4" marker-end="url(#p14-dark)"/>
    <text x="311" y="56" font-size="12" font-weight="700" fill="#0e2240">P</text>

    <!-- === TRUSS MEMBERS === -->
    <!-- Top chord & End diagonals: COMPRESSION (Blue) -->
    <!-- A(76,144) - F(188,74) - G(300,74) - H(412,74) - E(524,144) -->
    <g stroke="#2563eb" stroke-width="3" stroke-linecap="round">
      <line x1="76" y1="144" x2="188" y2="74"/>
      <line x1="188" y1="74" x2="300" y2="74"/>
      <line x1="300" y1="74" x2="412" y2="74"/>
      <line x1="412" y1="74" x2="524" y2="144"/>
      <!-- Center vertical G-C is COMPRESSION (-P) -->
      <line x1="300" y1="74" x2="300" y2="144"/>
    </g>

    <!-- Bottom chord & Inner Pratt diagonals: TENSION (Red) -->
    <g stroke="#dc2626" stroke-width="3" stroke-linecap="round">
      <line x1="76" y1="144" x2="188" y2="144"/>
      <line x1="188" y1="144" x2="300" y2="144"/>
      <line x1="300" y1="144" x2="412" y2="144"/>
      <line x1="412" y1="144" x2="524" y2="144"/>
      <!-- Inner diagonals F-C and H-C are TENSION -->
      <line x1="188" y1="74" x2="300" y2="144"/>
      <line x1="412" y1="74" x2="300" y2="144"/>
    </g>

    <!-- ZERO-FORCE MEMBERS: F-B and H-D (Gray Dashed) -->
    <g stroke="#94a3b8" stroke-width="2.6" stroke-dasharray="5 3">
      <line x1="188" y1="74" x2="188" y2="144"/>
      <line x1="412" y1="74" x2="412" y2="144"/>
    </g>

    <!-- Internal force direction indicators (arrows showing T pulling away vs C pushing into joints) -->
    <!-- Compression arrows pushing OUT toward ends (into joints) on F-G and G-H -->
    <line x1="234" y1="65" x2="206" y2="65" stroke="#2563eb" stroke-width="1.5" marker-end="url(#p14-blue)"/>
    <line x1="254" y1="65" x2="282" y2="65" stroke="#2563eb" stroke-width="1.5" marker-end="url(#p14-blue)"/>
    <text x="244" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">C</text>

    <line x1="346" y1="65" x2="318" y2="65" stroke="#2563eb" stroke-width="1.5" marker-end="url(#p14-blue)"/>
    <line x1="366" y1="65" x2="394" y2="65" stroke="#2563eb" stroke-width="1.5" marker-end="url(#p14-blue)"/>
    <text x="356" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">C</text>

    <!-- Compression label on A-F, H-E, G-C -->
    <text x="122" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">C</text>
    <text x="478" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">C</text>
    <rect x="291" y="101" width="18" height="15" rx="3" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="300" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">C</text>

    <!-- Tension arrows pulling AWAY from joints (pointing inward toward center of bar) on B-C and C-D -->
    <line x1="208" y1="153" x2="234" y2="153" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p14-red)"/>
    <line x1="280" y1="153" x2="254" y2="153" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p14-red)"/>
    <text x="244" y="156.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">T</text>

    <line x1="320" y1="153" x2="346" y2="153" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p14-red)"/>
    <line x1="392" y1="153" x2="366" y2="153" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p14-red)"/>
    <text x="356" y="156.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">T</text>

    <!-- Tension labels on A-B, D-E, F-C, H-C -->
    <text x="132" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">T</text>
    <text x="468" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">T</text>
    <text x="252" y="105" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">T</text>
    <text x="348" y="105" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">T</text>

    <!-- Zero-Force Badges on F-B and H-D -->
    <rect x="172" y="102" width="32" height="16" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    <text x="188" y="113.5" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">F = 0</text>
    <rect x="396" y="102" width="32" height="16" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    <text x="412" y="113.5" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">F = 0</text>

    <!-- Pin at A & Roller at E -->
    <polygon points="76,148 67,162 85,162" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="61" y1="162" x2="91" y2="162" stroke="#0e2240" stroke-width="1.8"/>

    <polygon points="524,148 516,159 532,159" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.3"/>
    <circle cx="520" cy="161.8" r="2.2" fill="#fff" stroke="#0e2240" stroke-width="1.1"/>
    <circle cx="528" cy="161.8" r="2.2" fill="#fff" stroke="#0e2240" stroke-width="1.1"/>
    <line x1="510" y1="164.5" x2="538" y2="164.5" stroke="#0e2240" stroke-width="1.8"/>

    <!-- Joint Circles & Labels -->
    <g fill="#ffffff" stroke="#0e2240" stroke-width="2">
      <circle cx="76" cy="144" r="4.5"/>
      <circle cx="188" cy="144" r="4.5"/>
      <circle cx="300" cy="144" r="4.5"/>
      <circle cx="412" cy="144" r="4.5"/>
      <circle cx="524" cy="144" r="4.5"/>
      <circle cx="188" cy="74" r="4.5"/>
      <circle cx="300" cy="74" r="4.5"/>
      <circle cx="412" cy="74" r="4.5"/>
    </g>
    <g font-size="10.2" font-weight="700" fill="#0e2240">
      <text x="62" y="140" text-anchor="end">A</text>
      <text x="188" y="162" text-anchor="middle">B</text>
      <text x="300" y="162" text-anchor="middle">C</text>
      <text x="412" y="162" text-anchor="middle">D</text>
      <text x="538" y="140">E</text>
      <text x="178" y="68" text-anchor="end">F</text>
      <text x="288" y="68" text-anchor="end">G</text>
      <text x="422" y="68">H</text>
    </g>

    <!-- === BOTTOM PANEL: 2 ZERO-FORCE MEMBER RULES === -->
    <rect x="18" y="186" width="276" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="30" y="203" font-size="10.2" font-weight="700" fill="#0e2240">กรณีที่ 1: จุดต่อ 2 ชิ้น (ไม่ตรงแนว + ไร้แรงนอก)</text>
    <!-- L-joint graphic -->
    <line x1="48" y1="252" x2="104" y2="252" stroke="#94a3b8" stroke-width="2.8" stroke-dasharray="5 3"/>
    <line x1="48" y1="252" x2="48" y2="215" stroke="#94a3b8" stroke-width="2.8" stroke-dasharray="5 3"/>
    <circle cx="48" cy="252" r="4.2" fill="#fff" stroke="#0e2240" stroke-width="1.8"/>
    <text x="68" y="232" font-size="9.5" font-weight="700" fill="#64748b">F₁ = 0</text>
    <text x="112" y="255" font-size="9.5" font-weight="700" fill="#64748b">F₂ = 0</text>
    <text x="162" y="226" font-size="9.4" fill="#334155">ทั้งสองชิ้นรับแรง</text>
    <text x="162" y="241" font-size="9.8" font-weight="700" fill="#dc2626">เป็นศูนย์ทันที!</text>
    <text x="162" y="256" font-size="8.6" fill="#64748b">(ตัดทิ้งจากสมการได้เลย)</text>

    <rect x="306" y="186" width="276" height="82" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="318" y="203" font-size="10.2" font-weight="700" fill="#0e2240">กรณีที่ 2: จุดต่อรูปตัว T (3 ชิ้น + ไร้แรงนอก)</text>
    <!-- T-joint graphic -->
    <line x1="322" y1="250" x2="424" y2="250" stroke="#0e2240" stroke-width="2.8"/>
    <line x1="373" y1="250" x2="373" y2="214" stroke="#94a3b8" stroke-width="2.8" stroke-dasharray="5 3"/>
    <circle cx="373" cy="250" r="4.2" fill="#fff" stroke="#0e2240" stroke-width="1.8"/>
    <text x="342" y="244" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">F₁</text>
    <text x="404" y="244" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">F₂</text>
    <text x="383" y="228" font-size="9.5" font-weight="700" fill="#dc2626">F₃ = 0</text>
    <text x="440" y="226" font-size="9.4" fill="#334155">2 ชิ้นตรงแนวเท่ากัน</text>
    <text x="440" y="241" font-size="9.6" font-weight="700" fill="#0e2240">(F₁ = F₂) ส่วนชิ้นที่ 3</text>
    <text x="440" y="256" font-size="9.6" font-weight="700" fill="#dc2626">มีแรงเป็นศูนย์ (F₃ = 0)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'III',
    sectionName: 'กลศาสตร์วิศวกรรม',
    badge: 'กลศาสตร์',
    title: 'โครงข้อหมุน',
    subtitle: 'ชิ้นส่วนรับเฉพาะแรงตามแนวแกน (ดึงหรืออัด) ไม่รับโมเมนต์ดัด ใช้หลักสมดุลจุดต่อและหน้าตัด',
    pageNum: '14',
    bodyHtml: `
      <div class="diagram-box">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อเปรียบเทียบ</th>
              <th style="width:38%;">วิธีตัดจุดต่อ (Method of Joints)</th>
              <th style="width:38%;">วิธีตัดหน้าตัด (Method of Sections)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">สมการสมดุลที่ใช้</td>
              <td class="col-formula">&Sigma;F<span class="sub">x</span> = 0, &nbsp;&Sigma;F<span class="sub">y</span> = 0 <span style="font-weight:400;">(2 สมการ/จุด)</span></td>
              <td class="col-formula">&Sigma;F<span class="sub">x</span> = 0, &nbsp;&Sigma;F<span class="sub">y</span> = 0, &nbsp;&Sigma;M = 0 <span style="font-weight:400;">(3 สมการ)</span></td>
            </tr>
            <tr>
              <td class="col-key">จำนวนชิ้นไม่ทราบค่า</td>
              <td>เลือกจุดที่มีชิ้นส่วนไม่ทราบค่า <strong>ไม่เกิน 2 ชิ้น</strong></td>
              <td>แนวตัดผ่านชิ้นส่วนไม่ทราบค่า <strong>ไม่เกิน 3 ชิ้น</strong></td>
            </tr>
            <tr>
              <td class="col-key">เหมาะกับโจทย์แบบใด</td>
              <td>หาแรงครบทุกชิ้น หรือชิ้นที่อยู่ติดจุดรองรับ</td>
              <td><strong>หาแรงเฉพาะ 1–2 ชิ้นกลางโครง</strong> อย่างรวดเร็ว</td>
            </tr>
            <tr>
              <td class="col-key">เทคนิคทำคะแนนไว</td>
              <td>สมมติทุกชิ้นเป็น <strong>ดึง (T)</strong> ออกมา ถ้าติดลบคือ <strong>อัด (C)</strong></td>
              <td>เทกโมเมนต์ที่ <strong>จุดตัดของ 2 ชิ้นที่ไม่สนใจ</strong> เพื่อตัดตัวแปร</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        การตรวจสอบความนิ่ง (Determinacy): &nbsp; m + r = 2j &nbsp;&nbsp;(m = จำนวนชิ้นส่วน, r = แรงปฏิกิริยา, j = จำนวนจุดต่อ)
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ — จับ Zero-Force Members ใน 3 วินาที',
      html: 'ก่อนคำนวณโครงข้อหมุนทุกข้อ ให้กวาดสายตาหา <strong>(1) จุดต่อ 2 ชิ้นทำมุมกันที่ไร้แรงภายนอก &rArr; เป็น 0 ทั้งคู่</strong> และ <strong>(2) จุดต่อ 3 ชิ้นรูปตัว T ที่ไร้แรงภายนอก &rArr; ชิ้นที่ 3 เป็น 0 ทันที</strong> (เช่น ชิ้น FB และ HD ในรูปบน) ตัดออกได้ทันทีไม่ต้องเสียเวลาตั้งสมการ!',
    },
  });
}

function renderPage15CentroidInertia() {
  const svg = `
  <svg viewBox="0 0 600 228" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p15-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
      <marker id="p15-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="216" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- === 1. RECTANGLE === -->
    <rect x="18" y="18" width="180" height="192" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/>
    <text x="108" y="36" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1e40af">1. สี่เหลี่ยมผืนผ้า</text>

    <!-- Rectangle shape -->
    <rect x="62" y="52" width="76" height="110" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
    <!-- Centroid axes -->
    <line x1="48" y1="107" x2="152" y2="107" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="100" y1="44" x2="100" y2="170" stroke="#64748b" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="100" cy="107" r="3.6" fill="#dc2626"/>
    <text x="107" y="102" font-size="9.5" font-weight="700" fill="#dc2626">C</text>
    <text x="155" y="110" font-size="8.8" font-weight="700" fill="#dc2626">x</text>

    <!-- Dim h (left) -->
    <line x1="42" y1="54" x2="42" y2="160" stroke="#475569" stroke-width="1" marker-start="url(#p15-dim)" marker-end="url(#p15-dim)"/>
    <text x="33" y="111" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#0e2240">h</text>
    <!-- Dim y_bar = h/2 (right) -->
    <line x1="150" y1="109" x2="150" y2="160" stroke="#dc2626" stroke-width="1" marker-start="url(#p15-red)" marker-end="url(#p15-red)"/>
    <text x="172" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">&#563; = h/2</text>
    <!-- Dim b (bottom) -->
    <line x1="64" y1="176" x2="136" y2="176" stroke="#475569" stroke-width="1" marker-start="url(#p15-dim)" marker-end="url(#p15-dim)"/>
    <text x="100" y="191" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#0e2240">b</text>

    <!-- === 2. RIGHT TRIANGLE === -->
    <rect x="210" y="18" width="180" height="192" rx="10" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.4"/>
    <text x="300" y="36" text-anchor="middle" font-size="11.2" font-weight="700" fill="#065f46">2. สามเหลี่ยมมุมฉาก</text>

    <!-- Right triangle: base (254,162)-(338,162), top (254,52) -->
    <!-- Centroid C = (254 + 84/3, 162 - 110/3) = (282, 125.3) -->
    <polygon points="254,52 254,162 338,162" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/>
    <!-- Right-angle symbol -->
    <polyline points="254,152 264,152 264,162" fill="none" stroke="#059669" stroke-width="1.2"/>
    <!-- Centroid axes -->
    <line x1="242" y1="125.3" x2="348" y2="125.3" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="282" y1="68" x2="282" y2="170" stroke="#64748b" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="282" cy="125.3" r="3.6" fill="#dc2626"/>
    <text x="289" y="120" font-size="9.5" font-weight="700" fill="#dc2626">C</text>

    <!-- Dim h (left) -->
    <line x1="236" y1="54" x2="236" y2="160" stroke="#475569" stroke-width="1" marker-start="url(#p15-dim)" marker-end="url(#p15-dim)"/>
    <text x="226" y="111" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#0e2240">h</text>
    <!-- Dim y_bar = h/3 (right) -->
    <line x1="348" y1="127" x2="348" y2="160" stroke="#dc2626" stroke-width="1" marker-start="url(#p15-red)" marker-end="url(#p15-red)"/>
    <text x="369" y="147" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">&#563; = h/3</text>
    <!-- Dim x_bar = b/3 (bottom upper) -->
    <line x1="256" y1="173" x2="280" y2="173" stroke="#dc2626" stroke-width="1" marker-start="url(#p15-red)" marker-end="url(#p15-red)"/>
    <text x="307" y="176" font-size="9" font-weight="700" fill="#dc2626">x&#772; = b/3</text>
    <!-- Dim b (bottom lower) -->
    <line x1="256" y1="189" x2="336" y2="189" stroke="#475569" stroke-width="1" marker-start="url(#p15-dim)" marker-end="url(#p15-dim)"/>
    <text x="296" y="202" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#0e2240">b</text>

    <!-- === 3. CIRCLE === -->
    <rect x="402" y="18" width="180" height="192" rx="10" fill="#ffffff" stroke="#fed7aa" stroke-width="1.4"/>
    <text x="492" y="36" text-anchor="middle" font-size="11.2" font-weight="700" fill="#c2410c">3. วงกลม</text>

    <!-- Circle centered at (492, 108), r = 50 -->
    <circle cx="492" cy="108" r="50" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
    <!-- Centroid axes -->
    <line x1="430" y1="108" x2="554" y2="108" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="492" y1="48" x2="492" y2="168" stroke="#64748b" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="492" cy="108" r="3.6" fill="#dc2626"/>
    <text x="480" y="102" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">C</text>

    <!-- Radius arrow -->
    <line x1="492" y1="108" x2="526" y2="74" stroke="#0e2240" stroke-width="1.5" marker-end="url(#p15-dim)"/>
    <text x="518" y="96" font-size="10.5" font-style="italic" font-weight="700" fill="#0e2240">r</text>

    <!-- Dim d (bottom) -->
    <line x1="444" y1="175" x2="540" y2="175" stroke="#475569" stroke-width="1" marker-start="url(#p15-dim)" marker-end="url(#p15-dim)"/>
    <line x1="442" y1="112" x2="442" y2="180" stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="2 2"/>
    <line x1="542" y1="112" x2="542" y2="180" stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="2 2"/>
    <text x="492" y="191" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#0e2240">d = 2r</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'III',
    sectionName: 'กลศาสตร์วิศวกรรม',
    badge: 'กลศาสตร์',
    title: 'จุดศูนย์ถ่วงและโมเมนต์ความเฉื่อย',
    subtitle: 'สมบัติเรขาคณิตหน้าตัดที่ต้องใช้ซ้ำในกำลังวัสดุ คอนกรีตเสริมเหล็ก และออกแบบโครงสร้างเหล็ก',
    pageNum: '15',
    bodyHtml: `
      <div class="diagram-box">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">รูปทรงหน้าตัด</th>
              <th style="width:17%;">พื้นที่ (A)</th>
              <th style="width:18%;">&#563; (จากฐาน)</th>
              <th style="width:21%;">I<span class="sub">x</span> (รอบแกนสะเทิน)</th>
              <th style="width:17%;">I<span class="sub">base</span> (รอบฐาน)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">สี่เหลี่ยมผืนผ้า (b &times; h)</td>
              <td class="col-formula">b &middot; h</td>
              <td class="col-formula">h / 2</td>
              <td class="col-formula">bh<span class="sup">3</span> / 12</td>
              <td class="col-formula">bh<span class="sup">3</span> / 3</td>
            </tr>
            <tr>
              <td class="col-key">สามเหลี่ยม (ฐาน b, สูง h)</td>
              <td class="col-formula">&frac12; b &middot; h</td>
              <td class="col-formula">h / 3</td>
              <td class="col-formula">bh<span class="sup">3</span> / 36</td>
              <td class="col-formula">bh<span class="sup">3</span> / 12</td>
            </tr>
            <tr>
              <td class="col-key">วงกลม (เส้นผ่านศูนย์กลาง d)</td>
              <td class="col-formula">&pi;d<span class="sup">2</span> / 4</td>
              <td class="col-formula">d / 2 = r</td>
              <td class="col-formula">&pi;d<span class="sup">4</span> / 64 = &pi;r<span class="sup">4</span> / 4</td>
              <td class="col-formula">5&pi;d<span class="sup">4</span> / 64</td>
            </tr>
            <tr>
              <td class="col-key">ครึ่งวงกลม (รัศมี r)</td>
              <td class="col-formula">&pi;r<span class="sup">2</span> / 2</td>
              <td class="col-formula">4r / 3&pi;</td>
              <td class="col-formula">0.1098 r<span class="sup">4</span></td>
              <td class="col-formula">&pi;r<span class="sup">4</span> / 8</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">จุดศูนย์ถ่วงหน้าตัดประกอบ (Composite)</div>
          <p style="margin-bottom:4px;"><span class="math" style="font-size:10.5pt;color:#1e40af;">x&#772; = &Sigma;(A<span class="sub">i</span>x<span class="sub">i</span>) / &Sigma;A<span class="sub">i</span> &nbsp;|&nbsp; &#563; = &Sigma;(A<span class="sub">i</span>y<span class="sub">i</span>) / &Sigma;A<span class="sub">i</span></span></p>
          <p>แบ่งรูปตัว T หรือตัว I เป็นสี่เหลี่ยมย่อย (หากมีรูเจาะให้คิดพื้นที่ A เป็นค่า <strong>ติดลบ &minus;</strong>)</p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">ทฤษฎีแกนขนาน (Parallel Axis Theorem)</div>
          <p style="margin-bottom:4px;"><span class="math" style="font-size:10.8pt;color:#c2410c;">I = I<span class="sub">c</span> + A &middot; d<span class="sup">2</span></span></p>
          <p><span class="math">d = |y<span class="sub">i</span> &minus; &#563;|</span> คือระยะห่างจากแกนศูนย์ถ่วงชิ้นย่อยถึงแกนรวม (ค่า I รอบแกนสะเทินจะ <strong>น้อยที่สุดเสมอ</strong>)</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: '<strong>ตัวอย่าง:</strong> คานหน้าตัดสี่เหลี่ยม <strong>20 &times; 30 ซม.</strong> (b = 20, h = 30) จะได้ <strong>I<span class="sub">x</span> = 20 &times; 30<span class="sup">3</span> / 12 = 45,000 ซม.<span class="sup">4</span></strong><br/>ความลึก <strong>h ยกกำลังสาม</strong>! คานวางตั้ง (20&times;30) จึงต้านการดัดได้มากกว่าวางนอน (30&times;20 &rArr; I = 20,000 ซม.<span class="sup">4</span>) ถึง <strong>2.25 เท่า</strong>',
    },
  });
}

function renderPage16Friction() {
  const svg = `
  <svg viewBox="0 0 600 248" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p16-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p16-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p16-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="p16-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="236" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- === LEFT PANEL: INCLINED PLANE (30 degrees) === -->
    <rect x="18" y="18" width="278" height="212" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="157" y="36" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0e2240">1. วัตถุบนพื้นเอียงมุม &#952; (FBD)</text>

    <!-- Inclined ramp: (34,208) - (274,208) - (274,69.4) [exact 30 deg] -->
    <polygon points="34,208 274,208 274,69.4" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
    <!-- Angle arc theta at (34,208) -->
    <path d="M 76 208 A 42 42 0 0 0 70.4 187" fill="none" stroke="#0e2240" stroke-width="1.3"/>
    <text x="84" y="202" font-size="11" font-weight="700" fill="#0e2240">&#952;</text>

    <!-- Block centered on ramp at B(153.5, 139) rotated -30 deg -->
    <g transform="translate(153.5, 139) rotate(-30)">
      <rect x="-26" y="-32" width="52" height="32" rx="3" fill="#dbeafe" stroke="#0e2240" stroke-width="1.6"/>
      <text x="0" y="-12" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">m</text>
    </g>

    <!-- Exact centroid G = (145.5, 125.1) -->
    <circle cx="145.5" cy="125.1" r="2.8" fill="#dc2626"/>

    <!-- Parallelogram dashed closing lines for W = W cos theta + W sin theta -->
    <line x1="114.3" y1="143.1" x2="145.5" y2="197.1" stroke="#fca5a5" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="176.7" y1="179.1" x2="145.5" y2="197.1" stroke="#fca5a5" stroke-width="1" stroke-dasharray="3 2"/>

    <!-- W sin theta (down-slope, red dashed) -->
    <line x1="145.5" y1="125.1" x2="116" y2="142.1" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#p16-red)"/>
    <text x="68" y="139" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">W sin &#952;</text>

    <!-- W cos theta (into ramp, red dashed) -->
    <line x1="145.5" y1="125.1" x2="175.2" y2="176.5" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#p16-red)"/>
    <text x="216" y="182" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">W cos &#952;</text>

    <!-- Weight W (straight down, solid red) -->
    <line x1="145.5" y1="125.1" x2="145.5" y2="194" stroke="#dc2626" stroke-width="2.3" marker-end="url(#p16-red)"/>
    <text x="134" y="198" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">W</text>
    <!-- Small theta angle between W and W cos theta -->
    <path d="M 145.5 151 A 26 26 0 0 0 158.5 147.6" fill="none" stroke="#dc2626" stroke-width="1"/>
    <text x="155" y="160" font-size="8.8" font-weight="700" fill="#dc2626">&#952;</text>

    <!-- Normal Force N (outward normal from block top (137.5, 111.3) to (115.5, 73.2)) -->
    <line x1="137.5" y1="111.3" x2="117" y2="75.8" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p16-blue)"/>
    <text x="108" y="75" text-anchor="end" font-size="11.5" font-weight="700" fill="#2563eb">N</text>

    <!-- Friction Force f = mu N (up-slope along contact from (176, 126) to (222, 99.4)) -->
    <line x1="176" y1="126" x2="219" y2="101.2" stroke="#059669" stroke-width="2.2" marker-end="url(#p16-green)"/>
    <text x="221" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="#059669">f = &#956;N</text>

    <!-- === RIGHT PANEL: FRICTION GRAPH === -->
    <rect x="306" y="18" width="276" height="212" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.4"/>
    <text x="444" y="36" text-anchor="middle" font-size="11.2" font-weight="700" fill="#1d4ed8">2. กราฟแรงเสียดทาน (f) กับแรงดึง (P)</text>

    <!-- Shaded regions under graph (origin at 358, 194) -->
    <!-- Static region: (358,194) -> (450,86) -> (450,194) -->
    <polygon points="358,194 450,86 450,194" fill="#dbeafe" fill-opacity="0.65"/>
    <!-- Kinetic region: (450,194) -> (450,118) -> (560,118) -> (560,194) -->
    <polygon points="450,194 450,118 560,118 560,194" fill="#d1fae5" fill-opacity="0.65"/>

    <!-- Vertical dashed separator at impending motion x=450 -->
    <line x1="450" y1="74" x2="450" y2="194" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 2"/>

    <!-- Horizontal dashed reference lines to y-axis -->
    <line x1="358" y1="86" x2="450" y2="86" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="358" y1="118" x2="450" y2="118" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>

    <!-- Axes -->
    <line x1="358" y1="194" x2="568" y2="194" stroke="#334155" stroke-width="1.6" marker-end="url(#p16-dark)"/>
    <line x1="358" y1="194" x2="358" y2="52" stroke="#334155" stroke-width="1.6" marker-end="url(#p16-dark)"/>
    <text x="556" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">แรงดึง (P)</text>
    <text x="358" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">f</text>

    <!-- Y-axis tick labels -->
    <text x="353" y="89" text-anchor="end" font-size="9.2" font-weight="700" fill="#dc2626">&#956;ₛN</text>
    <text x="353" y="121" text-anchor="end" font-size="9.2" font-weight="700" fill="#059669">&#956;ₖN</text>

    <!-- Friction curve -->
    <path d="M 358 194 L 450 86 C 453 96, 456 118, 464 118 L 558 118" fill="none" stroke="#0e2240" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- Peak impending motion dot -->
    <circle cx="450" cy="86" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>

    <!-- Labels inside graph -->
    <text x="456" y="65" font-size="9.5" font-weight="700" fill="#dc2626">จวนเคลื่อนที่</text>
    <text x="456" y="77" font-size="9" font-weight="700" fill="#dc2626">fₘₐₓ = &#956;ₛN</text>

    <text x="414" y="160" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e40af">ช่วงสถิต</text>
    <text x="414" y="173" text-anchor="middle" font-size="8.8" fill="#1e40af">(f = P)</text>

    <text x="508" y="152" text-anchor="middle" font-size="9.2" font-weight="700" fill="#065f46">ช่วงจลน์ (ไถล)</text>
    <text x="508" y="166" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">fₖ = &#956;ₖN</text>

    <text x="450" y="210" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">เริ่มไถล</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'III',
    sectionName: 'กลศาสตร์วิศวกรรม',
    badge: 'กลศาสตร์',
    title: 'แรงเสียดทาน',
    subtitle: 'แรงต้านการเคลื่อนที่ตามแนวผิวสัมผัส ต้องแยกให้ออกระหว่างหยุดนิ่ง จวนไถล และกำลังไถล',
    pageNum: '16',
    bodyHtml: `
      <div class="diagram-box">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อ / สภาวะ</th>
              <th style="width:32%;">สูตรสำคัญ</th>
              <th style="width:44%;">จุดเน้นและกับดักข้อสอบ กว.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">แรงเสียดทานสถิต (Static)</td>
              <td class="col-formula">f &le; &mu;<span class="sub">s</span>N &nbsp;|&nbsp; f<span class="sub">max</span> = &mu;<span class="sub">s</span>N</td>
              <td>ใช้ <span class="math">f = &mu;<span class="sub">s</span>N</span> เฉพาะตอน <strong>จวนเคลื่อนที่</strong> เท่านั้น (ถ้าหยุดนิ่งธรรมดา <span class="math">f = P</span>)</td>
            </tr>
            <tr>
              <td class="col-key">แรงเสียดทานจลน์ (Kinetic)</td>
              <td class="col-formula">f<span class="sub">k</span> = &mu;<span class="sub">k</span>N &nbsp;(&mu;<span class="sub">s</span> &gt; &mu;<span class="sub">k</span>)</td>
              <td>เมื่อวัตถุเริ่มไถล แรงต้านจะลดลงและคงที่ที่ค่า <span class="math">&mu;<span class="sub">k</span>N</span></td>
            </tr>
            <tr>
              <td class="col-key">มุมเสียดทาน (Angle)</td>
              <td class="col-formula">&phi;<span class="sub">s</span> = tan<span class="sup">&minus;1</span>(&mu;<span class="sub">s</span>)</td>
              <td>วัตถุบนพื้นเอียงจะเริ่มไถลลงเองเมื่อมุมเอียง <span class="math">&theta; = &phi;<span class="sub">s</span></span> (หรือ <span class="math">tan&thinsp;&theta; = &mu;<span class="sub">s</span></span>)</td>
            </tr>
            <tr>
              <td class="col-key">เช็กไถล vs พลิกคว่ำ</td>
              <td class="col-formula">P<span class="sub">ไถล</span> = &mu;<span class="sub">s</span>W &nbsp;|&nbsp; P<span class="sub">คว่ำ</span> = Wb / 2h</td>
              <td>เปรียบเทียบ 2 ค่า: <strong>แรง P ค่าใดน้อยกว่า เหตุการณ์นั้นเกิดก่อน!</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        จำง่าย: แรงเสียดทานสถิตสูงกว่าจลน์เสมอ (&mu;<span class="sub">s</span> &gt; &mu;<span class="sub">k</span>) และมีทิศตรงข้ามกับแนวโน้มการไถลเสมอ
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ — ตัวอย่างโจทย์พื้นเอียง',
      html: 'กล่องหนัก <strong>W = 100 N</strong> วางบนพื้นเอียง <strong>30&deg;</strong> (&mu;<span class="sub">s</span> = 0.40): แรงฉุดลงพื้นเอียง <strong>W sin 30&deg; = 50 N</strong>, แรงตั้งฉาก <strong>N = W cos 30&deg; = 86.6 N</strong><br/>แรงเสียดทานต้านสูงสุด <strong>f<span class="sub">max</span> = 0.40 &times; 86.6 = 34.6 N</strong> &lt; 50 N &rArr; <strong>กล่องไถลลง!</strong> (ต้องดันขึ้นอย่างน้อย 50 &minus; 34.6 = <strong>15.4 N</strong> เพื่อพยุงไว้)',
    },
  });
}

function renderPage17StressStrain() {
  const svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p17-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p17-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
      </marker>
      <pattern id="p17-wall" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#e2e8f0"/>
        <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.3"/>
      </pattern>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- === LEFT PANEL: AXIAL BAR === -->
    <rect x="18" y="18" width="246" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="141" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">1. แท่งรับแรงตามแนวแกน</text>

    <!-- Fixed wall -->
    <rect x="30" y="64" width="14" height="72" fill="url(#p17-wall)"/>
    <line x1="44" y1="64" x2="44" y2="136" stroke="#0e2240" stroke-width="1.8"/>

    <!-- Original bar -->
    <rect x="44" y="84" width="124" height="32" fill="#bfdbfe" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Cross-section slice indicator -->
    <ellipse cx="104" cy="100" rx="5" ry="16" fill="#93c5fd" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="2 2"/>
    <text x="104" y="75" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">พื้นที่หน้าตัด A</text>

    <!-- Elongated delta L -->
    <rect x="168" y="86" width="30" height="28" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 2"/>

    <!-- Axial force P -->
    <line x1="198" y1="100" x2="246" y2="100" stroke="#dc2626" stroke-width="2.5" marker-end="url(#p17-red)"/>
    <text x="226" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">P</text>

    <!-- Dimension L and Delta L -->
    <line x1="46" y1="138" x2="166" y2="138" stroke="#475569" stroke-width="1.1" marker-start="url(#p17-dark)" marker-end="url(#p17-dark)"/>
    <line x1="168" y1="118" x2="168" y2="145" stroke="#64748b" stroke-width="0.9"/>
    <text x="106" y="152" text-anchor="middle" font-size="10.5" font-style="italic" font-weight="700" fill="#0e2240">L</text>

    <line x1="170" y1="138" x2="196" y2="138" stroke="#dc2626" stroke-width="1.1" marker-start="url(#p17-red)" marker-end="url(#p17-red)"/>
    <line x1="198" y1="118" x2="198" y2="145" stroke="#dc2626" stroke-width="0.9"/>
    <text x="184" y="152" text-anchor="middle" font-size="10.2" font-weight="700" fill="#dc2626">&#916;L</text>

    <!-- Mini formula box at bottom -->
    <rect x="28" y="166" width="226" height="36" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="141" y="181" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e40af">&#963; = P / A &nbsp;&nbsp;|&nbsp;&nbsp; &#949; = &#916;L / L</text>
    <text x="141" y="196" text-anchor="middle" font-size="10" font-weight="700" fill="#0e2240">ระยะยืดหด: &nbsp;&#948; = PL / AE</text>

    <!-- === RIGHT PANEL: STRESS-STRAIN CURVE (STRUCTURAL STEEL) === -->
    <rect x="274" y="18" width="308" height="196" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.4"/>
    <text x="428" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">2. กราฟหน่วยแรง–ความเครียด (เหล็กโครงสร้าง)</text>

    <!-- Elastic region shading -->
    <polygon points="316,184 358,104 358,184" fill="#dbeafe" fill-opacity="0.7"/>
    <!-- Plastic region light shading -->
    <path d="M 358 184 L 358 104 C 366 102, 382 109, 408 107 C 440 105, 466 64, 498 64 C 522 64, 538 78, 550 92 L 550 184 Z" fill="#fef3c7" fill-opacity="0.38"/>

    <!-- Dashed horizontal guide lines to y-axis -->
    <line x1="316" y1="104" x2="358" y2="104" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="316" y1="64" x2="498" y2="64" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="358" y1="104" x2="358" y2="184" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 2"/>

    <!-- Axes -->
    <line x1="316" y1="184" x2="568" y2="184" stroke="#334155" stroke-width="1.6" marker-end="url(#p17-dark)"/>
    <line x1="316" y1="184" x2="316" y2="46" stroke="#334155" stroke-width="1.6" marker-end="url(#p17-dark)"/>
    <text x="564" y="198" text-anchor="end" font-size="10" font-weight="700" fill="#334155">&#949;</text>
    <text x="303" y="52" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">&#963;</text>

    <!-- Y-axis stress labels -->
    <text x="311" y="107" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">&#963;ᵧ</text>
    <text x="311" y="67" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">&#963;ᵤ</text>

    <!-- Stress-Strain curve -->
    <path d="M 316 184 L 358 104 C 366 102, 382 109, 408 107 C 440 105, 466 64, 498 64 C 522 64, 538 78, 550 92" fill="none" stroke="#0e2240" stroke-width="2.4" stroke-linecap="round"/>

    <!-- Slope = E triangle -->
    <polyline points="328,161 344,161 344,131" fill="none" stroke="#2563eb" stroke-width="1.2"/>
    <text x="372" y="152" font-size="9.5" font-weight="700" fill="#1e40af">ความชัน = E</text>
    <line x1="368" y1="149" x2="346" y2="149" stroke="#2563eb" stroke-width="1"/>

    <!-- Key points -->
    <circle cx="358" cy="104" r="3.8" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/>
    <text x="364" y="94" font-size="9.2" font-weight="700" fill="#2563eb">จุดคราก (Yield)</text>

    <circle cx="498" cy="64" r="3.8" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>
    <text x="498" y="53" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">จุดประลัย (Ultimate)</text>

    <!-- Fracture X mark -->
    <circle cx="550" cy="92" r="3.5" fill="#ea580c" stroke="#ffffff" stroke-width="1"/>
    <text x="548" y="110" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ea580c">จุดขาด</text>

    <!-- Region labels along bottom -->
    <text x="337" y="198" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e40af">Elastic</text>
    <text x="454" y="198" text-anchor="middle" font-size="8.8" font-weight="700" fill="#92400e">ช่วงพลาสติก (Plastic / คืนรูปไม่หมด)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'IV',
    sectionName: 'กำลังวัสดุ',
    badge: 'กำลังวัสดุ',
    title: 'หน่วยแรงและความเครียด',
    subtitle: 'ความสัมพันธ์ระหว่างแรงภายนอก พื้นที่หน้าตัด และการเปลี่ยนรูปของวัสดุวิศวกรรม',
    pageNum: '17',
    bodyHtml: `
      <div class="diagram-box">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:29%;">ปริมาณ / กฎสำคัญ</th>
              <th style="width:31%;">สูตรคำนวณ</th>
              <th style="width:40%;">หน่วยและความหมายที่ต้องจำ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">หน่วยแรงตั้งฉาก (Normal Stress)</td>
              <td class="col-formula">&sigma; = P / A</td>
              <td>แรงตั้งฉากหน้าตัด (ksc = กก./ซม.<span class="sup">2</span>, MPa = N/มม.<span class="sup">2</span>)</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยแรงเฉือน (Shear Stress)</td>
              <td class="col-formula">&tau; = V / A</td>
              <td>แรงขนานหน้าตัด (เช่น สลักเกลียวเดี่ยว / คู่)</td>
            </tr>
            <tr>
              <td class="col-key">ความเครียด (Normal Strain)</td>
              <td class="col-formula">&epsilon; = &Delta;L / L</td>
              <td>อัตราส่วนการยืด–หด (ไม่มีหน่วย เช่น มม./มม.)</td>
            </tr>
            <tr>
              <td class="col-key">กฎของฮุค (Hooke&apos;s Law)</td>
              <td class="col-formula">E = &sigma; / &epsilon;</td>
              <td>ใช้เฉพาะช่วง Elastic (เหล็ก E &approx; 2.04&times;10<span class="sup">6</span> ksc หรือ 200 GPa)</td>
            </tr>
            <tr>
              <td class="col-key">การเปลี่ยนรูปตามแนวแกน</td>
              <td class="col-formula">&delta; = PL / AE</td>
              <td>ต้องใช้หน่วยสอดคล้องกันทั้งสมการ (กก.&ndash;ซม. หรือ N&ndash;มม.)</td>
            </tr>
            <tr>
              <td class="col-key">ปัวซง (&nu;) &amp; ความร้อน (&sigma;<span class="sub">T</span>)</td>
              <td class="col-formula">&nu; = &minus;&epsilon;<span class="sub">lat</span>/&epsilon;<span class="sub">long</span> &nbsp;|&nbsp; &sigma;<span class="sub">T</span> = E&alpha;&Delta;T</td>
              <td>เหล็ก &nu; &approx; 0.3 &middot; เกิด &sigma;<span class="sub">T</span> เมื่อยึดปลายไม่ให้ยืด–หดอิสระ</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        แปลงหน่วยไวในห้องสอบ: &nbsp; 1 MPa = 1 N/มม.<span class="sup">2</span> &approx; 10.2 ksc &nbsp;|&nbsp; 1 GPa = 1,000 MPa &nbsp;|&nbsp; E<span class="sub">steel</span> = 2.04 &times; 10<span class="sup">6</span> ksc
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ — ตัวอย่างคำนวณระยะยืด δ = PL / AE',
      html: 'เหล็กเส้นหน้าตัด <strong>A = 2 ซม.<span class="sup">2</span></strong> ยาว <strong>L = 200 ซม.</strong> รับแรงดึง <strong>P = 4,080 กก.</strong> (E = 2.04 &times; 10<span class="sup">6</span> ksc)<br/>จะได้ระยะยืด <strong>&delta; = (4,080 &times; 200) &divide; (2 &times; 2.04 &times; 10<span class="sup">6</span>) = 0.20 ซม. (2 มม.)</strong> (ตรวจหน่วยแรง &sigma; = 2,040 ksc &lt; f<span class="sub">y</span> ยังอยู่ในช่วงยืดหยุ่น)',
    },
  });
}

function renderPage18SfdBmd() {
  const svg = `
  <svg viewBox="0 0 600 308" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p18-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p18-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p18-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="296" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- Background white strip for 3 tiers -->
    <rect x="16" y="14" width="568" height="280" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>

    <!-- Vertical alignment dashed guide lines: A=122, P=210, V=0 at 276, B=474 -->
    <line x1="122" y1="78" x2="122" y2="282" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="210" y1="78" x2="210" y2="282" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="474" y1="78" x2="474" y2="282" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
    <!-- Highlight alignment line at V=0 -> M_max (x=276) -->
    <line x1="276" y1="142" x2="276" y2="282" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>

    <!-- Horizontal tier dividers -->
    <line x1="26" y1="104" x2="574" y2="104" stroke="#f1f5f9" stroke-width="1.2"/>
    <line x1="26" y1="204" x2="574" y2="204" stroke="#f1f5f9" stroke-width="1.2"/>

    <!-- ==================== TIER 1: BEAM & LOADS ==================== -->
    <text x="28" y="54" font-size="10.8" font-weight="700" fill="#0e2240">1. น้ำหนักบรรทุก</text>
    <text x="28" y="68" font-size="9.2" fill="#64748b">(Load: w, P)</text>

    <!-- UDL w across span 122..474 -->
    <line x1="122" y1="42" x2="474" y2="42" stroke="#dc2626" stroke-width="1.4"/>
    <text x="358" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">w (น้ำหนักแผ่สม่ำเสมอ)</text>
    <g stroke="#dc2626" stroke-width="1.2" marker-end="url(#p18-red)">
      <line x1="132" y1="42" x2="132" y2="62"/><line x1="166" y1="42" x2="166" y2="62"/>
      <line x1="244" y1="42" x2="244" y2="62"/><line x1="278" y1="42" x2="278" y2="62"/>
      <line x1="312" y1="42" x2="312" y2="62"/><line x1="346" y1="42" x2="346" y2="62"/>
      <line x1="380" y1="42" x2="380" y2="62"/><line x1="414" y1="42" x2="414" y2="62"/>
      <line x1="448" y1="42" x2="448" y2="62"/><line x1="468" y1="42" x2="468" y2="62"/>
    </g>
    <!-- Point Load P at x=210 -->
    <line x1="210" y1="20" x2="210" y2="62" stroke="#0e2240" stroke-width="2.4" marker-end="url(#p18-dark)"/>
    <text x="220" y="32" font-size="11.5" font-weight="700" fill="#0e2240">P</text>

    <!-- Beam bar -->
    <rect x="116" y="65" width="364" height="10" rx="2" fill="#93c5fd" stroke="#0e2240" stroke-width="1.4"/>
    <!-- Pin A -->
    <polygon points="122,75 114,87 130,87" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
    <text x="108" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">Rₐ</text>
    <!-- Roller B -->
    <polygon points="474,75 466,85 482,85" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
    <circle cx="470" cy="87.2" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
    <circle cx="478" cy="87.2" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
    <text x="488" y="96" font-size="9.5" font-weight="700" fill="#2563eb">Rᵦ</text>

    <!-- Right note Tier 1 -->
    <text x="492" y="54" font-size="9" font-weight="700" fill="#475569">คานช่วงเดียว</text>
    <text x="492" y="67" font-size="8.6" fill="#64748b">รับทั้ง w และ P</text>

    <!-- ==================== TIER 2: SFD (V) ==================== -->
    <text x="28" y="148" font-size="10.8" font-weight="700" fill="#1d4ed8">2. แผนภาพแรงเฉือน</text>
    <text x="28" y="162" font-size="9.2" font-weight="700" fill="#2563eb">(SFD : V)</text>

    <!-- SFD positive shaded polygon (blue): (122,158) -> (122,123) -> (210,136) -> (210,148) -> (276,158) -->
    <polygon points="122,158 122,123 210,136 210,148 276,158" fill="#dbeafe" fill-opacity="0.85"/>
    <!-- SFD negative shaded polygon (red): (276,158) -> (474,187) -> (474,158) -->
    <polygon points="276,158 474,187 474,158" fill="#fee2e2" fill-opacity="0.85"/>

    <!-- SFD zero baseline -->
    <line x1="112" y1="158" x2="484" y2="158" stroke="#334155" stroke-width="1.3"/>
    <!-- SFD outline -->
    <polyline points="122,158 122,123 210,136 210,148 276,158 474,187 474,158" fill="none" stroke="#0e2240" stroke-width="2" stroke-linejoin="round"/>

    <!-- SFD signs and key labels -->
    <text x="158" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">+</text>
    <text x="412" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">&minus;</text>
    <text x="115" y="126" text-anchor="end" font-size="9.2" font-weight="700" fill="#2563eb">+Rₐ</text>
    <text x="480" y="191" font-size="9.2" font-weight="700" fill="#dc2626">&minus;Rᵦ</text>

    <!-- Jump annotation at P -->
    <text x="215" y="132" font-size="8.6" font-weight="700" fill="#0e2240">กระโดดลง = P</text>

    <!-- V = 0 highlight dot -->
    <circle cx="276" cy="158" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/>
    <rect x="284" y="137" width="44" height="16" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
    <text x="306" y="148.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">V = 0</text>

    <!-- Right note Tier 2 -->
    <text x="492" y="146" font-size="9" font-weight="700" fill="#1e40af">dV/dx = &minus;w</text>
    <text x="492" y="160" font-size="8.5" fill="#475569">เส้นตรงลาดลง</text>
    <text x="492" y="172" font-size="8.5" fill="#475569">(Slope = &minus;w)</text>

    <!-- ==================== TIER 3: BMD (M) ==================== -->
    <text x="28" y="246" font-size="10.8" font-weight="700" fill="#065f46">3. แผนภาพโมเมนต์ดัด</text>
    <text x="28" y="260" font-size="9.2" font-weight="700" fill="#059669">(BMD : M)</text>

    <!-- Exact 3-piece parabolic BMD shaded green (baseline y=280, peak M_max at (276, 220)) -->
    <path d="M 122 280 Q 166 247 210 227 Q 243 220 276 220 Q 375 220 474 280 Z" fill="#d1fae5" fill-opacity="0.85"/>
    <!-- BMD baseline -->
    <line x1="112" y1="280" x2="484" y2="280" stroke="#334155" stroke-width="1.3"/>
    <!-- BMD curve outline -->
    <path d="M 122 280 Q 166 247 210 227 Q 243 220 276 220 Q 375 220 474 280" fill="none" stroke="#059669" stroke-width="2.3"/>

    <!-- M_max peak dot at (276, 220) -->
    <circle cx="276" cy="220" r="4.2" fill="#059669" stroke="#ffffff" stroke-width="1.3"/>
    <!-- Horizontal tangent line at M_max -->
    <line x1="252" y1="220" x2="300" y2="220" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
    <rect x="286" y="207" width="96" height="17" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/>
    <text x="334" y="219" text-anchor="middle" font-size="9.2" font-weight="700" fill="#065f46">Mₘₐₓ (ตรงจุด V=0)</text>

    <!-- BMD positive sign & area hint -->
    <text x="276" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">+M (พาราโบลา)</text>

    <!-- Right note Tier 3 -->
    <text x="492" y="242" font-size="9" font-weight="700" fill="#065f46">dM/dx = V</text>
    <text x="492" y="256" font-size="8.5" fill="#475569">&Delta;M = พื้นที่ V</text>
    <text x="492" y="268" font-size="8.5" fill="#dc2626" font-weight="700">V=0 &rArr; Mₘₐₓ</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'IV',
    sectionName: 'กำลังวัสดุ',
    badge: 'กำลังวัสดุ',
    title: 'แรงเฉือนและโมเมนต์ดัด',
    subtitle: 'เชื่อมโยงกราฟน้ำหนักบรรทุก (w) &rarr; แรงเฉือน (SFD) &rarr; โมเมนต์ดัด (BMD) ให้แม่นในภาพเดียว',
    pageNum: '18',
    bodyHtml: `
      <div class="diagram-box" style="margin-top:-1mm;">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">ความสัมพันธ์หลัก</th>
              <th style="width:27%;">สูตรคณิตศาสตร์</th>
              <th style="width:49%;">ผลต่อรูปร่างกราฟ SFD และ BMD</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ความชันกราฟ SFD</td>
              <td class="col-formula">dV / dx = &minus;w(x)</td>
              <td>มีน้ำหนักแผ่ลง (&minus;w) &rArr; กราฟ V <strong>ลาดลง</strong>; ช่วงไม่มีโหลด &rArr; กราฟ V <strong>นอนราบ</strong></td>
            </tr>
            <tr>
              <td class="col-key">การเปลี่ยนค่าแรงเฉือน</td>
              <td class="col-formula">&Delta;V = &minus;&int; w dx</td>
              <td><span class="math">&Delta;V</span> = พื้นที่กราฟ w &middot; <strong>เจอแรงจุด P &rArr; กราฟ SFD กระโดด</strong> ขึ้น/ลงเท่ากับ P</td>
            </tr>
            <tr>
              <td class="col-key">ความชันกราฟ BMD</td>
              <td class="col-formula">dM / dx = V(x)</td>
              <td>V &gt; 0 กราฟ M พุ่งขึ้น, V &lt; 0 กราฟ M ลดลง &middot; <strong>จุดที่ V = 0 คือจุดเกิด M<span class="sub">max</span></strong></td>
            </tr>
            <tr>
              <td class="col-key">การเปลี่ยนค่าโมเมนต์</td>
              <td class="col-formula">&Delta;M = &int; V dx</td>
              <td><span class="math">&Delta;M</span> = พื้นที่ใต้กราฟ SFD &middot; <strong>เจอโมเมนต์คู่ควบ M<span class="sub">0</span> &rArr; กราฟ BMD กระโดด</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ — กฎทองหา Mmax ไวที่สุด',
      html: 'ไม่ต้องเสียเวลาเขียนสมการคานทุกช่วง! แค่หาตำแหน่งที่ <strong>V = 0</strong> บนกราฟ SFD แล้วคำนวณ <strong>พื้นที่ใต้กราฟ SFD</strong> จากปลายคานถึงจุดนั้นก็จะได้ <strong>M<span class="sub">max</span></strong> ทันที (จำลำดับดีกรี: โหลดแผ่คงที่ w &rArr; SFD เส้นตรง &rArr; BMD โค้งพาราโบลา)',
    },
  });
}

function renderPage20BendingShearStress() {
  const svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p20-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p20-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p20-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="p20-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="230" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- Three panel cards -->
    <rect x="16" y="16" width="170" height="210" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <rect x="196" y="16" width="196" height="210" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.3"/>
    <rect x="402" y="16" width="182" height="210" rx="10" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.3"/>

    <!-- Panel titles -->
    <text x="101" y="34" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">1. หน้าตัดคาน (b &times; h)</text>
    <text x="294" y="34" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e40af">2. หน่วยแรงดัด (&#963; = My/I)</text>
    <text x="493" y="34" text-anchor="middle" font-size="10.8" font-weight="700" fill="#065f46">3. หน่วยแรงเฉือน (&#964; = VQ/Ib)</text>

    <!-- Shared Neutral Axis (N.A.) across all 3 panels at y=126 -->
    <line x1="28" y1="126" x2="572" y2="126" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 3"/>

    <!-- === PANEL 1: CROSS SECTION === -->
    <rect x="64" y="58" width="66" height="136" fill="#dbeafe" stroke="#0e2240" stroke-width="1.8"/>
    <!-- N.A. tag -->
    <rect x="76" y="117" width="42" height="17" rx="4" fill="#ffffff" stroke="#fca5a5" stroke-width="1"/>
    <text x="97" y="129" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">N.A.</text>
    <!-- Dimension h (left) -->
    <line x1="46" y1="60" x2="46" y2="192" stroke="#475569" stroke-width="1.1" marker-start="url(#p20-dim)" marker-end="url(#p20-dim)"/>
    <text x="36" y="129" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#0e2240">h</text>
    <!-- Dimension c = h/2 (right) -->
    <line x1="144" y1="60" x2="144" y2="124" stroke="#1e40af" stroke-width="1.1" marker-start="url(#p20-blue)" marker-end="url(#p20-blue)"/>
    <text x="165" y="95" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">c = h/2</text>
    <!-- Dimension b (bottom) -->
    <line x1="66" y1="205" x2="128" y2="205" stroke="#475569" stroke-width="1.1" marker-start="url(#p20-dim)" marker-end="url(#p20-dim)"/>
    <text x="97" y="218" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#0e2240">b</text>

    <!-- === PANEL 2: LINEAR BENDING STRESS === -->
    <!-- Compression top triangle (blue) -->
    <polygon points="294,58 238,58 294,126" fill="#dbeafe" fill-opacity="0.85"/>
    <!-- Tension bottom triangle (red) -->
    <polygon points="294,126 350,194 294,194" fill="#fee2e2" fill-opacity="0.85"/>
    <!-- Vertical zero axis -->
    <line x1="294" y1="54" x2="294" y2="198" stroke="#334155" stroke-width="1.5"/>
    <!-- Compression arrows pushing right into section -->
    <g stroke="#2563eb" stroke-width="1.5" marker-end="url(#p20-blue)">
      <line x1="240" y1="62" x2="290" y2="62"/>
      <line x1="256" y1="82" x2="290" y2="82"/>
      <line x1="272" y1="102" x2="290" y2="102"/>
    </g>
    <!-- Tension arrows pulling right away from section -->
    <g stroke="#dc2626" stroke-width="1.5" marker-end="url(#p20-red)">
      <line x1="294" y1="150" x2="312" y2="150"/>
      <line x1="294" y1="170" x2="328" y2="170"/>
      <line x1="294" y1="190" x2="346" y2="190"/>
    </g>
    <!-- Diagonal linear stress edge -->
    <line x1="238" y1="58" x2="350" y2="194" stroke="#0e2240" stroke-width="2"/>
    <circle cx="294" cy="126" r="3.2" fill="#dc2626"/>

    <!-- Bending labels -->
    <text x="236" y="51" text-anchor="middle" font-size="9.2" font-weight="700" fill="#2563eb">&#963;ₘₐₓ (อัด C)</text>
    <text x="339" y="121" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">&#963; = 0 ที่ N.A.</text>
    <text x="350" y="210" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">&#963;ₘₐₓ (ดึง T)</text>
    <text x="246" y="213" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e40af">&#963;ₘₐₓ = Mc/I = M/S</text>

    <!-- === PANEL 3: PARABOLIC SHEAR STRESS === -->
    <!-- Exact quadratic parabola from (446,58) to (446,194), peak at (516,126) -> control x = 446 + 2*70 = 586 -->
    <path d="M 446 58 Q 586 126 446 194 Z" fill="#d1fae5" fill-opacity="0.88"/>
    <line x1="446" y1="54" x2="446" y2="198" stroke="#334155" stroke-width="1.5"/>
    <!-- Shear stress arrows inside parabola -->
    <g stroke="#059669" stroke-width="1.5" marker-end="url(#p20-green)">
      <line x1="446" y1="81" x2="484" y2="81"/>
      <line x1="446" y1="103" x2="506" y2="103"/>
      <line x1="446" y1="126" x2="514" y2="126"/>
      <line x1="446" y1="149" x2="506" y2="149"/>
      <line x1="446" y1="171" x2="484" y2="171"/>
    </g>
    <path d="M 446 58 Q 586 126 446 194" fill="none" stroke="#059669" stroke-width="2.2"/>
    <circle cx="516" cy="126" r="3.6" fill="#059669" stroke="#ffffff" stroke-width="1"/>

    <!-- Shear labels -->
    <text x="488" y="53" text-anchor="middle" font-size="8.8" font-weight="700" fill="#64748b">&#964; = 0 (ขอบบน)</text>
    <text x="548" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">&#964;ₘₐₓ</text>
    <text x="548" y="139" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">1.5 V/A</text>
    <text x="488" y="211" text-anchor="middle" font-size="8.8" font-weight="700" fill="#64748b">&#964; = 0 (ขอบล่าง)</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'IV',
    sectionName: 'กำลังวัสดุ',
    badge: 'กำลังวัสดุ',
    title: 'หน่วยแรงดัดและแรงเฉือนในคาน',
    subtitle: 'เปรียบเทียบการกระจายตัวและตำแหน่งวิกฤตของหน่วยแรงดัด (&sigma;) กับหน่วยแรงเฉือน (&tau;) บนหน้าตัด',
    pageNum: '20',
    bodyHtml: `
      <div class="diagram-box">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อเปรียบเทียบ</th>
              <th style="width:38%;">หน่วยแรงดัด (Bending Stress, &sigma;)</th>
              <th style="width:38%;">หน่วยแรงเฉือน (Shear Stress, &tau;)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">สูตรทั่วไป</td>
              <td class="col-formula">&sigma; = My / I &nbsp;&rArr;&nbsp; &sigma;<span class="sub">max</span> = Mc / I = M / S</td>
              <td class="col-formula">&tau; = VQ / (Ib) &nbsp;<span style="font-weight:400;">(Q = A&prime;&thinsp;&#563;&prime;)</span></td>
            </tr>
            <tr>
              <td class="col-key">หน้าตัดสี่เหลี่ยม (b &times; h)</td>
              <td class="col-formula">S = bh<span class="sup">2</span> / 6 &nbsp;&rArr;&nbsp; &sigma;<span class="sub">max</span> = 6M / bh<span class="sup">2</span></td>
              <td class="col-formula">&tau;<span class="sub">max</span> = 1.5 (V / A) = 3V / 2bh</td>
            </tr>
            <tr>
              <td class="col-key">ลักษณะการกระจายตัว</td>
              <td><strong>เชิงเส้น (Linear)</strong> &mdash; เพิ่มตามระยะ y จาก N.A.</td>
              <td><strong>พาราโบลา (Parabolic)</strong> &mdash; นูนสูงสุดตรงกลาง</td>
            </tr>
            <tr>
              <td class="col-key">จุดสูงสุด / จุดเป็นศูนย์</td>
              <td><strong>สูงสุดที่ขอบนอกสุด</strong> &middot; เป็น 0 ที่แกนสะเทิน (N.A.)</td>
              <td><strong>สูงสุดที่แกนสะเทิน (N.A.)</strong> &middot; เป็น 0 ที่ขอบนอก</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        โมดูลัสหน้าตัด: &nbsp; S = I / c &nbsp;|&nbsp; สี่เหลี่ยม: S = bh<span class="sup">2</span>/6 &nbsp;|&nbsp; วงกลม: S = &pi;d<span class="sup">3</span>/32 &nbsp;|&nbsp; เฉือนวงกลมตัน: &tau;<span class="sub">max</span> = (4/3)(V/A)
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ — ตำแหน่งสูงสุดตรงข้ามกันเสมอ!',
      html: '<strong>หน่วยแรงดัดสูงสุด (&sigma;<span class="sub">max</span>)</strong> เกิดที่ <strong>ผิวขอบบน–ล่างสุดของคาน</strong> (ตรง N.A. มี &sigma; = 0) จึงนิยมวางเหล็กเสริมไว้ใกล้ขอบล่าง/บน<br/>ส่วน <strong>หน่วยแรงเฉือนสูงสุด (&tau;<span class="sub">max</span>)</strong> เกิดที่ <strong>แกนสะเทิน (N.A.)</strong> โดยมีค่าเท่ากับ <strong>1.5 เท่า</strong> ของแรงเฉือนเฉลี่ย (V/A) สำหรับคานสี่เหลี่ยม!',
    },
  });
}

function renderPage21ColumnBuckling() {
  const svg = `
  <svg viewBox="0 0 600 256" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p21-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <pattern id="p21-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#e2e8f0"/>
        <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.2"/>
      </pattern>
    </defs>

    <!-- Outer whiteboard -->
    <rect x="6" y="6" width="588" height="244" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- ===== CARD 1: PIN-PIN (K = 1.0) ===== -->
    <rect x="18" y="16" width="132" height="224" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.3"/>
    <text x="84" y="34" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">1. Pin &ndash; Pin</text>
    <text x="84" y="46" text-anchor="middle" font-size="8.6" fill="#64748b">(ปลายหมุนทั้งสองด้าน)</text>

    <!-- Load arrow P -->
    <line x1="84" y1="52" x2="84" y2="70" stroke="#dc2626" stroke-width="2" marker-end="url(#p21-red)"/>
    <text x="95" y="64" font-size="9.5" font-weight="700" fill="#dc2626">P</text>
    <!-- Undeformed axis -->
    <line x1="84" y1="74" x2="84" y2="174" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- Half-sine buckled curve -->
    <path d="M 84 74 C 110 104, 110 144, 84 174" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <!-- Top & bottom pins -->
    <circle cx="84" cy="74" r="3.6" fill="#fff" stroke="#0e2240" stroke-width="1.6"/>
    <polygon points="84,174 76,185 92,185" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
    <line x1="70" y1="185" x2="98" y2="185" stroke="#0e2240" stroke-width="1.6"/>
    <!-- KL label -->
    <text x="53" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">KL = L</text>
    <!-- K badge -->
    <rect x="28" y="196" width="112" height="36" rx="7" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="84" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">K = 1.0</text>
    <text x="84" y="226" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">กำลังรับแรง = 1 &times; Pₑ</text>

    <!-- ===== CARD 2: FIXED-FIXED (K = 0.5) ===== -->
    <rect x="162" y="16" width="132" height="224" rx="10" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
    <text x="228" y="34" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065f46">2. Fixed &ndash; Fixed</text>
    <text x="228" y="46" text-anchor="middle" font-size="8.6" fill="#64748b">(ยึดแน่นสองปลาย)</text>

    <!-- Load arrow P -->
    <line x1="228" y1="51" x2="228" y2="68" stroke="#dc2626" stroke-width="2" marker-end="url(#p21-red)"/>
    <text x="239" y="63" font-size="9.5" font-weight="700" fill="#dc2626">P</text>
    <!-- Top fixed cap -->
    <rect x="210" y="69" width="36" height="6" fill="url(#p21-hatch)" stroke="#0e2240" stroke-width="1.1"/>
    <!-- Undeformed axis -->
    <line x1="228" y1="75" x2="228" y2="174" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- Fixed-fixed buckled curve (vertical tangents at both ends, inflection at L/4 & 3L/4) -->
    <path d="M 228 75 C 228 92, 250 102, 250 124.5 C 250 147, 228 157, 228 174" fill="none" stroke="#059669" stroke-width="2.6"/>
    <!-- Inflection points -->
    <circle cx="239" cy="100" r="2.8" fill="#dc2626"/>
    <circle cx="239" cy="149" r="2.8" fill="#dc2626"/>
    <!-- Bottom fixed base -->
    <rect x="208" y="174" width="40" height="10" fill="url(#p21-hatch)"/>
    <line x1="208" y1="174" x2="248" y2="174" stroke="#0e2240" stroke-width="1.8"/>
    <!-- KL label -->
    <text x="196" y="128" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">KL = 0.5L</text>
    <!-- K badge -->
    <rect x="172" y="196" width="112" height="36" rx="7" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
    <text x="228" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">K = 0.5</text>
    <text x="228" y="226" text-anchor="middle" font-size="8.8" font-weight="700" fill="#059669">แข็งแรงสุด 4 &times; Pₑ!</text>

    <!-- ===== CARD 3: FIXED-PIN (K = 0.7) ===== -->
    <rect x="306" y="16" width="132" height="224" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.3"/>
    <text x="372" y="34" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">3. Fixed &ndash; Pin</text>
    <text x="372" y="46" text-anchor="middle" font-size="8.6" fill="#64748b">(ปลายหมุน &ndash; ยึดแน่น)</text>

    <!-- Load arrow P -->
    <line x1="372" y1="52" x2="372" y2="70" stroke="#dc2626" stroke-width="2" marker-end="url(#p21-red)"/>
    <text x="383" y="64" font-size="9.5" font-weight="700" fill="#dc2626">P</text>
    <!-- Undeformed axis -->
    <line x1="372" y1="74" x2="372" y2="174" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- Fixed-Pin buckled curve: sloped at top pin, inflection at ~0.7L (y=144), vertical tangent at bottom -->
    <path d="M 372 74 C 397 98, 397 128, 382 144 C 374 153, 372 162, 372 174" fill="none" stroke="#2563eb" stroke-width="2.6"/>
    <!-- Top pin & Inflection dot -->
    <circle cx="372" cy="74" r="3.6" fill="#fff" stroke="#0e2240" stroke-width="1.6"/>
    <circle cx="382" cy="144" r="2.8" fill="#dc2626"/>
    <!-- Bottom fixed base -->
    <rect x="352" y="174" width="40" height="10" fill="url(#p21-hatch)"/>
    <line x1="352" y1="174" x2="392" y2="174" stroke="#0e2240" stroke-width="1.8"/>
    <!-- KL label -->
    <text x="340" y="124" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">KL = 0.7L</text>
    <!-- K badge -->
    <rect x="316" y="196" width="112" height="36" rx="7" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="372" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">K = 0.7</text>
    <text x="372" y="226" text-anchor="middle" font-size="8.8" font-weight="600" fill="#475569">กำลังรับแรง &approx; 2 &times; Pₑ</text>

    <!-- ===== CARD 4: FIXED-FREE (K = 2.0) ===== -->
    <rect x="450" y="16" width="132" height="224" rx="10" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/>
    <text x="516" y="34" text-anchor="middle" font-size="10.2" font-weight="700" fill="#991b1b">4. Fixed &ndash; Free</text>
    <text x="516" y="46" text-anchor="middle" font-size="8.6" fill="#64748b">(เสาธง / ปลายอิสระ)</text>

    <!-- Undeformed axis -->
    <line x1="510" y1="74" x2="510" y2="174" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- Fixed-Free swayed curve: vertical tangent at bottom (510,174) curving to free tip (542,76) -->
    <path d="M 542 76 C 530 112, 510 142, 510 174" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <!-- Load arrow P at swayed free tip -->
    <line x1="542" y1="53" x2="542" y2="72" stroke="#dc2626" stroke-width="2" marker-end="url(#p21-red)"/>
    <text x="553" y="65" font-size="9.5" font-weight="700" fill="#dc2626">P</text>
    <circle cx="542" cy="76" r="3.2" fill="#dc2626"/>
    <!-- Bottom fixed base -->
    <rect x="490" y="174" width="40" height="10" fill="url(#p21-hatch)"/>
    <line x1="490" y1="174" x2="530" y2="174" stroke="#0e2240" stroke-width="1.8"/>
    <!-- KL label -->
    <text x="482" y="128" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">KL = 2.0L</text>
    <!-- K badge -->
    <rect x="460" y="196" width="112" height="36" rx="7" fill="#fef2f2" stroke="#fecaca" stroke-width="1"/>
    <text x="516" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">K = 2.0</text>
    <text x="516" y="226" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">อ่อนสุด 0.25 &times; Pₑ</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'IV',
    sectionName: 'กำลังวัสดุ',
    badge: 'กำลังวัสดุ',
    title: 'การโก่งเดาะของเสา',
    subtitle: 'เสาชะลูดวิบัติจากการโก่งตัวด้านข้างก่อนถึงกำลังคราก ควบคุมโดยสูตรออยเลอร์และค่า K',
    pageNum: '21',
    bodyHtml: `
      <div class="diagram-box">
        ${svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ปริมาณสำคัญ</th>
              <th style="width:31%;">สูตรออยเลอร์ (Euler)</th>
              <th style="width:42%;">ความหมายและหลักการคำนวณ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">แรงวิกฤตโก่งเดาะ (P<span class="sub">cr</span>)</td>
              <td class="col-formula">P<span class="sub">cr</span> = &pi;<span class="sup">2</span>EI<span class="sub">min</span> / (KL)<span class="sup">2</span></td>
              <td>ใช้ <strong>I<span class="sub">min</span></strong> เสมอ เพราะเสาจะโก่งเดาะรอบแกนอ่อนก่อน</td>
            </tr>
            <tr>
              <td class="col-key">รัศมีไจเรชัน (r)</td>
              <td class="col-formula">r = &radic;(I / A)</td>
              <td>ค่าการกระจายหน้าตัดรอบแกน (สี่เหลี่ยม: <span class="math">r = b / &radic;12</span>)</td>
            </tr>
            <tr>
              <td class="col-key">อัตราส่วนความชะลูด (&lambda;)</td>
              <td class="col-formula">&lambda; = KL / r</td>
              <td>ค่ายิ่งมาก เสายิ่งชะลูดและรับแรงอัดก่อนโก่งเดาะได้น้อยลง</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยแรงวิกฤต (&sigma;<span class="sub">cr</span>)</td>
              <td class="col-formula">&sigma;<span class="sub">cr</span> = &pi;<span class="sup">2</span>E / (KL/r)<span class="sup">2</span></td>
              <td>ใช้ได้เฉพาะเสายาวช่วง Elastic ที่ <span class="math">&sigma;<span class="sub">cr</span> &le; &sigma;<span class="sub">y</span></span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        สูตรลัดเทียบกำลังเสา: &nbsp; P<span class="sub">cr</span> &prop; 1 / K<span class="sup">2</span> &nbsp;&nbsp;(ลดค่า K ลงครึ่งหนึ่ง &rArr; เสารับแรงโก่งเดาะเพิ่มถึง 4 เท่า!)
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ — 2 จุดตายในข้อสอบเรื่องเสา',
      html: '<strong>1) จุดยึดรั้งเปลี่ยนกำลังมหาศาล:</strong> เสายึดแน่นสองปลาย (<strong>K = 0.5</strong>) รับแรงได้มากกว่า Pin&ndash;Pin (<strong>K = 1.0</strong>) ถึง <strong>4 เท่า</strong> (1/0.5<span class="sup">2</span>) และมากกว่า Fixed&ndash;Free (<strong>K = 2.0</strong>) ถึง <strong>16 เท่า</strong>!<br/><strong>2) เช็กแกนอ่อนเสมอ:</strong> หน้าตัดสี่เหลี่ยมผืนผ้าหรือเหล็กตัว I ต้องใช้ <strong>I<span class="sub">min</span></strong> (หรือค่า <strong>KL/r สูงสุด</strong>) เป็นตัวคุมการโก่งเดาะเสมอ',
    },
  });
}

export function renderBatchP3_4() {
  return {
    13: renderPage13Equilibrium(),
    14: renderPage14Truss(),
    15: renderPage15CentroidInertia(),
    16: renderPage16Friction(),
    17: renderPage17StressStrain(),
    18: renderPage18SfdBmd(),
    20: renderPage20BendingShearStress(),
    21: renderPage21ColumnBuckling(),
  };
}
