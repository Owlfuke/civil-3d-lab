import { renderInteriorPage } from '../components/layout.mjs';

export function renderBatchDeepCD() {
  // ============================================================
  // PAGE 65: ระบบแรงและผลลัพธ์แรงใน 3 มิติ
  // ============================================================
  const p65Svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p65-arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
      <marker id="p65-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p65-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p65-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="p65-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">การแตกแรงในระบบพิกัดฉาก 3 มิติ (x, y, z) และโมเมนต์รอบจุดหมุน</text>

    <!-- LEFT PANEL: 3D Force Vector & Direction Cosines -->
    <rect x="16" y="34" width="302" height="194" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="167" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">1. เวกเตอร์แรง F และมุมแสดงทิศทาง (α, β, γ)</text>

    <!-- Origin O = (128, 152) -->
    <!-- +z axis (up), +y axis (right-down), +x axis (down-left) -->
    <line x1="128" y1="152" x2="128" y2="62" stroke="#475569" stroke-width="1.5" marker-end="url(#p65-arr-axis)"/>
    <line x1="128" y1="152" x2="294" y2="164" stroke="#475569" stroke-width="1.5" marker-end="url(#p65-arr-axis)"/>
    <line x1="128" y1="152" x2="46" y2="210" stroke="#475569" stroke-width="1.5" marker-end="url(#p65-arr-axis)"/>
    <text x="122" y="64" text-anchor="end" font-size="11.5" font-weight="700" font-style="italic" fill="#0e2240">z (k)</text>
    <text x="298" y="168" font-size="11.5" font-weight="700" font-style="italic" fill="#0e2240">y (j)</text>
    <text x="34" y="218" font-size="11.5" font-weight="700" font-style="italic" fill="#0e2240">x (i)</text>
    <text x="118" y="150" font-size="10" font-weight="700" fill="#64748b">O</text>

    <!-- 3D Dashed Rectangular Projection Box -->
    <!-- Vector components in 2D projection:
         dx = (-46, +32) -> x-proj point X=(82, 184)
         dy = (+112, +8) -> y-proj point Y=(240, 160)
         dz = (0, -68)   -> z-proj point Z=(128, 84)
         XY = (194, 192)
         Tip P = X+Y+Z = (194, 124)
         XZ = (82, 116)
         YZ = (240, 92) -->
    <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2.5" fill="none">
      <!-- Bottom face -->
      <line x1="82" y1="184" x2="194" y2="192"/>
      <line x1="240" y1="160" x2="194" y2="192"/>
      <!-- Vertical edges -->
      <line x1="82" y1="184" x2="82" y2="116"/>
      <line x1="240" y1="160" x2="240" y2="92"/>
      <line x1="194" y1="192" x2="194" y2="124"/>
      <!-- Top face -->
      <line x1="128" y1="84" x2="82" y2="116"/>
      <line x1="128" y1="84" x2="240" y2="92"/>
      <line x1="82" y1="116" x2="194" y2="124"/>
      <line x1="240" y1="92" x2="194" y2="124"/>
    </g>

    <!-- Highlight component lengths along axes -->
    <line x1="128" y1="152" x2="82" y2="184" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="128" y1="152" x2="240" y2="160" stroke="#2563eb" stroke-width="2.2"/>
    <line x1="128" y1="152" x2="128" y2="84" stroke="#2563eb" stroke-width="2.2"/>
    <text x="86" y="170" font-size="9.5" font-weight="700" fill="#1d4ed8">Fₓ</text>
    <text x="218" y="176" font-size="9.5" font-weight="700" fill="#1d4ed8">Fᵧ</text>
    <text x="115" y="108" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">F𝓏</text>

    <!-- Main Force Vector F from O(128,152) to P(194,124) -->
    <line x1="128" y1="152" x2="191" y2="125" stroke="#dc2626" stroke-width="2.8" marker-end="url(#p65-arr-red)"/>
    <circle cx="194" cy="124" r="3" fill="#dc2626"/>
    <text x="200" y="120" font-size="11" font-weight="700" fill="#dc2626">F = Fₓi + Fᵧj + F𝓏k</text>

    <!-- Unit vector u along F -->
    <line x1="128" y1="152" x2="152" y2="142" stroke="#059669" stroke-width="2.6" marker-end="url(#p65-arr-green)"/>
    <text x="155" y="150" font-size="9" font-weight="700" fill="#059669">u</text>

    <!-- Direction Cosine Arcs -->
    <!-- gamma: between +z (128,120) and F (154,141) -->
    <path d="M 128 119 A 33 33 0 0 1 157 140" fill="none" stroke="#ea580c" stroke-width="1.4"/>
    <text x="148" y="119" font-size="10.5" font-weight="700" fill="#ea580c">γ</text>
    <!-- beta: between F (170,134) and +y (180,156) -->
    <path d="M 168 135 A 44 44 0 0 1 176 155" fill="none" stroke="#7c3aed" stroke-width="1.4"/>
    <text x="180" y="149" font-size="10.5" font-weight="700" fill="#7c3aed">β</text>
    <!-- alpha: between +x (104,169) and F (150,143) -->
    <path d="M 105 168 A 28 28 0 0 0 144 166" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="2 1.5"/>
    <text x="128" y="182" font-size="10.5" font-weight="700" fill="#0284c7">α</text>

    <rect x="26" y="202" width="282" height="20" rx="5" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="167" y="215.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e3a8a">cos²α + cos²β + cos²γ = 1   และ   u = cosα·i + cosβ·j + cosγ·k</text>

    <!-- RIGHT PANEL: Position Vector r & 3D Moment M = r x F -->
    <rect x="328" y="34" width="256" height="194" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="456" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">2. เวกเตอร์ตำแหน่ง r และโมเมนต์ M = r × F</text>

    <!-- Shaded plane containing r and F -->
    <polygon points="366,166 462,150 550,180 454,196" fill="#f3e8ff" stroke="#c084fc" stroke-width="1" stroke-dasharray="3 2"/>

    <!-- Origin O = (398, 174), Point A = (470, 162) -->
    <circle cx="398" cy="174" r="3.2" fill="#0e2240"/>
    <text x="385" y="184" font-size="10" font-weight="700" fill="#0e2240">O</text>

    <!-- Position vector r from O(398,174) to A(476,162) -->
    <line x1="398" y1="174" x2="473" y2="162" stroke="#2563eb" stroke-width="2.4" marker-end="url(#p65-arr-blue)"/>
    <text x="434" y="160" font-size="10.5" font-weight="700" fill="#1d4ed8">r</text>
    <circle cx="477" cy="161" r="3.2" fill="#0e2240"/>
    <text x="480" y="154" font-size="9.5" font-weight="700" fill="#0e2240">A(x,y,z)</text>

    <!-- Force F from A(477,161) to B(544,183) -->
    <line x1="477" y1="161" x2="540" y2="182" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p65-arr-red)"/>
    <text x="545" y="188" font-size="10.5" font-weight="700" fill="#dc2626">F</text>

    <!-- Moment vector M = r x F straight UP from O(398,174) to (398,84) -->
    <line x1="398" y1="174" x2="398" y2="84" stroke="#7c3aed" stroke-width="2.8" marker-end="url(#p65-arr-purple)"/>
    <text x="406" y="88" font-size="11" font-weight="700" fill="#6d28d9">Mₒ = r × F</text>
    <!-- Right-hand curl around M -->
    <path d="M 384 114 C 384 106, 412 106, 412 114 C 412 119, 405 121, 402 121" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#p65-arr-purple)"/>
    <text x="418" y="116" font-size="8.8" fill="#6d28d9">กฎมือขวา</text>
    <text x="418" y="128" font-size="8.5" fill="#475569">ตั้งฉากระนาบ (r, F)</text>

    <!-- Right angle indicator -->
    <polyline points="398,164 408,162.5 408,172.5" fill="none" stroke="#64748b" stroke-width="1"/>

    <!-- Bottom determinant reminder inside panel -->
    <rect x="338" y="202" width="236" height="20" rx="5" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1"/>
    <text x="456" y="215.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#581c87">|Mₒ| = r · F · sinθ  |  M = det[i, j, k ; r ; F]</text>
  </svg>
  `;

  const p65 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กลศาสตร์วิศวกรรม',
    badge: 'เจาะลึก',
    title: 'ระบบแรงและผลลัพธ์แรงใน 3 มิติ',
    subtitle: 'จัดการแรงและโมเมนต์ในปริภูมิด้วยเวกเตอร์คาร์ทีเซียน โคไซน์ทิศทาง และเมทริกซ์ดีเทอร์มิแนนต์',
    pageNum: '65',
    bodyHtml: `
      <div class="diagram-box">${p65Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">หัวข้อ / ปริมาณ 3 มิติ</th>
              <th style="width:45%;">สมการเวกเตอร์มาตรฐาน</th>
              <th style="width:28%;">การใช้งานในข้อสอบ กว.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ขนาดและเวกเตอร์หนึ่งหน่วย</td>
              <td class="col-formula">F = &radic;(F<span class="sub">x</span><span class="sup">2</span> + F<span class="sub">y</span><span class="sup">2</span> + F<span class="sub">z</span><span class="sup">2</span>) &nbsp;|&nbsp; u = r / |r|</td>
              <td>แปลงสายเคเบิลจากพิกัด A &rarr; B เป็นแรงเวกเตอร์ <span class="math">F = F&middot;u</span></td>
            </tr>
            <tr>
              <td class="col-key">โคไซน์แสดงทิศทาง</td>
              <td class="col-formula">cos&alpha; = F<span class="sub">x</span>/F, &nbsp;cos&beta; = F<span class="sub">y</span>/F, &nbsp;cos&gamma; = F<span class="sub">z</span>/F</td>
              <td>ตรวจมุมทั้ง 3 ด้วยกฎ <span class="math">cos<span class="sup">2</span>&alpha;+cos<span class="sup">2</span>&beta;+cos<span class="sup">2</span>&gamma; = 1</span></td>
            </tr>
            <tr>
              <td class="col-key">ผลคูณจุด (Dot Product)</td>
              <td class="col-formula">A&middot;B = A<span class="sub">x</span>B<span class="sub">x</span> + A<span class="sub">y</span>B<span class="sub">y</span> + A<span class="sub">z</span>B<span class="sub">z</span> = AB cos&theta;</td>
              <td>หามุมระหว่าง 2 เวกเตอร์ หรือแรงฉายบนแกน <span class="math">F<span class="sub">a</span> = F&middot;u<span class="sub">a</span></span></td>
            </tr>
            <tr>
              <td class="col-key">โมเมนต์รอบจุด (Cross Product)</td>
              <td class="col-formula">M<span class="sub">O</span> = r &times; F = (r<span class="sub">y</span>F<span class="sub">z</span>&minus;r<span class="sub">z</span>F<span class="sub">y</span>)i &minus; (r<span class="sub">x</span>F<span class="sub">z</span>&minus;r<span class="sub">z</span>F<span class="sub">x</span>)j + (r<span class="sub">x</span>F<span class="sub">y</span>&minus;r<span class="sub">y</span>F<span class="sub">x</span>)k</td>
              <td>คำนวณจากดีเทอร์มิแนนต์ 3&times;3; ระวัง <strong>r ชี้จากจุดหมุน &rarr; แนวแรง</strong></td>
            </tr>
            <tr>
              <td class="col-key">สมดุลวัตถุแข็งเกร็ง 3 มิติ</td>
              <td class="col-formula">&Sigma;F<span class="sub">x</span>=&Sigma;F<span class="sub">y</span>=&Sigma;F<span class="sub">z</span>=0 &nbsp;|&nbsp; &Sigma;M<span class="sub">x</span>=&Sigma;M<span class="sub">y</span>=&Sigma;M<span class="sub">z</span>=0</td>
              <td>มีทั้งหมด <strong>6 สมการอิสระ</strong> (หาแรงไม่ทราบค่าได้สูงสุด 6 ตัว)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        เทคนิคหาโมเมนต์รอบแกน u<span class="sub">a</span> (Scalar Triple Product): &nbsp; M<span class="sub">a</span> = u<span class="sub">a</span> &middot; (r &times; F) &nbsp;— ใส่ u<span class="sub">a</span> แทนแถว (i, j, k) ในดีเทอร์มิแนนต์ได้เลย!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณ 3 มิติ',
      html: 'สายเคเบิลดึงจาก <strong>A(0, 0, 6) ม.</strong> ไป <strong>B(2, 3, 0) ม.</strong> ด้วยแรง <strong>F = 70 kN</strong> &rArr; เวกเตอร์ตำแหน่ง <strong>r<span class="sub">AB</span> = 2i + 3j &minus; 6k</strong> ม. ความยาว |r<span class="sub">AB</span>| = &radic;(2<span class="sup">2</span>+3<span class="sup">2</span>+(&minus;6)<span class="sup">2</span>) = <strong>7 ม.</strong> จะได้ <strong>F = 70(2i+3j&minus;6k)/7 = 20i + 30j &minus; 60k kN</strong> และโมเมนต์รอบจุดกำเนิด O: <strong>M<span class="sub">O</span> = r<span class="sub">A</span> &times; F = (6k) &times; (20i+30j&minus;60k) = &minus;180i + 120j kN&middot;ม.</strong>',
    },
  });

  // ============================================================
  // PAGE 66: วิเคราะห์โครงข้อหมุนด้วยวิธีตัดผ่าน (Method of Sections)
  // ============================================================
  const p66Svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p66-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p66-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p66-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="p66-arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="237" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">วิธีตัดผ่าน (Method of Sections): ตัดไม่เกิน 3 ชิ้นส่วน แล้วเลือกจุดหมุนตัดตัวแปร</text>

    <!-- LEFT PANEL: Full Truss with Section Cut a-a -->
    <rect x="14" y="32" width="300" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="164" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">1. โครงข้อหมุนเต็ม (แนวตัด a–a ตัด 3 ชิ้น)</text>

    <!-- Truss Geometry: 3 panels of 76px (each = 4m), height = 62px (= 3m)
         A=(42,158), F=(118,158), G=(194,158), E=(270,158)
         B=(118,96), C=(194,96) -->
    <!-- Highlight left kept zone -->
    <polygon points="34,166 156,166 156,82 110,82" fill="#eff6ff" opacity="0.65"/>

    <!-- Truss members -->
    <g stroke="#0e2240" stroke-width="2.2" stroke-linecap="round">
      <!-- Bottom chord A-F-G-E -->
      <line x1="42" y1="158" x2="270" y2="158"/>
      <!-- Top chord B-C -->
      <line x1="118" y1="96" x2="194" y2="96"/>
      <!-- End posts A-B, C-E -->
      <line x1="42" y1="158" x2="118" y2="96"/>
      <line x1="194" y1="96" x2="270" y2="158"/>
      <!-- Verticals B-F, C-G -->
      <line x1="118" y1="96" x2="118" y2="158"/>
      <line x1="194" y1="96" x2="194" y2="158"/>
      <!-- Diagonal B-G -->
      <line x1="118" y1="96" x2="194" y2="158"/>
    </g>

    <!-- Joints -->
    <g fill="#ffffff" stroke="#0e2240" stroke-width="1.8">
      <circle cx="42" cy="158" r="3.5"/>
      <circle cx="118" cy="158" r="3.5"/>
      <circle cx="194" cy="158" r="3.5"/>
      <circle cx="270" cy="158" r="3.5"/>
      <circle cx="118" cy="96" r="3.5"/>
      <circle cx="194" cy="96" r="3.5"/>
    </g>
    <!-- Joint Labels -->
    <text x="31" y="156" font-size="10.5" font-weight="700" fill="#0e2240">A</text>
    <text x="108" y="90" font-size="10.5" font-weight="700" fill="#0e2240">B</text>
    <text x="196" y="90" font-size="10.5" font-weight="700" fill="#0e2240">C</text>
    <text x="106" y="172" font-size="10.5" font-weight="700" fill="#0e2240">F</text>
    <text x="202" y="172" font-size="10.5" font-weight="700" fill="#0e2240">G</text>
    <text x="276" y="156" font-size="10.5" font-weight="700" fill="#0e2240">E</text>

    <!-- Supports -->
    <polygon points="42,162 34,174 50,174" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="29" y1="174" x2="55" y2="174" stroke="#0e2240" stroke-width="1.6"/>
    <polygon points="270,162 263,171 277,171" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.3"/>
    <circle cx="266" cy="173.5" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
    <circle cx="274" cy="173.5" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
    <line x1="258" y1="176" x2="282" y2="176" stroke="#0e2240" stroke-width="1.6"/>

    <!-- External loads -->
    <line x1="118" y1="163" x2="118" y2="191" stroke="#dc2626" stroke-width="2" marker-end="url(#p66-arr-red)"/>
    <text x="118" y="203" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">18 kN</text>
    <line x1="194" y1="163" x2="194" y2="191" stroke="#dc2626" stroke-width="2" marker-end="url(#p66-arr-red)"/>
    <text x="194" y="203" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">36 kN</text>

    <!-- Reactions labels -->
    <text x="42" y="188" text-anchor="middle" font-size="8.8" font-weight="700" fill="#2563eb">Aᵧ=24</text>
    <text x="270" y="189" text-anchor="middle" font-size="8.8" font-weight="700" fill="#2563eb">Eᵧ=30</text>

    <!-- RED DASHED SECTION CUT LINE a-a at x=156 -->
    <line x1="156" y1="62" x2="156" y2="188" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>
    <text x="156" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">a</text>
    <text x="156" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">a</text>

    <!-- Dimensions -->
    <line x1="42" y1="216" x2="118" y2="216" stroke="#64748b" stroke-width="1" marker-start="url(#p66-arr-dim)" marker-end="url(#p66-arr-dim)"/>
    <line x1="118" y1="216" x2="194" y2="216" stroke="#64748b" stroke-width="1" marker-start="url(#p66-arr-dim)" marker-end="url(#p66-arr-dim)"/>
    <line x1="194" y1="216" x2="270" y2="216" stroke="#64748b" stroke-width="1" marker-start="url(#p66-arr-dim)" marker-end="url(#p66-arr-dim)"/>
    <text x="80" y="226" text-anchor="middle" font-size="8.5" fill="#475569">4 ม.</text>
    <text x="156" y="226" text-anchor="middle" font-size="8.5" fill="#475569">4 ม.</text>
    <text x="232" y="226" text-anchor="middle" font-size="8.5" fill="#475569">4 ม.</text>
    <text x="292" y="130" font-size="8.5" fill="#475569">สูง 3 ม.</text>

    <!-- RIGHT PANEL: Isolated Left FBD & Moment Center G -->
    <rect x="324" y="32" width="262" height="198" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="455" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">2. FBD ฝั่งซ้าย (เลือกจุดหมุน G หา F_BC ทันที)</text>

    <!-- Left FBD Geometry:
         A=(362,158), F=(446,158), B=(446,92) [panel=84px=4m, h=66px=3m]
         Ghost point G=(530,158) -->
    <!-- Kept members -->
    <g stroke="#0e2240" stroke-width="2.4" stroke-linecap="round">
      <line x1="362" y1="158" x2="446" y2="158"/>
      <line x1="362" y1="158" x2="446" y2="92"/>
      <line x1="446" y1="92" x2="446" y2="158"/>
    </g>
    <!-- Cut stub segments -->
    <g stroke="#0e2240" stroke-width="2.2" stroke-linecap="round">
      <line x1="446" y1="92" x2="482" y2="92"/>
      <line x1="446" y1="92" x2="478" y2="117"/>
      <line x1="446" y1="158" x2="482" y2="158"/>
    </g>

    <!-- Dashed lines of action converging at Moment Center G(530,158) -->
    <g stroke="#059669" stroke-width="1.2" stroke-dasharray="3.5 2.5">
      <line x1="478" y1="117" x2="530" y2="158"/>
      <line x1="482" y1="158" x2="530" y2="158"/>
    </g>

    <!-- Unknown Member Forces (assumed Tension = pulling away from cut) -->
    <!-- F_BC -->
    <line x1="482" y1="92" x2="528" y2="92" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p66-arr-red)"/>
    <text x="533" y="96" font-size="10.5" font-weight="700" fill="#dc2626">F_BC</text>
    <!-- F_BG -->
    <line x1="478" y1="117" x2="510" y2="142" stroke="#059669" stroke-width="2.2" marker-end="url(#p66-arr-green)"/>
    <text x="514" y="131" font-size="10" font-weight="700" fill="#059669">F_BG</text>
    <!-- 3-4-5 slope triangle near B-G -->
    <text x="486" y="143" font-size="8" font-weight="600" fill="#059669">(3:4:5)</text>
    <!-- F_FG -->
    <line x1="482" y1="158" x2="520" y2="158" stroke="#059669" stroke-width="2.2" marker-end="url(#p66-arr-green)"/>
    <text x="498" y="173" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">F_FG</text>

    <!-- Moment Center G highlight -->
    <circle cx="530" cy="158" r="8" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/>
    <circle cx="530" cy="158" r="2.5" fill="#854d0e"/>
    <text x="546" y="162" font-size="11.5" font-weight="800" fill="#854d0e">G</text>
    <text x="540" y="176" text-anchor="middle" font-size="8.2" font-weight="700" fill="#854d0e">จุดหมุน</text>

    <!-- External forces on Left FBD -->
    <line x1="362" y1="196" x2="362" y2="164" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p66-arr-blue)"/>
    <text x="362" y="207" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">Aᵧ=24 kN</text>
    <line x1="446" y1="163" x2="446" y2="192" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p66-arr-red)"/>
    <text x="446" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">18 kN</text>

    <!-- Joints on Left FBD -->
    <g fill="#ffffff" stroke="#0e2240" stroke-width="1.8">
      <circle cx="362" cy="158" r="3.5"/>
      <circle cx="446" cy="158" r="3.5"/>
      <circle cx="446" cy="92" r="3.5"/>
    </g>
    <text x="351" y="156" font-size="10" font-weight="700" fill="#0e2240">A</text>
    <text x="435" y="88" font-size="10" font-weight="700" fill="#0e2240">B</text>
    <text x="434" y="171" font-size="10" font-weight="700" fill="#0e2240">F</text>

    <!-- Vertical moment arm 3m -->
    <line x1="340" y1="92" x2="340" y2="158" stroke="#64748b" stroke-width="1" marker-start="url(#p66-arr-dim)" marker-end="url(#p66-arr-dim)"/>
    <text x="336" y="129" text-anchor="end" font-size="8.5" font-weight="600" fill="#475569">3 ม.</text>

    <rect x="334" y="210" width="242" height="16" rx="4" fill="#fefce8" stroke="#fde047" stroke-width="1"/>
    <text x="455" y="221" text-anchor="middle" font-size="8.6" font-weight="700" fill="#854d0e">ΣM_G = 0 ตัด F_BG, F_FG ออกทันที → ได้ F_BC ในสมการเดียว!</text>
  </svg>
  `;

  const p66 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กลศาสตร์วิศวกรรม',
    badge: 'เจาะลึก',
    title: 'วิเคราะห์โครงข้อหมุนด้วยวิธีตัดผ่าน',
    subtitle: 'หาแรงในชิ้นส่วนที่ต้องการตรงกลางโครงได้ทันทีโดยไม่ต้องไล่ทีละข้อต่อ (Method of Sections)',
    pageNum: '66',
    bodyHtml: `
      <div class="diagram-box">${p66Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:12%;">ขั้นตอน</th>
              <th style="width:32%;">แนวทางปฏิบัติ</th>
              <th style="width:56%;">สมการ / เคล็ดลับเลือกจุดหมุนให้จบใน 1 บรรทัด</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-center"><strong>1</strong></td>
              <td class="col-key">หาแรงปฏิกิริยาภายนอก</td>
              <td>ใช้สมดุลทั้งโครง <span class="math">&Sigma;M<span class="sub">E</span>=0, &Sigma;F<span class="sub">y</span>=0</span> เพื่อหาแรงที่จุดรองรับ (เช่น A<span class="sub">y</span> = 24 kN)</td>
            </tr>
            <tr>
              <td class="col-center"><strong>2</strong></td>
              <td class="col-key">ลากแนวตัด a&ndash;a ผ่าน &le; 3 ชิ้น</td>
              <td>ตัดผ่านชิ้นส่วนที่โจทย์ถาม โดย <strong>ไม่เกิน 3 ตัวไม่ทราบค่า</strong> แล้วเลือกเก็บฝั่งที่แรงน้อยกว่า</td>
            </tr>
            <tr>
              <td class="col-center"><strong>3</strong></td>
              <td class="col-key">สมมติแรงทุกชิ้นเป็นแรงดึง (T)</td>
              <td>ลูกศรชี้ <strong>ออกจากรอยตัด</strong> เสมอ — คำนวณได้ (+) คือ <strong>ดึง (T)</strong>, ได้ (&minus;) คือ <strong>อัด (C)</strong></td>
            </tr>
            <tr>
              <td class="col-center"><strong>4</strong></td>
              <td class="col-key">หาแรงชิ้นบน (F<span class="sub">BC</span>)</td>
              <td>เทคโมเมนต์ที่จุดตัดของอีก 2 แรง (<span class="math">&Sigma;M<span class="sub">G</span> = 0</span>) ตัด F<span class="sub">BG</span>, F<span class="sub">FG</span> ออกทันที</td>
            </tr>
            <tr>
              <td class="col-center"><strong>5</strong></td>
              <td class="col-key">หาชิ้นล่าง (F<span class="sub">FG</span>) &amp; ชิ้นทแยง (F<span class="sub">BG</span>)</td>
              <td>ใช้ <span class="math">&Sigma;M<span class="sub">B</span> = 0</span> หา F<span class="sub">FG</span> และใช้ <span class="math">&Sigma;F<span class="sub">y</span> = 0</span> หาชิ้นทแยง F<span class="sub">BG</span> (แตกอัตราส่วน 3:4:5)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        กฎเหล็ก Method of Sections: จุดหมุนไม่จำเป็นต้องอยู่ในส่วน FBD ที่ตัดเก็บไว้ (เช่น จุด G อยู่ฝั่งขวา แต่ใช้เทคโมเมนต์ให้ FBD ฝั่งซ้ายได้!)
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณครบ 3 ชิ้นส่วน (จากภาพ)',
      html: 'FBD ฝั่งซ้ายมี A<span class="sub">y</span>=24 kN(&uarr;) ที่ A และแรงลง 18 kN ที่ F: &nbsp;&bull; <strong>&Sigma;M<span class="sub">G</span>=0</strong> (ทวนเข็ม+): &minus;24(8) + 18(4) &minus; F<span class="sub">BC</span>(3) = 0 &rArr; <strong>F<span class="sub">BC</span> = &minus;40 kN (40 kN อัด C)</strong><br/>&bull; <strong>&Sigma;F<span class="sub">y</span>=0</strong>: 24 &minus; 18 &minus; F<span class="sub">BG</span>(3/5) = 0 &rArr; <strong>F<span class="sub">BG</span> = +10 kN (ดึง T)</strong> &nbsp;&bull; <strong>&Sigma;M<span class="sub">B</span>=0</strong>: &minus;24(4) + F<span class="sub">FG</span>(3) = 0 &rArr; <strong>F<span class="sub">FG</span> = +32 kN (ดึง T)</strong> &nbsp;<em>(ตรวจ &Sigma;F<span class="sub">x</span>: &minus;40 + 10(4/5) + 32 = 0 เป๊ะ!)</em>',
    },
  });

  // ============================================================
  // PAGE 67: การคำนวณจุดศูนย์ถ่วงรูปทรงผสม
  // ============================================================
  const p67Svg = `
  <svg viewBox="0 0 600 238" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p67-arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
      <marker id="p67-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="230" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">การแยกหน้าตัดรูปตัว T เป็นชิ้นส่วนย่อย เพื่อหาพิกัดจุดศูนย์ถ่วง (Centroid, ȳ)</text>

    <!-- LEFT PANEL: T-Section with Datum & Centroids -->
    <rect x="16" y="32" width="328" height="192" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>

    <!-- T-section scale: 1 cm = 9 px, bottom datum at y = 204
         Total height = 16 cm = 144 px (top at y = 60)
         Flange (Area 1): b1 = 15 cm = 135 px (x = 92..227), h1 = 4 cm = 36 px (y = 60..96)
         Web (Area 2): b2 = 3 cm = 27 px (x = 146..173), h2 = 12 cm = 108 px (y = 96..204)
         y1 = 14 cm -> y = 204 - 126 = 78
         y2 = 6 cm  -> y = 204 - 54 = 150
         y_bar = 11 cm -> y = 204 - 99 = 105 -->

    <!-- Reference Datum x0 at bottom -->
    <line x1="36" y1="204" x2="328" y2="204" stroke="#0e2240" stroke-width="1.8"/>
    <text x="326" y="216" text-anchor="end" font-size="9" font-weight="700" fill="#0e2240">แกนอ้างอิง Datum (y = 0)</text>

    <!-- Area 1: Flange -->
    <rect x="92" y="60" width="135" height="36" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="116" y="81" font-size="9.5" font-weight="700" fill="#1e40af">ชิ้นที่ 1</text>

    <!-- Area 2: Web -->
    <rect x="146" y="96" width="27" height="108" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
    <text x="159.5" y="176" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">ชิ้น 2</text>

    <!-- Symmetry vertical axis -->
    <line x1="159.5" y1="44" x2="159.5" y2="216" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>

    <!-- Centroid C1 (159.5, 78) -->
    <circle cx="159.5" cy="78" r="3.5" fill="#1d4ed8"/>
    <text x="170" y="76" font-size="9" font-weight="700" fill="#1e40af">C₁</text>
    <line x1="159.5" y1="78" x2="296" y2="78" stroke="#93c5fd" stroke-width="1" stroke-dasharray="3 2"/>

    <!-- Centroid C2 (159.5, 150) -->
    <circle cx="159.5" cy="150" r="3.5" fill="#ea580c"/>
    <text x="178" y="153" font-size="9" font-weight="700" fill="#c2410c">C₂</text>
    <line x1="159.5" y1="150" x2="254" y2="150" stroke="#fdba74" stroke-width="1" stroke-dasharray="3 2"/>

    <!-- Composite Centroid y_bar = 11 cm (y = 105) -->
    <line x1="50" y1="105" x2="274" y2="105" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>
    <circle cx="159.5" cy="105" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>
    <text x="52" y="101" font-size="9.5" font-weight="800" fill="#dc2626">NA (C รวม)</text>

    <!-- Dimension b1 = 15 cm -->
    <line x1="92" y1="49" x2="227" y2="49" stroke="#475569" stroke-width="1" marker-start="url(#p67-arr-dim)" marker-end="url(#p67-arr-dim)"/>
    <text x="159.5" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">15 ซม.</text>

    <!-- Dimension h1=4, h2=12 on left -->
    <line x1="74" y1="60" x2="74" y2="96" stroke="#475569" stroke-width="1" marker-start="url(#p67-arr-dim)" marker-end="url(#p67-arr-dim)"/>
    <text x="69" y="81" text-anchor="end" font-size="8.8" font-weight="600" fill="#1e40af">4 ซม.</text>
    <line x1="74" y1="96" x2="74" y2="204" stroke="#475569" stroke-width="1" marker-start="url(#p67-arr-dim)" marker-end="url(#p67-arr-dim)"/>
    <text x="69" y="156" text-anchor="end" font-size="8.8" font-weight="600" fill="#c2410c">12 ซม.</text>
    <!-- b2 = 3 cm -->
    <text x="159.5" y="217" text-anchor="middle" font-size="8.8" font-weight="600" fill="#c2410c">กว้าง 3 ซม.</text>

    <!-- Dimension arrows on right for y2, y_bar, y1 -->
    <!-- y2 = 6 cm -->
    <line x1="246" y1="150" x2="246" y2="204" stroke="#ea580c" stroke-width="1.3" marker-start="url(#p67-arr-dim)" marker-end="url(#p67-arr-dim)"/>
    <text x="242" y="180" text-anchor="end" font-size="8.8" font-weight="700" fill="#c2410c">y₂=6</text>
    <!-- y_bar = 11 cm -->
    <line x1="274" y1="105" x2="274" y2="204" stroke="#dc2626" stroke-width="1.8" marker-start="url(#p67-arr-red)" marker-end="url(#p67-arr-red)"/>
    <text x="278" y="142" font-size="9.5" font-weight="800" fill="#dc2626">ȳ=11</text>
    <!-- y1 = 14 cm -->
    <line x1="308" y1="78" x2="308" y2="204" stroke="#1d4ed8" stroke-width="1.3" marker-start="url(#p67-arr-dim)" marker-end="url(#p67-arr-dim)"/>
    <text x="312" y="118" font-size="8.8" font-weight="700" fill="#1e40af">y₁=14</text>

    <!-- RIGHT PANEL: Formula + Cutout Negative Area Concept -->
    <rect x="356" y="32" width="228" height="192" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="470" y="51" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">สูตรจุดศูนย์ถ่วง &amp; วิธีหักพื้นที่เจาะรู</text>

    <!-- Main formula card -->
    <rect x="368" y="60" width="204" height="44" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
    <text x="470" y="79" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">x̄ = Σ(Aᵢxᵢ) / ΣAᵢ  |  ȳ = Σ(Aᵢyᵢ) / ΣAᵢ</text>
    <text x="470" y="96" text-anchor="middle" font-size="8.6" fill="#475569">หากหน้าตัดสมมาตรแกน Y จะได้ x̄ อยู่บนแกนสมมาตรทันที</text>

    <!-- Negative area visual -->
    <text x="470" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">กรณีมีรูเจาะ (Cutout): ใช้พื้นที่ติดลบ (−A)</text>

    <!-- Solid square - Hole = Net -->
    <g transform="translate(374, 130)">
      <rect x="0" y="4" width="44" height="44" rx="3" fill="#bfdbfe" stroke="#1e40af" stroke-width="1.4"/>
      <text x="22" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">+A₁</text>
      <text x="56" y="31" text-anchor="middle" font-size="15" font-weight="800" fill="#dc2626">−</text>
      <rect x="70" y="10" width="24" height="24" rx="2" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3 2"/>
      <text x="82" y="25" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">−A₂</text>
      <text x="108" y="31" text-anchor="middle" font-size="14" font-weight="800" fill="#0e2240">=</text>
      <rect x="122" y="4" width="44" height="44" rx="3" fill="#bfdbfe" stroke="#1e40af" stroke-width="1.4"/>
      <rect x="132" y="10" width="24" height="24" rx="2" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
      <circle cx="144" cy="39" r="3" fill="#dc2626"/>
      <text x="182" y="42" font-size="8.5" font-weight="700" fill="#dc2626">ȳ เลื่อนลง</text>
    </g>

    <rect x="368" y="190" width="204" height="24" rx="6" fill="#fefce8" stroke="#fde047" stroke-width="1"/>
    <text x="470" y="205.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#854d0e">จุดศูนย์ถ่วงจะขยับ "หนี" ฝั่งที่ถูกลบพื้นที่ออกเสมอ</text>
  </svg>
  `;

  const p67 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กลศาสตร์วิศวกรรม',
    badge: 'เจาะลึก',
    title: 'การคำนวณจุดศูนย์ถ่วงรูปทรงผสม',
    subtitle: 'ตารางคำนวณมาตรฐานสำหรับหน้าตัดตัว T, ตัว L และแผ่นเจาะรู เพื่อนำไปหาแกนสะเทินและ I_X ต่อ',
    pageNum: '67',
    bodyHtml: `
      <div class="diagram-box">${p67Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th style="width:30%;">ชิ้นส่วนหน้าตัด (จากภาพตัว T)</th>
              <th style="width:18%;">พื้นที่ A (ซม.<span class="sup">2</span>)</th>
              <th style="width:22%;">ระยะ y จากฐาน (ซม.)</th>
              <th style="width:30%;">โมเมนต์พื้นที่ A&middot;y (ซม.<span class="sup">3</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ชิ้นที่ 1: ปีกบน (15 &times; 4 ซม.)</td>
              <td class="col-center">60</td>
              <td class="col-center">12 + 4/2 = <strong>14</strong></td>
              <td class="col-formula">60 &times; 14 = 840</td>
            </tr>
            <tr>
              <td class="col-key">ชิ้นที่ 2: เอวตั้ง (3 &times; 12 ซม.)</td>
              <td class="col-center">36</td>
              <td class="col-center">12/2 = <strong>6</strong></td>
              <td class="col-formula">36 &times; 6 = 216</td>
            </tr>
            <tr style="background:#dbeafe;">
              <td class="col-key">ผลรวมทั้งหมด (&Sigma;)</td>
              <td class="col-center"><strong>&Sigma;A = 96</strong></td>
              <td class="col-center">&mdash;</td>
              <td class="col-formula" style="color:#1e3a8a;">&Sigma;(A&middot;y) = 1,056</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        ผลลัพธ์จุดศูนย์ถ่วงจากขอบล่าง: &nbsp; ȳ = &Sigma;(A&middot;y) &divide; &Sigma;A = 1,056 &divide; 96 = <strong>11.00 ซม.</strong> &nbsp;(วัดจากขอบบนลงมา 16 &minus; 11 = 5.00 ซม.)
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">พิกัดศูนย์ถ่วงรูปทรงพื้นฐานที่ต้องจำ</div>
          <ul>
            <li><strong>สามเหลี่ยมมุมฉาก:</strong> <span class="math">b/3</span> และ <span class="math">h/3</span> จากด้านมุมฉาก</li>
            <li><strong>ครึ่งวงกลมรัศมี R:</strong> สูงจากฐานตรง <span class="math">ȳ = 4R / (3&pi;) &approx; 0.424R</span></li>
          </ul>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">ข้อผิดพลาดยอดฮิตในห้องสอบ</div>
          <ul>
            <li>ลืมบวกความสูงชิ้นล่างเข้าไปใน <span class="math">y<span class="sub">1</span></span> (เช่น ใช้ 2 แทน 12+2 = 14)</li>
            <li>วัดจากขอบล่างหรือขอบบนไม่ตรงกับที่โจทย์ถาม (ต้องเช็คก่อนตอบ!)</li>
          </ul>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · การหักรูเจาะ (Negative Area −A)',
      html: '<strong>ตัวอย่างเจาะรู:</strong> แผ่นสี่เหลี่ยม <strong>10 &times; 10 ซม.</strong> (A<span class="sub">1</span> = +100 ซม.<span class="sup">2</span>, y<span class="sub">1</span> = 5 ซม.) เจาะรูสี่เหลี่ยม <strong>4 &times; 4 ซม.</strong> ที่ศูนย์กลางสูง y<span class="sub">2</span> = 7 ซม. (<strong>A<span class="sub">2</span> = &minus;16 ซม.<span class="sup">2</span></strong>)<br/>คำนวณ: &Sigma;A = 100 &minus; 16 = <strong>84 ซม.<span class="sup">2</span></strong>, &nbsp;&Sigma;Ay = 100(5) &minus; 16(7) = 500 &minus; 112 = <strong>388 ซม.<span class="sup">3</span></strong> &rArr; <strong>ȳ = 388 &divide; 84 = 4.62 ซม.</strong> (ขยับลงล่างหนีรูเจาะ!)',
    },
  });

  // ============================================================
  // PAGE 68: ทฤษฎีแกนขนานสำหรับโมเมนต์ความเฉื่อย
  // ============================================================
  const p68Svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p68-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
      </marker>
      <marker id="p68-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">ทฤษฎีแกนขนาน (Parallel-Axis Theorem): I_X = Σ(I_c,i + A_i · d_i²)</text>

    <!-- LEFT PANEL: T-Section showing xc1, xc2, Composite X, and d1, d2 -->
    <rect x="16" y="33" width="320" height="194" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="176" y="50" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">ระยะย้ายแกน dᵢ = |yᵢ − ȳ| บนหน้าตัดรูปตัว T</text>

    <!-- T-section same exact scale as p67: bottom y=210, 1cm = 9px
         Flange: y=66..102, x=106..241 (15x4), xc1 at y=84
         Web: y=102..210, x=160..187 (3x12), xc2 at y=156
         Composite NA X: y_bar=11 -> y = 210 - 99 = 111 -->
    <rect x="106" y="66" width="135" height="36" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
    <rect x="160" y="102" width="27" height="108" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>

    <!-- Local centroidal axis xc1 -->
    <line x1="68" y1="84" x2="292" y2="84" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 2.5"/>
    <circle cx="173.5" cy="84" r="3.5" fill="#1d4ed8"/>
    <text x="64" y="87" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">x_c1</text>

    <!-- Composite Neutral Axis X -->
    <line x1="50" y1="111" x2="310" y2="111" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="7 3"/>
    <circle cx="173.5" cy="111" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/>
    <text x="46" y="114.5" text-anchor="end" font-size="10.5" font-weight="800" fill="#dc2626">แกน X</text>
    <text x="312" y="114" font-size="8.8" font-weight="700" fill="#dc2626">NA</text>

    <!-- Local centroidal axis xc2 -->
    <line x1="68" y1="156" x2="292" y2="156" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="4 2.5"/>
    <circle cx="173.5" cy="156" r="3.5" fill="#ea580c"/>
    <text x="64" y="159" text-anchor="end" font-size="9.5" font-weight="700" fill="#c2410c">x_c2</text>

    <!-- Transfer Distance d1 = |14 - 11| = 3 cm (y=84 to y=111) -->
    <line x1="274" y1="86" x2="274" y2="109" stroke="#2563eb" stroke-width="1.8" marker-start="url(#p68-arr-blue)" marker-end="url(#p68-arr-blue)"/>
    <rect x="279" y="88" width="50" height="18" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
    <text x="304" y="100" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">d₁ = 3</text>

    <!-- Transfer Distance d2 = |6 - 11| = 5 cm (y=111 to y=156) -->
    <line x1="274" y1="113" x2="274" y2="154" stroke="#dc2626" stroke-width="1.8" marker-start="url(#p68-arr-red)" marker-end="url(#p68-arr-red)"/>
    <rect x="279" y="125" width="50" height="18" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
    <text x="304" y="137" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">d₂ = 5</text>

    <!-- Bottom labels -->
    <text x="173.5" y="221" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">A₁ = 60 ซม.² (ปีก) · A₂ = 36 ซม.² (เอว) · ȳ = 11 ซม.</text>

    <!-- RIGHT PANEL: Standard Ic Shapes + I-Beam Efficiency -->
    <rect x="346" y="33" width="238" height="194" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="465" y="50" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">ค่า I_c รอบแกนกลางของรูปพื้นฐาน</text>

    <!-- 3 mini standard shapes -->
    <!-- Rectangle -->
    <g transform="translate(358, 60)">
      <rect x="6" y="6" width="44" height="30" fill="#dbeafe" stroke="#1e40af" stroke-width="1.4"/>
      <line x1="0" y1="21" x2="56" y2="21" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="28" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">สี่เหลี่ยม</text>
      <text x="28" y="60" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">bh³ / 12</text>
    </g>
    <!-- Triangle -->
    <g transform="translate(434, 60)">
      <polygon points="28,6 6,36 50,36" fill="#ffedd5" stroke="#c2410c" stroke-width="1.4"/>
      <line x1="0" y1="26" x2="56" y2="26" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="28" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">สามเหลี่ยม</text>
      <text x="28" y="60" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">bh³ / 36</text>
    </g>
    <!-- Circle -->
    <g transform="translate(510, 60)">
      <circle cx="28" cy="21" r="16" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
      <line x1="6" y1="21" x2="50" y2="21" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
      <text x="28" y="48" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">วงกลม</text>
      <text x="28" y="60" text-anchor="middle" font-size="9.2" font-weight="700" fill="#059669">πd⁴ / 64</text>
    </g>

    <!-- Why I-Beam works box -->
    <rect x="358" y="132" width="214" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="465" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">ทำไมคานเหล็กจึงนิยมทำเป็นรูปตัว I ?</text>
    <!-- Mini I-beam icon -->
    <g transform="translate(372, 156)">
      <rect x="0" y="0" width="38" height="7" fill="#1e3a8a"/>
      <rect x="15" y="7" width="8" height="34" fill="#64748b"/>
      <rect x="0" y="41" width="38" height="7" fill="#1e3a8a"/>
      <line x1="-6" y1="24" x2="44" y2="24" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3 2"/>
      <text x="46" y="13" font-size="8.2" font-weight="700" fill="#1e3a8a">ผลักพื้นที่ปีก</text>
      <text x="46" y="25" font-size="8.2" font-weight="700" fill="#1e3a8a">ให้ไกลจาก NA</text>
      <text x="46" y="38" font-size="8.5" font-weight="800" fill="#dc2626">→ พจน์ +A·d² พุ่งสูง!</text>
      <text x="46" y="50" font-size="8" fill="#475569">ต้านโมเมนต์ดัดได้มหาศาล</text>
    </g>
  </svg>
  `;

  const p68 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กลศาสตร์วิศวกรรม',
    badge: 'เจาะลึก',
    title: 'ทฤษฎีแกนขนานสำหรับโมเมนต์ความเฉื่อย',
    subtitle: 'หลักการย้ายแกนจากจุดศูนย์ถ่วงย่อยไปยังแกนสะเทินรวม พร้อมรัศมีไจเรชันและโมเมนต์เชิงขั้ว',
    pageNum: '68',
    bodyHtml: `
      <div class="diagram-box">${p68Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">สมบัติหน้าตัด</th>
              <th style="width:36%;">สูตรคำนวณมาตรฐาน</th>
              <th style="width:36%;">จุดเน้นและเงื่อนไขสำคัญ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ทฤษฎีแกนขนาน</td>
              <td class="col-formula">I<span class="sub">X</span> = &Sigma;(I<span class="sub">c,i</span> + A<span class="sub">i</span>d<span class="sub">i</span><span class="sup">2</span>)</td>
              <td><span class="math">I<span class="sub">c,i</span></span> ต้องเป็นแกนผ่าน <strong>จุดศูนย์ถ่วงของชิ้นนั้นเอง</strong> เท่านั้น!</td>
            </tr>
            <tr>
              <td class="col-key">ระยะย้ายแกน (d<span class="sub">i</span>)</td>
              <td class="col-formula">d<span class="sub">i</span> = |y<span class="sub">i</span> &minus; ȳ|</td>
              <td>ยกกำลังสองเสมอ จึงเป็นค่าบวกตลอด (<span class="math">+Ad<span class="sup">2</span></span> เพิ่ม I เสมอ)</td>
            </tr>
            <tr>
              <td class="col-key">รัศมีไจเรชัน (r)</td>
              <td class="col-formula">r<span class="sub">x</span> = &radic;(I<span class="sub">x</span>/A), &nbsp;r<span class="sub">y</span> = &radic;(I<span class="sub">y</span>/A)</td>
              <td>ใช้วัดความชะลูดเสา <span class="math">&lambda; = KL/r<span class="sub">min</span></span> (เสาโก่งรอบแกนที่ r น้อยกว่า)</td>
            </tr>
            <tr>
              <td class="col-key">โมเมนต์ความเฉื่อยเชิงขั้ว</td>
              <td class="col-formula">J = I<span class="sub">x</span> + I<span class="sub">y</span></td>
              <td>ใช้วิเคราะห์แรงบิดเพลากลม (<span class="math">J = &pi;d<span class="sup">4</span>/32</span>, วงกลมกลวง <span class="math">&pi;(d<span class="sub">o</span><span class="sup">4</span>&minus;d<span class="sub">i</span><span class="sup">4</span>)/32</span>)</td>
            </tr>
            <tr>
              <td class="col-key">กรณีหน้าตัดมีรูเจาะ</td>
              <td class="col-formula">I<span class="sub">รวม</span> = I<span class="sub">เต็ม</span> &minus; (I<span class="sub">c,รู</span> + A<span class="sub">รู</span>d<span class="sub">รู</span><span class="sup">2</span>)</td>
              <td>หักออกทั้ง <span class="math">I<span class="sub">c</span></span> และ <span class="math">Ad<span class="sup">2</span></span> ของรู (ห้ามลืมใส่วงเล็บ!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        ข้อห้ามยอดฮิต: ห้ามย้ายแกนโดยตรงระหว่างแกนที่ไม่ผ่านจุดศูนย์ถ่วง (เช่น ย้ายจากฐาน &rarr; แกนอื่น ต้องย้อนกลับไปหา I<span class="sub">c</span> ก่อนเสมอ!)
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณ I_X หน้าตัดตัว T (ต่อจากหน้า 67)',
      html: 'ปีกบน 15&times;4 ซม. (A<span class="sub">1</span>=60, d<span class="sub">1</span>=|14&minus;11|=3 ซม.) และเอว 3&times;12 ซม. (A<span class="sub">2</span>=36, d<span class="sub">2</span>=|6&minus;11|=5 ซม.):<br/>&bull; ชิ้นที่ 1: I<span class="sub">X1</span> = 15(4)<span class="sup">3</span>/12 + 60(3)<span class="sup">2</span> = 80 + 540 = <strong>620 ซม.<span class="sup">4</span></strong> &nbsp;&bull; ชิ้นที่ 2: I<span class="sub">X2</span> = 3(12)<span class="sup">3</span>/12 + 36(5)<span class="sup">2</span> = 432 + 900 = <strong>1,332 ซม.<span class="sup">4</span></strong><br/>&bull; รวม <strong>I<span class="sub">X</span> = 620 + 1,332 = 1,952 ซม.<span class="sup">4</span></strong> &nbsp;และรัศมีไจเรชัน <strong>r<span class="sub">X</span> = &radic;(1,952 / 96) = 4.51 ซม.</strong>',
    },
  });

  // ============================================================
  // PAGE 69: แรงเสียดทานบนระนาบเอียงและเวดจ์
  // ============================================================
  const p69Svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p69-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p69-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p69-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
      </marker>
      <pattern id="p69-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="7" height="7" fill="#e2e8f0"/>
        <line x1="0" y1="0" x2="0" y2="7" stroke="#94a3b8" stroke-width="1.3"/>
      </pattern>
    </defs>

    <rect x="4" y="4" width="592" height="237" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">กลไกเวดจ์ยกน้ำหนัก (Wedge) และแผนภาพแยกแรงเสียดทานต้านการเคลื่อนที่</text>

    <!-- LEFT PANEL: Assembled Wedge + Block System -->
    <rect x="14" y="32" width="270" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="149" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">1. ระบบเวดจ์ดันยกก้อนน้ำหนัก W</text>

    <!-- Floor hatch -->
    <rect x="24" y="198" width="248" height="14" fill="url(#p69-hatch)"/>
    <line x1="24" y1="198" x2="272" y2="198" stroke="#0e2240" stroke-width="1.8"/>

    <!-- Vertical guide wall on right -->
    <rect x="244" y="64" width="16" height="134" fill="url(#p69-hatch)"/>
    <line x1="244" y1="64" x2="244" y2="198" stroke="#0e2240" stroke-width="1.8"/>
    <text x="239" y="76" text-anchor="end" font-size="8" fill="#64748b">ผนังลื่น</text>

    <!-- Wedge (right triangle: left back x=86, y=156..198; thin tip at x=230, y=198) -->
    <!-- Slope tan(alpha) = 42 / 144 => angle ~ 16.3 deg -->
    <polygon points="86,156 230,198 86,198" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
    <text x="128" y="188" font-size="9.5" font-weight="700" fill="#9a3412">เวดจ์ (Wedge)</text>
    <!-- Angle alpha arc at tip (230,198) -->
    <path d="M 192 198 A 38 38 0 0 1 194 187.5" fill="none" stroke="#c2410c" stroke-width="1.5"/>
    <text x="182" y="194" font-size="10" font-weight="800" fill="#c2410c">α</text>

    <!-- Heavy Block W resting on top inclined face (from x=116 to x=244)
         At x=116, slope y = 156 + 42*(30/144) = 164.75
         At x=224, slope y = 156 + 42*(138/144) = 196.25 -> let block bottom match slope from x=122..244 (y=166.5..198? wait give small gap to wall)
         Let wedge tip be x=240, y=198; left back x=86, y=152 (dy=46, dx=154).
         Block bottom from x=136 (y=167) to x=242 (y=198? no, keep block from x=134..242 with top flat at y=98) -->
    <polygon points="134,98 242,98 242,193 134,162" fill="#dbeafe" stroke="#1e40af" stroke-width="1.8"/>
    <text x="188" y="138" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">W</text>
    <!-- Lift arrow -->
    <line x1="188" y1="94" x2="188" y2="68" stroke="#059669" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#p69-arr-blue)"/>
    <text x="194" y="79" font-size="8.5" font-weight="700" fill="#1d4ed8">ทิศถูกยกขึ้น</text>

    <!-- Pushing force P on left of wedge -->
    <line x1="34" y1="178" x2="82" y2="178" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p69-arr-red)"/>
    <text x="48" y="170" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">P</text>
    <text x="58" y="191" text-anchor="middle" font-size="8" font-weight="600" fill="#dc2626">ดันเข้า →</text>

    <!-- RIGHT PANEL: Separated FBDs (Block Top + Wedge Bottom) -->
    <rect x="294" y="32" width="292" height="198" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="440" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">2. แผนภาพ FBD แยกชิ้น (แรงเสียดทานสวนทิศจะเลื่อน)</text>

    <!-- TOP FBD: Block W -->
    <polygon points="392,62 478,62 478,116 392,92" fill="#dbeafe" stroke="#1e40af" stroke-width="1.6"/>
    <text x="435" y="84" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">W</text>
    <!-- Weight W down -->
    <line x1="435" y1="54" x2="435" y2="70" stroke="#dc2626" stroke-width="2" marker-end="url(#p69-arr-red)"/>
    <!-- Wall Normal N3 left -->
    <line x1="514" y1="88" x2="482" y2="88" stroke="#2563eb" stroke-width="2" marker-end="url(#p69-arr-blue)"/>
    <text x="518" y="92" font-size="9.5" font-weight="700" fill="#2563eb">N₃</text>
    <!-- Contact N2 (up-right perpendicular to slope) on Block -->
    <line x1="421" y1="126" x2="430" y2="105" stroke="#2563eb" stroke-width="2" marker-end="url(#p69-arr-blue)"/>
    <text x="410" y="124" font-size="9.5" font-weight="700" fill="#2563eb">N₂</text>
    <!-- Friction f2 (down-right along incline, opposing block sliding up-left relative to wedge) -->
    <line x1="436" y1="106" x2="470" y2="116" stroke="#ea580c" stroke-width="2" marker-end="url(#p69-arr-orange)"/>
    <text x="478" y="121" font-size="9.2" font-weight="700" fill="#ea580c">f₂ = μN₂</text>

    <!-- Dashed separator -->
    <line x1="308" y1="134" x2="572" y2="134" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 3"/>

    <!-- BOTTOM FBD: Wedge -->
    <polygon points="366,154 504,193 366,193" fill="#fed7aa" stroke="#c2410c" stroke-width="1.6"/>
    <text x="404" y="185" font-size="9" font-weight="700" fill="#9a3412">เวดจ์</text>
    <text x="466" y="189" font-size="9" font-weight="800" fill="#c2410c">α</text>

    <!-- Pushing force P right -->
    <line x1="322" y1="175" x2="362" y2="175" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p69-arr-red)"/>
    <text x="336" y="168" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">P</text>

    <!-- Top contact -N2 (down-left into wedge) -->
    <line x1="448" y1="145" x2="439" y2="171" stroke="#2563eb" stroke-width="2" marker-end="url(#p69-arr-blue)"/>
    <text x="454" y="153" font-size="9.5" font-weight="700" fill="#2563eb">N₂</text>
    <!-- Top contact -f2 (up-left along wedge top, resisting P) -->
    <line x1="432" y1="171" x2="394" y2="160" stroke="#ea580c" stroke-width="2" marker-end="url(#p69-arr-orange)"/>
    <text x="404" y="152" font-size="9" font-weight="700" fill="#ea580c">f₂</text>

    <!-- Bottom floor Normal N1 up -->
    <line x1="432" y1="222" x2="432" y2="197" stroke="#2563eb" stroke-width="2" marker-end="url(#p69-arr-blue)"/>
    <text x="444" y="218" font-size="9.5" font-weight="700" fill="#2563eb">N₁</text>
    <!-- Bottom floor Friction f1 left (resisting P) -->
    <line x1="428" y1="201" x2="380" y2="201" stroke="#ea580c" stroke-width="2" marker-end="url(#p69-arr-orange)"/>
    <text x="374" y="215" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ea580c">f₁ = μN₁</text>

    <text x="536" y="176" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">คู่แรงกิริยา</text>
    <text x="536" y="188" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">ทิศตรงข้าม!</text>
  </svg>
  `;

  const p69 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กลศาสตร์วิศวกรรม',
    badge: 'เจาะลึก',
    title: 'แรงเสียดทานบนระนาบเอียงและเวดจ์',
    subtitle: 'หลักการตั้งสมดุลแรงเสียดทานขณะเริ่มเคลื่อนที่ และเงื่อนไขการล็อกตัวเองไม่ให้ไถลกลับ',
    pageNum: '69',
    bodyHtml: `
      <div class="diagram-box">${p69Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">หัวข้อ / เงื่อนไข</th>
              <th style="width:38%;">สมการสมดุลและเกณฑ์ตรวจสอบ</th>
              <th style="width:34%;">ความหมายเชิงวิศวกรรม</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">แรงเสียดทานสถิตสูงสุด</td>
              <td class="col-formula">f<span class="sub">max</span> = &mu;<span class="sub">s</span> N &nbsp;|&nbsp; &phi;<span class="sub">s</span> = tan<span class="sup">&minus;1</span>(&mu;<span class="sub">s</span>)</td>
              <td>ใช้เมื่อวัตถุ <strong>กำลังจะเริ่มเคลื่อนที่</strong> (Impending Motion)</td>
            </tr>
            <tr>
              <td class="col-key">บล็อกบนพื้นเอียงมุม &theta;</td>
              <td class="col-formula">N = W cos&theta; &nbsp;|&nbsp; f<span class="sub">req</span> = W sin&theta;</td>
              <td>ไม่ไถลลงเองเมื่อ <span class="math">&theta; &le; &phi;<span class="sub">s</span></span> (หรือ <span class="math">tan&theta; &le; &mu;<span class="sub">s</span></span>)</td>
            </tr>
            <tr>
              <td class="col-key">แรงดันเวดจ์ยก W (ผนังลื่น)</td>
              <td class="col-formula">P = W [tan&phi;<span class="sub">s</span> + tan(&alpha; + &phi;<span class="sub">s</span>)]</td>
              <td>แรงดันลดลงมากเมื่อมุมเวดจ์ <span class="math">&alpha;</span> แหลมและ <span class="math">&mu;<span class="sub">s</span></span> ต่ำ</td>
            </tr>
            <tr>
              <td class="col-key">เงื่อนไขล็อกตัวเอง (Self-Locking)</td>
              <td class="col-formula">&alpha; &lt; &phi;<span class="sub">s</span> &nbsp;<span style="font-weight:400;font-size:8.2pt;">(เกณฑ์ปลอดภัย; เวดจ์ 2 ผิว &alpha; &lt; 2&phi;<span class="sub">s</span>)</span></td>
              <td>เมื่อปล่อยแรงดัน (<span class="math">P=0</span>) เวดจ์จะ <strong>ไม่เลื่อนถอยออก</strong> เอง</td>
            </tr>
            <tr>
              <td class="col-key">กฎการตรวจสภาวะล้ม vs ไถล</td>
              <td class="col-formula">ไถล: P = &mu;<span class="sub">s</span>W &nbsp;|&nbsp; ล้ม: P&middot;h = W(b/2)</td>
              <td>เทียบค่า P ทั้งสองกรณี — <strong>ค่า P ที่น้อยกว่าจะเกิดก่อน!</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        เคล็ดลับวาด FBD เวดจ์: ใส่ทิศลูกศรแรงเสียดทานให้ "ต้านทิศการเลื่อนสัมพัทธ์" เสมอ และคู่แรงสัมผัส (N<span class="sub">2</span>, f<span class="sub">2</span>) บนบล็อกกับเวดจ์ต้องชี้ตรงข้ามกัน!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณแรงดันเวดจ์และการล็อกตัวเอง',
      html: 'บล็อกหนัก <strong>W = 10 kN</strong> วางบนเวดจ์มุม <strong>&alpha; = 10&deg;</strong> ผนังข้างลื่น ผิวบน&ndash;ล่างเวดจ์มี <strong>&mu;<span class="sub">s</span> = 0.25</strong>:<br/>&bull; มุมเสียดทาน <strong>&phi;<span class="sub">s</span> = tan<span class="sup">&minus;1</span>(0.25) = 14.04&deg;</strong> &rArr; ตรวจล็อกตัวเอง: &alpha; = 10&deg; &lt; &phi;<span class="sub">s</span> = 14.04&deg; <strong>(ล็อกตัวเองได้ ไม่ไถลกลับ!)</strong><br/>&bull; แรงดันเริ่มยกขึ้น: <strong>P = 10 [tan(14.04&deg;) + tan(10&deg;+14.04&deg;)] = 10 (0.25 + 0.446) = 6.96 kN</strong> (น้อยกว่าน้ำหนัก W = 10 kN!)',
    },
  });

  // ============================================================
  // PAGE 70: งานเสมือนในระบบกลศาสตร์ (Virtual Work)
  // ============================================================
  const p70Svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p70-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p70-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p70-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">หลักงานเสมือน (Principle of Virtual Work): แก้กลไกหลายชิ้นได้โดยไม่ต้องแยกหาแรงภายใน</text>

    <!-- LEFT PANEL: Hinged Toggle Mechanism with Virtual Displacement -->
    <rect x="14" y="32" width="356" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="192" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">กลไกข้อพับ (Toggle) รับแรง P และ F เมื่อขยับมุม +δθ</text>

    <!-- Floor line at y = 176 -->
    <line x1="28" y1="176" x2="352" y2="176" stroke="#64748b" stroke-width="1.8"/>

    <!-- Original configuration (theta = 30 deg, L = 128px):
         A = (66, 176)
         B = (66 + 111, 176 - 64) = (177, 112)
         C = (66 + 222, 176) = (288, 176) -->
    <!-- Displaced Ghost configuration (theta + d_theta = 40 deg, L = 128px):
         A' = (66, 176)
         B' = (66 + 98, 176 - 82) = (164, 94)
         C' = (66 + 196, 176) = (262, 176) -->

    <!-- Ghost bars (dashed blue) -->
    <g stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 3.5" stroke-linecap="round">
      <line x1="66" y1="176" x2="164" y2="94"/>
      <line x1="164" y1="94" x2="262" y2="176"/>
    </g>
    <circle cx="164" cy="94" r="3.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <circle cx="262" cy="176" r="3.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <text x="150" y="92" font-size="9" font-weight="700" fill="#2563eb">B'</text>
    <text x="257" y="166" font-size="9" font-weight="700" fill="#2563eb">C'</text>

    <!-- Solid original bars -->
    <g stroke="#0e2240" stroke-width="3.2" stroke-linecap="round">
      <line x1="66" y1="176" x2="177" y2="112"/>
      <line x1="177" y1="112" x2="288" y2="176"/>
    </g>
    <text x="122" y="156" font-size="9.5" font-weight="700" fill="#0e2240">L</text>
    <text x="235" y="140" font-size="9.5" font-weight="700" fill="#0e2240">L</text>

    <!-- Pin A -->
    <polygon points="66,178 57,191 75,191" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="51" y1="191" x2="81" y2="191" stroke="#0e2240" stroke-width="1.6"/>
    <text x="48" y="172" font-size="10.5" font-weight="700" fill="#0e2240">A</text>

    <!-- Roller C -->
    <circle cx="288" cy="182" r="5" fill="#dbeafe" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="274" y1="188" x2="302" y2="188" stroke="#0e2240" stroke-width="1.6"/>
    <text x="296" y="168" font-size="10.5" font-weight="700" fill="#0e2240">C</text>

    <!-- Hinge B -->
    <circle cx="177" cy="112" r="4.5" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <text x="186" y="114" font-size="10.5" font-weight="700" fill="#0e2240">B</text>

    <!-- Active External Load P down at B -->
    <line x1="177" y1="62" x2="177" y2="104" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p70-arr-red)"/>
    <text x="188" y="75" font-size="11.5" font-weight="800" fill="#dc2626">P</text>

    <!-- Active External Force F left at C -->
    <line x1="342" y1="176" x2="297" y2="176" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p70-arr-red)"/>
    <text x="330" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#dc2626">F</text>

    <!-- Virtual displacement arrows delta_y_B and delta_x_C -->
    <line x1="168" y1="112" x2="168" y2="97" stroke="#059669" stroke-width="2" marker-end="url(#p70-arr-green)"/>
    <text x="144" y="106" text-anchor="end" font-size="9.5" font-weight="700" fill="#059669">+δy_B</text>

    <line x1="288" y1="196" x2="265" y2="196" stroke="#059669" stroke-width="2" marker-end="url(#p70-arr-green)"/>
    <text x="276" y="210" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">−δx_C</text>

    <!-- Angle theta and delta_theta -->
    <path d="M 104 176 A 38 38 0 0 0 99 157" fill="none" stroke="#0e2240" stroke-width="1.3"/>
    <text x="108" y="169" font-size="9.5" font-weight="700" fill="#0e2240">θ</text>
    <path d="M 99 157 A 38 38 0 0 0 95 151" fill="none" stroke="#2563eb" stroke-width="1.8"/>
    <text x="83" y="146" font-size="8.5" font-weight="700" fill="#2563eb">+δθ</text>

    <!-- Geometry equations footer inside left box -->
    <rect x="24" y="200" width="218" height="22" rx="5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
    <text x="133" y="214.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#065f46">y_B = L·sinθ  |  x_C = 2L·cosθ</text>

    <!-- RIGHT PANEL: Zero-Work Forces Checklist -->
    <rect x="380" y="32" width="206" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="483" y="50" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">แรงที่ทำงานเสมือน = 0 (ตัดทิ้งได้เลย)</text>

    <g transform="translate(390, 60)">
      <rect x="0" y="0" width="186" height="34" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
      <text x="10" y="14" font-size="9.2" font-weight="700" fill="#1e40af">1. จุดหมุนยึดแน่น (Smooth Pin)</text>
      <text x="10" y="27" font-size="8.2" fill="#475569">จุด A ไม่ขยับ (δr = 0) → Aₓ, Aᵧ ไม่ทำงาน</text>
    </g>
    <g transform="translate(390, 100)">
      <rect x="0" y="0" width="186" height="34" rx="6" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
      <text x="10" y="14" font-size="9.2" font-weight="700" fill="#065f46">2. แรงตั้งฉากลูกกลิ้ง (Roller N)</text>
      <text x="10" y="27" font-size="8.2" fill="#475569">ตั้งฉากแนวเคลื่อนที่ (cos 90° = 0)</text>
    </g>
    <g transform="translate(390, 140)">
      <rect x="0" y="0" width="186" height="34" rx="6" fill="#fff7ed" stroke="#fed7aa" stroke-width="1"/>
      <text x="10" y="14" font-size="9.2" font-weight="700" fill="#c2410c">3. แรงภายในชิ้นส่วนแข็งเกร็ง</text>
      <text x="10" y="27" font-size="8.2" fill="#475569">แรงกิริยา–ปฏิกิริยาที่ข้อ B หักล้างกันเอง</text>
    </g>
    <g transform="translate(390, 180)">
      <rect x="0" y="0" width="186" height="38" rx="6" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1"/>
      <text x="10" y="14" font-size="9.2" font-weight="700" fill="#581c87">4. เชือกไม่ยืด (Inextensible Cable)</text>
      <text x="10" y="27" font-size="8.2" fill="#475569">ความยาวคงที่ (δL = 0) → แรงตึงหักล้าง</text>
    </g>
  </svg>
  `;

  const p70 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กลศาสตร์วิศวกรรม',
    badge: 'เจาะลึก',
    title: 'งานเสมือนในระบบกลศาสตร์',
    subtitle: 'แก้สมดุลระบบกลไกหลายชิ้นส่วนอย่างรวดเร็วด้วยอนุพันธ์การขจัดเสมือนโดยไม่ต้องแยก FBD',
    pageNum: '70',
    bodyHtml: `
      <div class="diagram-box">${p70Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">หลักการ / สมการ</th>
              <th style="width:39%;">สูตรคณิตศาสตร์</th>
              <th style="width:34%;">ข้อควรจำและกฎเครื่องหมาย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">สมการงานเสมือนรวม</td>
              <td class="col-formula">&delta;U = &Sigma;F&middot;&delta;r + &Sigma;M&thinsp;&delta;&theta; = 0</td>
              <td>ระบบอยู่ในสมดุลเมื่อผลรวมงานเสมือนของ <strong>แรงกระทำ (Active Forces)</strong> = 0</td>
            </tr>
            <tr>
              <td class="col-key">งานเสมือนของแรงเชิงเส้น</td>
              <td class="col-formula">&delta;U<span class="sub">F</span> = F<span class="sub">x</span>&delta;x + F<span class="sub">y</span>&delta;y</td>
              <td>แรงทิศเดียวกับการขจัด = <strong>(+)</strong>, สวนทิศ = <strong>(&minus;)</strong></td>
            </tr>
            <tr>
              <td class="col-key">งานเสมือนของโมเมนต์</td>
              <td class="col-formula">&delta;U<span class="sub">M</span> = M&thinsp;&delta;&theta;</td>
              <td>มุมหมุน <span class="math">&delta;&theta;</span> มีหน่วยเป็น <strong>เรเดียน</strong>; หมุนตามโมเมนต์ = (+)</td>
            </tr>
            <tr>
              <td class="col-key">อนุพันธ์พิกัดเรขาคณิต</td>
              <td class="col-formula">&delta;(L sin&theta;) = L cos&theta;&thinsp;&delta;&theta; &nbsp;|&nbsp; &delta;(L cos&theta;) = &minus;L sin&theta;&thinsp;&delta;&theta;</td>
              <td>เขียนพิกัดทุกจุดด้วย <strong>ตัวแปรอิสระเดียว (&theta;)</strong> ก่อนหาอนุพันธ์</td>
            </tr>
            <tr>
              <td class="col-key">เสถียรภาพพลังงานศักย์ (V)</td>
              <td class="col-formula">สมดุล: dV/d&theta; = 0 &nbsp;|&nbsp; d<span class="sup">2</span>V/d&theta;<span class="sup">2</span> &gt; 0 (เสถียร)</td>
              <td><span class="math">d<span class="sup">2</span>V/d&theta;<span class="sup">2</span> &lt; 0</span> ไม่เสถียร (ล้มง่าย) · <span class="math">= 0</span> สมดุลสะเทิน</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        เหมาะที่สุดกับโจทย์ "กลไกคีมหนีบ / แม่แรงกรรไกร / คันโยก" ที่มี 1 องศาอิสระ — ทำเสร็จใน 3 บรรทัดโดยไม่แตะแรงที่จุดหมุนเลย!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างกลไกข้อพับ (Toggle) ในภาพ',
      html: 'ก้าน AB = BC = L ทำมุม <strong>&theta; = 30&deg;</strong> รับแรงกด <strong>P = 20 kN</strong> ที่ข้อ B จงหาแรงดัน F ที่ลูกกลิ้ง C:<br/>&bull; พิกัด: y<span class="sub">B</span> = L sin&theta; &rArr; <strong>&delta;y<span class="sub">B</span> = +L cos&theta;&thinsp;&delta;&theta;</strong> (ขึ้น สวนทาง P&darr;) &nbsp;|&nbsp; x<span class="sub">C</span> = 2L cos&theta; &rArr; <strong>&delta;x<span class="sub">C</span> = &minus;2L sin&theta;&thinsp;&delta;&theta;</strong> (ไปซ้าย ทิศเดียวกับ F&larr;)<br/>&bull; ตั้งสมการ &delta;U = 0: &minus;P(L cos&theta;&thinsp;&delta;&theta;) + F(2L sin&theta;&thinsp;&delta;&theta;) = 0 &rArr; <strong>F = P / (2 tan&theta;) = 20 / (2 tan 30&deg;) = 17.32 kN</strong> (10&radic;3 kN)',
    },
  });

  // ============================================================
  // PAGE 71: การเคลื่อนที่แบบโปรเจกไทล์และพลศาสตร์เบื้องต้น
  // ============================================================
  const p71Svg = `
  <svg viewBox="0 0 600 228" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p71-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p71-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p71-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="p71-arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">วิถีโปรเจกไทล์ (แกน X ความเร็วคงที่ · แกน Y ตกอิสระความเร่ง g) และหลักพลังงาน</text>

    <!-- LEFT PANEL: Projectile Trajectory -->
    <rect x="14" y="30" width="388" height="184" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>

    <!-- Ground axis x and vertical axis y -->
    <line x1="48" y1="176" x2="386" y2="176" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="56" y1="184" x2="56" y2="42" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>
    <text x="386" y="190" text-anchor="end" font-size="9.5" font-weight="700" fill="#0e2240">x (ระยะราบ)</text>
    <text x="48" y="46" text-anchor="end" font-size="9.5" font-weight="700" fill="#0e2240">y</text>

    <!-- Parabolic trajectory from (56,176) peaking at (210,72) landing at (364,176)
         Quadratic Bezier: Q 210,-32 364,176 -> midpoint y = 0.25*176 + 0.5*(-32) + 0.25*176 = 72! EXACT! -->
    <path d="M 56 176 Q 210 -32 364 176" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="6 3"/>

    <!-- Initial velocity v0 and components -->
    <line x1="56" y1="176" x2="112" y2="104" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p71-arr-red)"/>
    <text x="114" y="100" font-size="11" font-weight="800" fill="#dc2626">v₀</text>
    <line x1="56" y1="176" x2="112" y2="176" stroke="#059669" stroke-width="2" marker-end="url(#p71-arr-green)"/>
    <text x="115" y="168" font-size="8.8" font-weight="700" fill="#059669">v₀ₓ = v₀cosθ</text>
    <line x1="56" y1="176" x2="56" y2="104" stroke="#059669" stroke-width="2" marker-end="url(#p71-arr-green)"/>
    <text x="61" y="96" font-size="8.6" font-weight="700" fill="#059669">v₀ᵧ=v₀sinθ</text>
    <!-- Angle theta arc -->
    <path d="M 88 176 A 32 32 0 0 0 76 151" fill="none" stroke="#dc2626" stroke-width="1.4"/>
    <text x="90" y="161" font-size="9.5" font-weight="700" fill="#dc2626">θ</text>

    <!-- Apex point (210, 72) -->
    <circle cx="210" cy="72" r="4" fill="#dc2626"/>
    <line x1="210" y1="72" x2="258" y2="72" stroke="#059669" stroke-width="2" marker-end="url(#p71-arr-green)"/>
    <text x="210" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">จุดสูงสุด: vᵧ = 0, v = v₀ₓ</text>
    <text x="262" y="75" font-size="8.6" font-weight="700" fill="#059669">v₀ₓ คงที่</text>

    <!-- H_max dimension -->
    <line x1="210" y1="77" x2="210" y2="173" stroke="#475569" stroke-width="1.2" marker-start="url(#p71-arr-dim)" marker-end="url(#p71-arr-dim)"/>
    <rect x="178" y="114" width="64" height="20" rx="4" fill="#fefce8" stroke="#fde047" stroke-width="1"/>
    <text x="210" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="#854d0e">H_max</text>

    <!-- Gravity arrow -->
    <line x1="318" y1="70" x2="318" y2="100" stroke="#7c3aed" stroke-width="2" marker-end="url(#p71-arr-blue)"/>
    <text x="325" y="88" font-size="9" font-weight="700" fill="#6d28d9">aᵧ = −g</text>

    <!-- Range R dimension -->
    <line x1="58" y1="196" x2="362" y2="196" stroke="#475569" stroke-width="1.4" marker-start="url(#p71-arr-dim)" marker-end="url(#p71-arr-dim)"/>
    <rect x="155" y="187" width="110" height="17" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
    <text x="210" y="199" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">ระยะไกล R = v₀²sin2θ / g</text>
    <circle cx="364" cy="176" r="3.5" fill="#0e2240"/>

    <!-- RIGHT PANEL: Dynamics Energy & Momentum Summary -->
    <rect x="412" y="30" width="174" height="184" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="499" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#0e2240">3 เครื่องมือหลักของพลศาสตร์</text>

    <rect x="422" y="56" width="154" height="44" rx="7" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="499" y="71" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1e40af">1. กฎนิวตัน (หาความเร่ง a)</text>
    <text x="499" y="88" text-anchor="middle" font-size="10" font-weight="800" fill="#0e2240">ΣF = m·a</text>

    <rect x="422" y="106" width="154" height="46" rx="7" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
    <text x="499" y="121" text-anchor="middle" font-size="9.2" font-weight="700" fill="#065f46">2. งาน–พลังงาน (แรง-ระยะทาง)</text>
    <text x="499" y="138" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0e2240">T₁ + U₁₋₂ = T₂</text>

    <rect x="422" y="158" width="154" height="46" rx="7" fill="#fff7ed" stroke="#fed7aa" stroke-width="1"/>
    <text x="499" y="173" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">3. ดล–โมเมนตัม (แรง-เวลา/ชน)</text>
    <text x="499" y="190" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0e2240">mv₁ + ∫Fdt = mv₂</text>
  </svg>
  `;

  const p71 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กลศาสตร์วิศวกรรม',
    badge: 'เจาะลึก',
    title: 'การเคลื่อนที่แบบโปรเจกไทล์และพลศาสตร์เบื้องต้น',
    subtitle: 'สรุปสูตรจลนศาสตร์ แนวโค้ง กฎข้อที่ 2 ของนิวตัน และหลักงาน–พลังงานที่ออกสอบ กว. ประจำ',
    pageNum: '71',
    bodyHtml: `
      <div class="diagram-box">${p71Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:26%;">หัวข้อพลศาสตร์</th>
              <th style="width:44%;">สูตรสำคัญที่ต้องจำ</th>
              <th style="width:30%;">จุดสังเกตและเงื่อนไข</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">แนวตรง (ความเร่ง a คงที่)</td>
              <td class="col-formula">v = v<span class="sub">0</span>+at &nbsp;|&nbsp; s = v<span class="sub">0</span>t+&frac12;at<span class="sup">2</span> &nbsp;|&nbsp; v<span class="sup">2</span> = v<span class="sub">0</span><span class="sup">2</span>+2as</td>
              <td>ใช้ได้เฉพาะเมื่อความเร่ง <strong>a คงที่</strong> เท่านั้น</td>
            </tr>
            <tr>
              <td class="col-key">โปรเจกไทล์ (แกน X, Y)</td>
              <td class="col-formula">x = (v<span class="sub">0</span>cos&theta;)t &nbsp;|&nbsp; y = (v<span class="sub">0</span>sin&theta;)t &minus; &frac12;gt<span class="sup">2</span></td>
              <td>ไม่คิดแรงต้านอากาศ: <span class="math">a<span class="sub">x</span> = 0, a<span class="sub">y</span> = &minus;g</span></td>
            </tr>
            <tr>
              <td class="col-key">ระยะสูงสุด &amp; ระยะตกไกลสุด</td>
              <td class="col-formula">H<span class="sub">max</span> = v<span class="sub">0</span><span class="sup">2</span>sin<span class="sup">2</span>&theta; / (2g) &nbsp;|&nbsp; R = v<span class="sub">0</span><span class="sup">2</span>sin2&theta; / g</td>
              <td>ตกไกลสุดเมื่อมุมยิง <strong>&theta; = 45&deg;</strong> (sin 90&deg; = 1)</td>
            </tr>
            <tr>
              <td class="col-key">ความเร่งแนวโค้ง (n&ndash;t)</td>
              <td class="col-formula">&Sigma;F<span class="sub">n</span> = m(v<span class="sup">2</span>/&rho;) &nbsp;|&nbsp; &Sigma;F<span class="sub">t</span> = m(dv/dt)</td>
              <td><span class="math">a<span class="sub">n</span></span> ชี้เข้าศูนย์กลางโค้งเสมอ (ออกแบบทางโค้ง)</td>
            </tr>
            <tr>
              <td class="col-key">หลักงานและพลังงาน</td>
              <td class="col-formula">T<span class="sub">1</span> + U<span class="sub">1&minus;2</span> = T<span class="sub">2</span> &nbsp;(T = &frac12;mv<span class="sup">2</span>, V<span class="sub">e</span> = &frac12;kx<span class="sup">2</span>)</td>
              <td>งานแรงเสียดทานติดลบ (<span class="math">&minus;&mu;Ns</span>), ไม่ต้องหาความเร่ง a</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        เทคนิคเลือกสูตรเร็ว: โจทย์ให้ แรง + ความเร็ว + ระยะทาง &rarr; ใช้ <strong>งาน–พลังงาน</strong> | โจทย์ให้ แรง + ความเร็ว + เวลา &rarr; ใช้ <strong>ดล–โมเมนตัม</strong>!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างโปรเจกไทล์ (g = 9.81 ม./วินาที²)',
      html: 'ยิงวัตถุด้วย <strong>v<span class="sub">0</span> = 20 ม./วินาที</strong> มุม <strong>&theta; = 30&deg;</strong> บนพื้นราบ: แตกได้ v<span class="sub">0x</span> = 20 cos 30&deg; = <strong>17.32 ม./วินาที</strong>, v<span class="sub">0y</span> = 20 sin 30&deg; = <strong>10 ม./วินาที</strong><br/>&bull; สูงสุด <strong>H<span class="sub">max</span> = 10<span class="sup">2</span> / (2&times;9.81) = 5.10 ม.</strong> &nbsp;&bull; เวลาลอย <strong>t = 2(10)/9.81 = 2.04 วินาที</strong> &nbsp;&bull; ระยะไกล <strong>R = 20<span class="sup">2</span> sin 60&deg; / 9.81 = 35.31 ม.</strong>',
    },
  });

  // ============================================================
  // PAGE 72: วงกลมของโมร์สำหรับหน่วยแรง (Mohr's Circle)
  // ============================================================
  const p72Svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p72-arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155"/>
      </marker>
      <marker id="p72-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p72-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="237" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">วงกลมของโมร์ (Mohr's Circle): ตัวอย่าง σₓ = 90, σᵧ = 30, τₓᵧ = +40 MPa</text>

    <!-- LEFT PANEL: Precision Mohr's Circle
         Scale: 1 MPa = 1.45 px, Origin (sigma=0, tau=0) at (98, 134)
         C(60, 0) -> (98 + 87, 134) = (185, 134)
         R = 50 MPa -> 72.5 px
         sigma1(110, 0) -> (257.5, 134)
         sigma2(10, 0)  -> (112.5, 134)
         tau_max(60, +-50) -> (185, 61.5) and (185, 206.5)
         Point A(90, +40) [with +tau down]: (185 + 43.5, 134 + 58) = (228.5, 192)
         Point B(30, -40): (185 - 43.5, 134 - 58) = (141.5, 76) -->
    <rect x="14" y="30" width="356" height="200" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>

    <!-- Axes -->
    <line x1="56" y1="134" x2="348" y2="134" stroke="#334155" stroke-width="1.5" marker-end="url(#p72-arr-axis)"/>
    <line x1="98" y1="42" x2="98" y2="222" stroke="#334155" stroke-width="1.5" marker-end="url(#p72-arr-axis)"/>
    <text x="352" y="138" font-size="11" font-weight="700" fill="#0e2240">+σ</text>
    <text x="98" y="232" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">+τ (ลงล่าง)</text>
    <text x="92" y="48" text-anchor="end" font-size="9" fill="#64748b">−τ</text>

    <!-- Mohr's Circle -->
    <circle cx="185" cy="134" r="72.5" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.4"/>

    <!-- Diameter AB -->
    <line x1="141.5" y1="76" x2="228.5" y2="192" stroke="#dc2626" stroke-width="1.8"/>
    <!-- Vertical projection from A to sigma axis (30-40-50 triangle!) -->
    <line x1="228.5" y1="134" x2="228.5" y2="192" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
    <text x="234" y="166" font-size="8.5" font-weight="600" fill="#64748b">τₓᵧ=40</text>
    <text x="206" y="130" text-anchor="middle" font-size="8.2" font-weight="600" fill="#64748b">30</text>

    <!-- Radius R line to top tau_max -->
    <line x1="185" y1="134" x2="185" y2="61.5" stroke="#059669" stroke-width="1.8" stroke-dasharray="4 2.5"/>
    <circle cx="185" cy="61.5" r="3.5" fill="#059669"/>
    <text x="192" y="56" font-size="9.5" font-weight="800" fill="#059669">τ_max = R = 50</text>
    <text x="180" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#059669">R</text>

    <!-- Angle 2*theta_p arc from CA (angle +53.13 deg down from +x) CCW to C-sigma1 (0 deg) -->
    <path d="M 213 134 A 28 28 0 0 1 201.8 156.4" fill="none" stroke="#ea580c" stroke-width="1.8"/>
    <text x="219" y="151" font-size="9.5" font-weight="800" fill="#ea580c">2θₚ</text>

    <!-- Key Points -->
    <!-- Center C -->
    <circle cx="185" cy="134" r="3.8" fill="#0e2240"/>
    <text x="176" y="148" text-anchor="end" font-size="9" font-weight="700" fill="#0e2240">C(60,0)</text>
    <!-- Principal sigma2 -->
    <circle cx="112.5" cy="134" r="4" fill="#dc2626"/>
    <text x="116" y="150" font-size="9.2" font-weight="800" fill="#dc2626">σ₂=10</text>
    <!-- Principal sigma1 -->
    <circle cx="257.5" cy="134" r="4" fill="#dc2626"/>
    <text x="263" y="129" font-size="9.5" font-weight="800" fill="#dc2626">σ₁=110</text>
    <!-- Point A & B -->
    <circle cx="228.5" cy="192" r="4" fill="#dc2626"/>
    <text x="234" y="203" font-size="9" font-weight="700" fill="#1e293b">A(σₓ, τₓᵧ) = (90, 40)</text>
    <circle cx="141.5" cy="76" r="3.5" fill="#1d4ed8"/>
    <text x="136" y="72" text-anchor="end" font-size="8.8" font-weight="700" fill="#1d4ed8">B(30,−40)</text>

    <!-- RIGHT PANEL: Physical Element Rotation Rule -->
    <rect x="380" y="30" width="206" height="200" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="483" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#0e2240">ความสัมพันธ์มุมจริง vs วงกลม</text>

    <!-- Original Element -->
    <g transform="translate(414, 72)">
      <rect x="0" y="0" width="42" height="42" fill="#dbeafe" stroke="#0e2240" stroke-width="1.5"/>
      <line x1="42" y1="21" x2="58" y2="21" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p72-arr-red)"/>
      <line x1="0" y1="21" x2="-16" y2="21" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p72-arr-red)"/>
      <line x1="21" y1="0" x2="21" y2="-13" stroke="#2563eb" stroke-width="1.6" marker-end="url(#p72-arr-blue)"/>
      <line x1="46" y1="34" x2="46" y2="8" stroke="#ea580c" stroke-width="1.6" marker-end="url(#p72-arr-red)"/>
      <text x="21" y="24" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0e2240">เดิม</text>
      <text x="21" y="56" text-anchor="middle" font-size="8.2" fill="#475569">(σₓ, σᵧ, τₓᵧ)</text>
    </g>

    <!-- Arrow -> Rotated Principal Element -->
    <text x="488" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#ea580c">↻ θₚ</text>

    <g transform="translate(534, 93) rotate(-26.6)">
      <rect x="-20" y="-20" width="40" height="40" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
      <line x1="20" y1="0" x2="36" y2="0" stroke="#dc2626" stroke-width="2" marker-end="url(#p72-arr-red)"/>
      <line x1="-20" y1="0" x2="-36" y2="0" stroke="#dc2626" stroke-width="2" marker-end="url(#p72-arr-red)"/>
      <text x="0" y="3" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">τ = 0</text>
    </g>
    <text x="534" y="128" text-anchor="middle" font-size="8.5" font-weight="700" fill="#059669">ระนาบหลัก (σ₁, σ₂)</text>

    <!-- Key Rules Box -->
    <rect x="390" y="140" width="186" height="80" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.1"/>
    <text x="483" y="156" text-anchor="middle" font-size="9.2" font-weight="800" fill="#854d0e">3 กฎทองอ่านวงกลมโมร์</text>
    <text x="398" y="172" font-size="8.4" fill="#1e293b">&bull; มุมในวงกลม = <tspan font-weight="700">2 เท่า</tspan> ของมุมจริง (2θ)</text>
    <text x="398" y="187" font-size="8.4" fill="#1e293b">&bull; ที่ระนาบหลัก (σ₁, σ₂): <tspan font-weight="700">τ = 0 เสมอ</tspan></text>
    <text x="398" y="202" font-size="8.4" fill="#1e293b">&bull; ระนาบ τ_max ห่างระนาบหลัก <tspan font-weight="700">45°</tspan></text>
    <text x="398" y="214" font-size="8.2" fill="#475569">  (90° บนวงกลม) และมี σ = σ_avg</text>
  </svg>
  `;

  const p72 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กำลังวัสดุ',
    badge: 'เจาะลึก',
    title: 'วงกลมของโมร์สำหรับหน่วยแรง',
    subtitle: 'เครื่องมือกราฟิกและสูตรหาหน่วยแรงหลัก (σ₁, σ₂) และหน่วยแรงเฉือนสูงสุด (τ_max) ใน 2 มิติ',
    pageNum: '72',
    bodyHtml: `
      <div class="diagram-box">${p72Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">พารามิเตอร์วงกลมโมร์</th>
              <th style="width:42%;">สูตรคำนวณมาตรฐาน</th>
              <th style="width:30%;">ความหมายและจุดเน้น</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">จุดศูนย์กลาง (&sigma;<span class="sub">avg</span>)</td>
              <td class="col-formula">&sigma;<span class="sub">avg</span> = (&sigma;<span class="sub">x</span> + &sigma;<span class="sub">y</span>) / 2</td>
              <td>เป็นหน่วยแรงตั้งฉากบนระนาบที่เกิด <span class="math">&tau;<span class="sub">max</span></span></td>
            </tr>
            <tr>
              <td class="col-key">รัศมีวงกลม (R)</td>
              <td class="col-formula">R = &radic;[ ((&sigma;<span class="sub">x</span> &minus; &sigma;<span class="sub">y</span>)/2)<span class="sup">2</span> + &tau;<span class="sub">xy</span><span class="sup">2</span> ]</td>
              <td>เท่ากับ <strong>&tau;<span class="sub">max</span> ในระนาบ</strong> (In-Plane Max Shear)</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยแรงหลัก (&sigma;<span class="sub">1</span>, &sigma;<span class="sub">2</span>)</td>
              <td class="col-formula">&sigma;<span class="sub">1,2</span> = &sigma;<span class="sub">avg</span> &plusmn; R</td>
              <td>ค่าหน่วยแรงตั้งฉากมากสุด&ndash;น้อยสุด (<span class="math">&tau; = 0</span>)</td>
            </tr>
            <tr>
              <td class="col-key">มุมเอียงระนาบหลัก (&theta;<span class="sub">p</span>)</td>
              <td class="col-formula">tan 2&theta;<span class="sub">p</span> = 2&tau;<span class="sub">xy</span> / (&sigma;<span class="sub">x</span> &minus; &sigma;<span class="sub">y</span>)</td>
              <td>หมุนจากแกน x ไปหา <span class="math">&sigma;<span class="sub">1</span></span>; ระนาบเฉือน <span class="math">&theta;<span class="sub">s</span> = &theta;<span class="sub">p</span> &plusmn; 45&deg;</span></td>
            </tr>
            <tr>
              <td class="col-key">เฉือนสูงสุดสัมบูรณ์ (3 มิติ)</td>
              <td class="col-formula">&tau;<span class="sub">abs,max</span> = max(|&sigma;<span class="sub">1</span>&minus;&sigma;<span class="sub">2</span>|, |&sigma;<span class="sub">1</span>|, |&sigma;<span class="sub">2</span>|) / 2</td>
              <td>ถ้า <span class="math">&sigma;<span class="sub">1</span>, &sigma;<span class="sub">2</span></span> เครื่องหมายเดียวกัน ให้เทียบกับ <span class="math">&sigma;<span class="sub">3</span> = 0</span>!</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        กับดักข้อสอบ กว.: เมื่อ &sigma;<span class="sub">1</span> และ &sigma;<span class="sub">2</span> เป็นบวกทั้งคู่ (หรือลบทั้งคู่) ค่า &tau;<span class="sub">abs,max</span> จะเท่ากับ |&sigma;<span class="sub">max</span>|/2 ซึ่ง <strong>ใหญ่กว่ารัศมี R</strong>!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างวงกลมโมร์ (ตรงกับภาพด้านบน)',
      html: 'กำหนด <strong>&sigma;<span class="sub">x</span> = +90</strong>, <strong>&sigma;<span class="sub">y</span> = +30</strong>, <strong>&tau;<span class="sub">xy</span> = +40 MPa</strong>: &nbsp;&sigma;<span class="sub">avg</span> = (90+30)/2 = <strong>60 MPa</strong>, &nbsp;R = &radic;(30<span class="sup">2</span> + 40<span class="sup">2</span>) = <strong>50 MPa</strong><br/>&bull; หน่วยแรงหลัก: <strong>&sigma;<span class="sub">1</span> = 60+50 = 110 MPa</strong>, <strong>&sigma;<span class="sub">2</span> = 60&minus;50 = 10 MPa</strong>, &nbsp;tan 2&theta;<span class="sub">p</span> = 80/60 &rArr; 2&theta;<span class="sub">p</span> = 53.13&deg; &rArr; <strong>&theta;<span class="sub">p</span> = 26.57&deg;</strong><br/>&bull; เฉือนสูงสุดในระนาบ <strong>&tau;<span class="sub">max</span> = R = 50 MPa</strong> แต่เฉือนสูงสุดสัมบูรณ์ 3 มิติ <strong>&tau;<span class="sub">abs,max</span> = 110/2 = 55 MPa</strong>!',
    },
  });

  // ============================================================
  // PAGE 73: แรงบิดและการบิดของเพลากลม (Torsion)
  // ============================================================
  const p73Svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p73-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p73-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p73-arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
      <pattern id="p73-wall" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="7" height="7" fill="#e2e8f0"/>
        <line x1="0" y1="0" x2="0" y2="7" stroke="#94a3b8" stroke-width="1.4"/>
      </pattern>
      <linearGradient id="p73-shaft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#bfdbfe"/>
        <stop offset="45%" stop-color="#eff6ff"/>
        <stop offset="100%" stop-color="#93c5fd"/>
      </linearGradient>
    </defs>

    <rect x="4" y="4" width="592" height="237" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">การบิดของเพลากลม (Torsion): มุมบิด φ และการกระจายหน่วยแรงเฉือน τ ตามรัศมี</text>

    <!-- LEFT PANEL: 3D Circular Shaft under Torque T -->
    <rect x="14" y="32" width="310" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="169" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">1. เพลากลมรับแรงบิด T ยาว L (ปลายซ้ายยึดแน่น)</text>

    <!-- Fixed Wall -->
    <rect x="28" y="72" width="16" height="114" fill="url(#p73-wall)"/>
    <line x1="44" y1="72" x2="44" y2="186" stroke="#0e2240" stroke-width="2"/>

    <!-- Shaft Cylinder Body: x=44..246, y=94..164 (radius c = 35px) -->
    <path d="M 44 94 L 246 94 A 18 35 0 0 1 246 164 L 44 164 Z" fill="url(#p73-shaft)" stroke="#0e2240" stroke-width="1.8"/>
    <!-- Right end ellipse -->
    <ellipse cx="246" cy="129" rx="18" ry="35" fill="#dbeafe" stroke="#0e2240" stroke-width="1.8"/>
    <!-- Center axis -->
    <line x1="44" y1="129" x2="296" y2="129" stroke="#64748b" stroke-width="1.1" stroke-dasharray="5 3"/>

    <!-- Original longitudinal reference line AB (top-front) -->
    <line x1="44" y1="108" x2="256" y2="108" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 2.5"/>
    <!-- Twisted line AB' -->
    <line x1="44" y1="108" x2="262" y2="122" stroke="#dc2626" stroke-width="2.2"/>
    <!-- Shear strain gamma_max label -->
    <text x="108" y="122" font-size="9" font-weight="700" fill="#dc2626">γ_max</text>

    <!-- Angle of twist phi on right face -->
    <line x1="246" y1="129" x2="256" y2="108" stroke="#64748b" stroke-width="1.2" stroke-dasharray="2.5 2"/>
    <line x1="246" y1="129" x2="262" y2="122" stroke="#dc2626" stroke-width="1.8"/>
    <path d="M 253 114 A 17 17 0 0 1 259 124" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <text x="272" y="116" font-size="11" font-weight="800" fill="#dc2626">φ</text>
    <text x="246" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">รัศมี c</text>

    <!-- Torque T curved arrow around right end -->
    <path d="M 272 90 C 296 96, 298 158, 272 168" fill="none" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p73-arr-red)"/>
    <text x="303" y="132" font-size="13" font-weight="800" fill="#dc2626">T</text>

    <!-- Length L dimension -->
    <line x1="46" y1="192" x2="244" y2="192" stroke="#475569" stroke-width="1.3" marker-start="url(#p73-arr-dim)" marker-end="url(#p73-arr-dim)"/>
    <text x="145" y="207" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">L</text>
    <text x="169" y="222" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">ความสัมพันธ์ความเครียด: γ_max = c·φ / L</text>

    <!-- RIGHT PANEL: Solid vs Hollow Cross-Section Stress Distribution -->
    <rect x="334" y="32" width="252" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="460" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">2. เทียบเพลาตัน vs เพลากลวง (τ แปรผันตาม ρ)</text>

    <!-- TOP: Solid Shaft -->
    <g transform="translate(348, 58)">
      <circle cx="38" cy="36" r="30" fill="#dbeafe" stroke="#1e40af" stroke-width="1.8"/>
      <circle cx="38" cy="36" r="2.2" fill="#0e2240"/>
      <!-- Radial shear arrows -->
      <line x1="38" y1="36" x2="38" y2="6" stroke="#64748b" stroke-width="1"/>
      <line x1="38" y1="26" x2="46" y2="26" stroke="#dc2626" stroke-width="1.2" marker-end="url(#p73-arr-red)"/>
      <line x1="38" y1="16" x2="56" y2="16" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p73-arr-red)"/>
      <line x1="38" y1="7" x2="66" y2="7" stroke="#dc2626" stroke-width="2" marker-end="url(#p73-arr-red)"/>
      <!-- Linear triangle outline -->
      <line x1="38" y1="36" x2="68" y2="7" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2.5 2"/>
      <text x="72" y="10" font-size="8.8" font-weight="800" fill="#dc2626">τ_max</text>
      <text x="84" y="28" font-size="9.2" font-weight="700" fill="#1e3a8a">เพลาตัน (Solid)</text>
      <text x="84" y="41" font-size="8.2" fill="#475569">ตรงกลาง τ = 0 (รับแรงน้อย)</text>
      <text x="84" y="54" font-size="8.4" font-weight="700" fill="#0e2240">J = πd⁴ / 32</text>
    </g>

    <line x1="346" y1="134" x2="574" y2="134" stroke="#e2e8f0" stroke-width="1.2"/>

    <!-- BOTTOM: Hollow Shaft -->
    <g transform="translate(348, 142)">
      <circle cx="38" cy="38" r="30" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
      <circle cx="38" cy="38" r="17" fill="#ffffff" stroke="#c2410c" stroke-width="1.5"/>
      <line x1="38" y1="21" x2="53" y2="21" stroke="#dc2626" stroke-width="1.4" marker-end="url(#p73-arr-red)"/>
      <line x1="38" y1="14" x2="60" y2="14" stroke="#dc2626" stroke-width="1.6" marker-end="url(#p73-arr-red)"/>
      <line x1="38" y1="8" x2="66" y2="8" stroke="#dc2626" stroke-width="2" marker-end="url(#p73-arr-red)"/>
      <text x="72" y="11" font-size="8.8" font-weight="800" fill="#dc2626">τ_max</text>
      <text x="84" y="28" font-size="9.2" font-weight="700" fill="#c2410c">เพลากลวง (Hollow)</text>
      <text x="84" y="41" font-size="8.2" fill="#475569">ตัดแกนกลางทิ้ง เบาแต่รับบิดคุ้ม!</text>
      <text x="84" y="54" font-size="8.4" font-weight="700" fill="#0e2240">J = π(dₒ⁴ − dᵢ⁴) / 32</text>
    </g>
  </svg>
  `;

  const p73 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กำลังวัสดุ',
    badge: 'เจาะลึก',
    title: 'แรงบิดและการบิดของเพลากลม',
    subtitle: 'สูตรหน่วยแรงเฉือน มุมบิด โมเมนต์ความเฉื่อยเชิงขั้ว และการส่งกำลังของเพลาตันกับเพลากลวง',
    pageNum: '73',
    bodyHtml: `
      <div class="diagram-box">${p73Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ปริมาณที่คำนวณ</th>
              <th style="width:39%;">สูตรมาตรฐาน</th>
              <th style="width:34%;">หน่วยและจุดระวังในห้องสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">หน่วยแรงเฉือนจากการบิด</td>
              <td class="col-formula">&tau;<span class="sub">max</span> = Tc / J &nbsp;|&nbsp; เพลาตัน: 16T / (&pi;d<span class="sup">3</span>)</td>
              <td>เกิดสูงสุดที่ <strong>ผิวนอก (&rho; = c = d/2)</strong>; ศูนย์กลาง &tau; = 0</td>
            </tr>
            <tr>
              <td class="col-key">มุมบิดสัมพัทธ์ (&phi;)</td>
              <td class="col-formula">&phi; = TL / (JG) &nbsp;(หลายช่วง: &Sigma;T<span class="sub">i</span>L<span class="sub">i</span>/J<span class="sub">i</span>G<span class="sub">i</span>)</td>
              <td>ผลลัพธ์เป็น <strong>เรเดียน (rad)</strong>; แปลงองศา &times; (180/&pi;)</td>
            </tr>
            <tr>
              <td class="col-key">โมเมนต์ความเฉื่อยเชิงขั้ว</td>
              <td class="col-formula">J<span class="sub">ตัน</span> = &pi;d<span class="sup">4</span>/32 &nbsp;|&nbsp; J<span class="sub">กลวง</span> = &pi;(d<span class="sub">o</span><span class="sup">4</span>&minus;d<span class="sub">i</span><span class="sup">4</span>)/32</td>
              <td>ห้ามลืมยกกำลัง 4 ก่อนลบกัน (<span class="math">d<span class="sub">o</span><span class="sup">4</span>&minus;d<span class="sub">i</span><span class="sup">4</span> &ne; (d<span class="sub">o</span>&minus;d<span class="sub">i</span>)<span class="sup">4</span></span>)</td>
            </tr>
            <tr>
              <td class="col-key">กำลังขับเพลา (Power)</td>
              <td class="col-formula">P = T&omega; = T &middot; (2&pi;N / 60)</td>
              <td>P = วัตต์ (W), T = N&middot;ม., N = รอบ/นาที (rpm)</td>
            </tr>
            <tr>
              <td class="col-key">รอยแตกของเพลาภายใต้บิด</td>
              <td class="col-formula">วัสดุเหนียว: ขาด 90&deg; &nbsp;|&nbsp; วัสดุเปราะ: ขาดเอียง 45&deg;</td>
              <td>เปราะขาดจากแรงดึงหลัก <span class="math">&sigma;<span class="sub">1</span> = &tau;</span> ที่มุม 45&deg; (เช่น ชอล์ก)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        ความสัมพันธ์โมดูลัสเฉือน (G) กับโมดูลัสยืดหยุ่น (E): &nbsp; G = E / [2(1 + &nu;)] &nbsp; (เหล็กทั่วไป E &approx; 200 GPa, &nu; &approx; 0.3 &rArr; G &approx; 77&ndash;80 GPa)
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณเพลาตันรับแรงบิด',
      html: 'เพลาเหล็กตัน <strong>d = 40 มม.</strong> (0.04 ม.), ยาว <strong>L = 1.5 ม.</strong>, <strong>G = 80 GPa</strong> รับแรงบิด <strong>T = 800 N&middot;ม.</strong>:<br/>&bull; <strong>J</strong> = &pi;(0.04)<span class="sup">4</span> / 32 = <strong>2.513 &times; 10<span class="sup">&minus;7</span> ม.<span class="sup">4</span></strong> &nbsp;&bull; <strong>&tau;<span class="sub">max</span></strong> = 16(800) / [&pi;(0.04)<span class="sup">3</span>] = <strong>63.66 MPa</strong><br/>&bull; มุมบิด <strong>&phi;</strong> = (800 &times; 1.5) / (2.513&times;10<span class="sup">&minus;7</span> &times; 80&times;10<span class="sup">9</span>) = <strong>0.0597 rad = 3.42&deg;</strong>',
    },
  });

  // ============================================================
  // PAGE 74: ทฤษฎีความเสียหายในวัสดุ (Failure Theories)
  // ============================================================
  const p74Svg = `
  <svg viewBox="0 0 600 245" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p74-arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="237" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">ขอบเขตความเสียหาย 2 มิติ (σ₁, σ₂): Rankine vs von Mises vs Tresca</text>

    <!-- LEFT PANEL: Precision 2D Failure Envelopes
         Origin O = (176, 134), scale: sigma_y = 66 px
         Rankine Square: x = 110..242, y = 68..200
         von Mises Ellipse: rx = 66*sqrt(2) = 93.34, ry = 66*sqrt(2/3) = 53.89, rotate(-45)
         Tresca Hexagon vertices:
           (+sy, 0) = (242, 134)
           (+sy, +sy) = (242, 68)
           (0, +sy) = (176, 68)
           (-sy, 0) = (110, 134)
           (-sy, -sy) = (110, 200)
           (0, -sy) = (176, 200) -->
    <rect x="14" y="32" width="326" height="198" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>

    <!-- Rankine Square (Brittle) -->
    <rect x="110" y="68" width="132" height="132" fill="#fff7ed" fill-opacity="0.45" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="5 3"/>

    <!-- von Mises Ellipse (Ductile - accurate) -->
    <ellipse cx="176" cy="134" rx="93.34" ry="53.89" transform="rotate(-45 176 134)" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.3"/>

    <!-- Tresca Hexagon (Ductile - conservative, inscribed inside von Mises) -->
    <polygon points="242,134 242,68 176,68 110,134 110,200 176,200" fill="#fef2f2" fill-opacity="0.48" stroke="#dc2626" stroke-width="2.2"/>

    <!-- Coordinate Axes -->
    <line x1="56" y1="134" x2="306" y2="134" stroke="#334155" stroke-width="1.4" marker-end="url(#p74-arr-axis)"/>
    <line x1="176" y1="224" x2="176" y2="42" stroke="#334155" stroke-width="1.4" marker-end="url(#p74-arr-axis)"/>
    <text x="312" y="138" font-size="11" font-weight="800" fill="#0e2240">σ₁</text>
    <text x="184" y="47" font-size="11" font-weight="800" fill="#0e2240">σ₂</text>

    <!-- Pure Shear line sigma1 = -sigma2 -->
    <line x1="120" y1="78" x2="238" y2="196" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3 2.5"/>
    <text x="242" y="206" font-size="8.2" font-weight="700" fill="#475569">เฉือนบริสุทธิ์</text>
    <text x="242" y="216" font-size="8" fill="#64748b">(σ₁ = −σ₂)</text>

    <!-- Pure shear dots: Tresca (0.5sy,-0.5sy) = (209, 167); vM (0.577sy,-0.577sy) = (214.1, 172.1) -->
    <circle cx="209" cy="167" r="3.2" fill="#dc2626"/>
    <circle cx="214.1" cy="172.1" r="3.2" fill="#2563eb"/>

    <!-- Axis tick labels +-sigma_y -->
    <text x="246" y="146" font-size="8.8" font-weight="700" fill="#0e2240">+σ_y</text>
    <text x="104" y="146" text-anchor="end" font-size="8.8" font-weight="700" fill="#0e2240">−σ_y</text>
    <text x="169" y="63" text-anchor="end" font-size="8.8" font-weight="700" fill="#0e2240">+σ_y</text>
    <text x="169" y="211" text-anchor="end" font-size="8.8" font-weight="700" fill="#0e2240">−σ_y</text>

    <!-- Safe Zone Label -->
    <text x="148" y="122" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">โซนปลอดภัย</text>

    <!-- RIGHT PANEL: Legend & Ductile vs Brittle Guide -->
    <rect x="350" y="32" width="236" height="198" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="468" y="50" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">เปรียบเทียบ 3 เส้นขอบเขตในกราฟ</text>

    <g transform="translate(360, 59)">
      <rect x="0" y="0" width="216" height="44" rx="7" fill="#fff7ed" stroke="#fed7aa" stroke-width="1.1"/>
      <line x1="10" y1="14" x2="32" y2="14" stroke="#ea580c" stroke-width="2.4" stroke-dasharray="5 3"/>
      <text x="38" y="18" font-size="9.2" font-weight="800" fill="#c2410c">สี่เหลี่ยม Rankine (วัสดุเปราะ)</text>
      <text x="10" y="34" font-size="8.2" fill="#475569">เหมาะกับเหล็กหล่อ คอนกรีต หิน (|σ₁|, |σ₂| ≤ σ_u)</text>
    </g>

    <g transform="translate(360, 109)">
      <rect x="0" y="0" width="216" height="44" rx="7" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.1"/>
      <line x1="10" y1="14" x2="32" y2="14" stroke="#2563eb" stroke-width="2.6"/>
      <text x="38" y="18" font-size="9.2" font-weight="800" fill="#1e40af">วงรี von Mises (วัสดุเหนียว · แม่นสุด)</text>
      <text x="10" y="34" font-size="8.2" fill="#475569">เฉือนบริสุทธิ์ครากที่ τ_y = 0.577·σ_y (ตรงผลทดลอง)</text>
    </g>

    <g transform="translate(360, 159)">
      <rect x="0" y="0" width="216" height="58" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.1"/>
      <line x1="10" y1="14" x2="32" y2="14" stroke="#dc2626" stroke-width="2.6"/>
      <text x="38" y="18" font-size="9.2" font-weight="800" fill="#b91c1c">หกเหลี่ยม Tresca (วัสดุเหนียว · ปลอดภัยกว่า)</text>
      <text x="10" y="33" font-size="8.2" fill="#475569">เฉือนบริสุทธิ์ครากที่ τ_y = 0.500·σ_y (อนุรักษ์นิยม)</text>
      <text x="10" y="48" font-size="8.2" font-weight="700" fill="#991b1b">พื้นที่เล็กสุดในโซน σ₁,σ₂ ต่างเครื่องหมาย (−15.5%)</text>
    </g>
  </svg>
  `;

  const p74 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กำลังวัสดุ',
    badge: 'เจาะลึก',
    title: 'ทฤษฎีความเสียหายในวัสดุ',
    subtitle: 'เกณฑ์ตัดสินการครากและการแตกหักภายใต้หน่วยแรงผสม 2 มิติ สำหรับวัสดุเปราะและวัสดุเหนียว',
    pageNum: '74',
    bodyHtml: `
      <div class="diagram-box">${p74Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">ทฤษฎีความเสียหาย</th>
              <th style="width:17%;">ชนิดวัสดุ</th>
              <th style="width:39%;">เกณฑ์ไม่เกิดความเสียหาย</th>
              <th style="width:20%;">จุดเฉือนบริสุทธิ์</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">Rankine<br/><span style="font-weight:400;font-size:8pt;">(Max Normal Stress)</span></td>
              <td class="col-center"><strong>วัสดุเปราะ</strong><br/>(Brittle)</td>
              <td class="col-formula">|&sigma;<span class="sub">1</span>| &le; &sigma;<span class="sub">u</span> &nbsp;และ&nbsp; |&sigma;<span class="sub">2</span>| &le; &sigma;<span class="sub">u</span></td>
              <td class="col-center">&tau;<span class="sub">u</span> = &sigma;<span class="sub">u</span></td>
            </tr>
            <tr>
              <td class="col-key">Tresca<br/><span style="font-weight:400;font-size:8pt;">(Max Shear Stress)</span></td>
              <td class="col-center"><strong>วัสดุเหนียว</strong><br/>(อนุรักษ์นิยม)</td>
              <td class="col-formula">max(|&sigma;<span class="sub">1</span>&minus;&sigma;<span class="sub">2</span>|, |&sigma;<span class="sub">1</span>|, |&sigma;<span class="sub">2</span>|) &le; &sigma;<span class="sub">y</span></td>
              <td class="col-center"><strong>&tau;<span class="sub">y</span> = 0.500&thinsp;&sigma;<span class="sub">y</span></strong></td>
            </tr>
            <tr>
              <td class="col-key">von Mises<br/><span style="font-weight:400;font-size:8pt;">(Distortion Energy)</span></td>
              <td class="col-center"><strong>วัสดุเหนียว</strong><br/>(แม่นยำสุด)</td>
              <td class="col-formula">&sigma;<span class="sub">v</span> = &radic;(&sigma;<span class="sub">1</span><span class="sup">2</span> &minus; &sigma;<span class="sub">1</span>&sigma;<span class="sub">2</span> + &sigma;<span class="sub">2</span><span class="sup">2</span>) &le; &sigma;<span class="sub">y</span></td>
              <td class="col-center"><strong>&tau;<span class="sub">y</span> = 0.577&thinsp;&sigma;<span class="sub">y</span></strong><br/><span style="font-size:7.6pt;">(&sigma;<span class="sub">y</span>/&radic;3)</span></td>
            </tr>
            <tr>
              <td class="col-key">ตัวคูณความปลอดภัย (FS)</td>
              <td class="col-center">ทุกทฤษฎี</td>
              <td class="col-formula">FS<span class="sub">Tresca</span> = &sigma;<span class="sub">y</span> / (2&tau;<span class="sub">abs,max</span>) &nbsp;|&nbsp; FS<span class="sub">vM</span> = &sigma;<span class="sub">y</span> / &sigma;<span class="sub">v</span></td>
              <td class="col-center">FS<span class="sub">Tresca</span> &le; FS<span class="sub">vM</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        สูตรลัด von Mises เมื่อมีทั้ง &sigma;<span class="sub">x</span> และ &tau;<span class="sub">xy</span> (คาน/เพลา, &sigma;<span class="sub">y</span>=0): &nbsp; &sigma;<span class="sub">v</span> = &radic;(&sigma;<span class="sub">x</span><span class="sup">2</span> + 3&tau;<span class="sub">xy</span><span class="sup">2</span>) &le; &sigma;<span class="sub">y</span>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างเทียบ Tresca vs von Mises',
      html: 'เหล็กเหนียว <strong>&sigma;<span class="sub">y</span> = 250 MPa</strong> รับหน่วยแรงหลัก <strong>&sigma;<span class="sub">1</span> = +120 MPa</strong>, <strong>&sigma;<span class="sub">2</span> = &minus;80 MPa</strong> (ต่างเครื่องหมายกัน):<br/>&bull; <strong>Tresca:</strong> |&sigma;<span class="sub">1</span> &minus; &sigma;<span class="sub">2</span>| = |120 &minus; (&minus;80)| = <strong>200 MPa</strong> &rArr; <strong>FS<span class="sub">Tresca</span> = 250 / 200 = 1.25</strong><br/>&bull; <strong>von Mises:</strong> &sigma;<span class="sub">v</span> = &radic;[120<span class="sup">2</span> &minus; (120)(&minus;80) + (&minus;80)<span class="sup">2</span>] = &radic;30,400 = <strong>174.36 MPa</strong> &rArr; <strong>FS<span class="sub">vM</span> = 250 / 174.36 = 1.43</strong> (Tresca ปลอดภัยกว่าเสมอ!)',
    },
  });

  // ============================================================
  // PAGE 75: การแปลงหน่วยแรงในทิศทางเอียง (Stress Transformation)
  // ============================================================
  const p75Svg = `
  <svg viewBox="0 0 600 240" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p75-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p75-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p75-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
      <marker id="p75-arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="232" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">การแปลงหน่วยแรง 2 มิติเมื่อหมุนแกนอ้างอิงทวนเข็มนาฬิกาเป็นมุม +θ</text>

    <!-- PANEL 1: Original (x, y) Element -->
    <rect x="14" y="31" width="174" height="194" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="101" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">1. พิกัดเดิม (x, y)</text>

    <!-- x, y axes -->
    <line x1="101" y1="130" x2="174" y2="130" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2" marker-end="url(#p75-arr-axis)"/>
    <line x1="101" y1="130" x2="101" y2="60" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2" marker-end="url(#p75-arr-axis)"/>
    <text x="176" y="133" font-size="9.5" font-weight="700" fill="#64748b">x</text>
    <text x="106" y="65" font-size="9.5" font-weight="700" fill="#64748b">y</text>

    <!-- Square element -->
    <rect x="73" y="102" width="56" height="56" fill="#dbeafe" stroke="#0e2240" stroke-width="1.8"/>
    <!-- sigma_x -->
    <line x1="129" y1="130" x2="158" y2="130" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p75-arr-red)"/>
    <line x1="73" y1="130" x2="44" y2="130" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p75-arr-red)"/>
    <text x="150" y="122" font-size="10" font-weight="800" fill="#dc2626">+σₓ</text>
    <!-- sigma_y -->
    <line x1="101" y1="102" x2="101" y2="75" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p75-arr-red)"/>
    <line x1="101" y1="158" x2="101" y2="185" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p75-arr-red)"/>
    <text x="107" y="83" font-size="10" font-weight="800" fill="#dc2626">+σᵧ</text>
    <!-- +tau_xy (up on +x face, right on +y face) -->
    <line x1="134" y1="150" x2="134" y2="106" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p75-arr-blue)"/>
    <line x1="80" y1="97" x2="124" y2="97" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p75-arr-blue)"/>
    <line x1="68" y1="110" x2="68" y2="154" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p75-arr-blue)"/>
    <line x1="122" y1="163" x2="78" y2="163" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p75-arr-blue)"/>
    <text x="148" y="103" font-size="9.5" font-weight="800" fill="#2563eb">+τₓᵧ</text>
    <text x="101" y="213" text-anchor="middle" font-size="8.2" fill="#475569">หน้า +x: τ พุ่งขึ้น = บวก (+)</text>

    <!-- PANEL 2: Inclined Cut Wedge (Derivation) -->
    <rect x="198" y="31" width="174" height="194" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="285" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">2. ตัดระนาบเอียงมุม θ</text>

    <!-- Wedge triangle: vertices (240,166), (240,94), (296,166) -->
    <polygon points="240,166 240,94 296,166" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/>
    <!-- Normal x' outward from hypotenuse midpoint (268, 130) along (+0.789, -0.614) -->
    <line x1="268" y1="130" x2="314" y2="94" stroke="#059669" stroke-width="2.2" marker-end="url(#p75-arr-green)"/>
    <text x="319" y="92" font-size="10.5" font-weight="800" fill="#059669">σₓ'</text>
    <!-- Tangent y' along hypotenuse (up-left) -->
    <line x1="268" y1="130" x2="246" y2="102" stroke="#2563eb" stroke-width="2" marker-end="url(#p75-arr-blue)"/>
    <text x="250" y="90" font-size="10" font-weight="800" fill="#2563eb">τₓ'ᵧ'</text>
    <!-- Horizontal reference & angle theta -->
    <line x1="268" y1="130" x2="322" y2="130" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 2"/>
    <path d="M 294 130 A 26 26 0 0 0 288 114" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <text x="301" y="121" font-size="9.5" font-weight="800" fill="#dc2626">θ</text>
    <!-- Area labels -->
    <text x="234" y="134" text-anchor="end" font-size="8.2" font-weight="600" fill="#475569">dA cosθ</text>
    <text x="268" y="179" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">dA sinθ</text>
    <text x="292" y="148" font-size="8.2" font-weight="700" fill="#9a3412">dA</text>
    <text x="285" y="200" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0e2240">ตั้งสมดุล ΣF_x' = 0, ΣF_y' = 0</text>
    <text x="285" y="213" text-anchor="middle" font-size="8.1" fill="#475569">→ ได้สูตรแปลงมุม 2θ</text>

    <!-- PANEL 3: Rotated (x', y') Element -->
    <rect x="382" y="31" width="204" height="194" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="484" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">3. พิกัดหมุนใหม่ (x', y')</text>

    <!-- Original dashed x axis -->
    <line x1="484" y1="130" x2="564" y2="130" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3 2"/>
    <text x="568" y="133" font-size="8.5" fill="#94a3b8">x</text>

    <!-- Rotated group at center (484, 130) by -30 deg (CCW) -->
    <g transform="translate(484, 130) rotate(-30)">
      <line x1="0" y1="0" x2="72" y2="0" stroke="#059669" stroke-width="1" stroke-dasharray="3 2" marker-end="url(#p75-arr-axis)"/>
      <line x1="0" y1="0" x2="0" y2="-66" stroke="#059669" stroke-width="1" stroke-dasharray="3 2" marker-end="url(#p75-arr-axis)"/>
      <rect x="-26" y="-26" width="52" height="52" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <!-- sigma_x' -->
      <line x1="26" y1="0" x2="56" y2="0" stroke="#059669" stroke-width="2.2" marker-end="url(#p75-arr-green)"/>
      <line x1="-26" y1="0" x2="-56" y2="0" stroke="#059669" stroke-width="2.2" marker-end="url(#p75-arr-green)"/>
      <!-- sigma_y' -->
      <line x1="0" y1="-26" x2="0" y2="-52" stroke="#059669" stroke-width="2.2" marker-end="url(#p75-arr-green)"/>
      <line x1="0" y1="26" x2="0" y2="52" stroke="#059669" stroke-width="2.2" marker-end="url(#p75-arr-green)"/>
      <!-- tau_x'y' -->
      <line x1="31" y1="18" x2="31" y2="-20" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p75-arr-blue)"/>
      <line x1="-18" y1="-31" x2="20" y2="-31" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p75-arr-blue)"/>
    </g>

    <!-- Angle +theta arc -->
    <path d="M 538 130 A 54 54 0 0 0 530.7 103" fill="none" stroke="#dc2626" stroke-width="1.6"/>
    <text x="546" y="119" font-size="9.5" font-weight="800" fill="#dc2626">+θ</text>

    <!-- Non-rotated readable labels -->
    <text x="544" y="96" font-size="10" font-weight="800" fill="#059669">σₓ'</text>
    <text x="448" y="74" font-size="10" font-weight="800" fill="#059669">σᵧ'</text>
    <text x="515" y="75" font-size="9.5" font-weight="800" fill="#2563eb">τₓ'ᵧ'</text>

    <rect x="394" y="198" width="180" height="19" rx="5" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="484" y="211" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e3a8a">ค่าคงตัว: σₓ + σᵧ = σₓ' + σᵧ'</text>
  </svg>
  `;

  const p75 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กำลังวัสดุ',
    badge: 'เจาะลึก',
    title: 'การแปลงหน่วยแรงในทิศทางเอียง',
    subtitle: 'สมการแปลงหน่วยแรง 2 มิติเมื่อต้องการทราบแรงตั้งฉากและแรงเฉือนบนรอยเชื่อมหรือระนาบเอียงมุม θ',
    pageNum: '75',
    bodyHtml: `
      <div class="diagram-box">${p75Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ปริมาณหลังหมุนแกนมุม &theta;</th>
              <th style="width:47%;">สมการแปลงหน่วยแรง (Stress Transformation)</th>
              <th style="width:26%;">ข้อสังเกตสำคัญ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">หน่วยแรงตั้งฉาก (&sigma;<span class="sub">x'</span>)</td>
              <td class="col-formula">&sigma;<span class="sub">x'</span> = (&sigma;<span class="sub">x</span>+&sigma;<span class="sub">y</span>)/2 + ((&sigma;<span class="sub">x</span>&minus;&sigma;<span class="sub">y</span>)/2)cos2&theta; + &tau;<span class="sub">xy</span>sin2&theta;</td>
              <td>ตั้งฉากกับระนาบเอียง (ตามแกน x')</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยแรงตั้งฉาก (&sigma;<span class="sub">y'</span>)</td>
              <td class="col-formula">&sigma;<span class="sub">y'</span> = (&sigma;<span class="sub">x</span>+&sigma;<span class="sub">y</span>)/2 &minus; ((&sigma;<span class="sub">x</span>&minus;&sigma;<span class="sub">y</span>)/2)cos2&theta; &minus; &tau;<span class="sub">xy</span>sin2&theta;</td>
              <td>กลับเครื่องหมาย 2 พจน์หลัง (แทน &theta;+90&deg;)</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยแรงเฉือน (&tau;<span class="sub">x'y'</span>)</td>
              <td class="col-formula">&tau;<span class="sub">x'y'</span> = &minus;((&sigma;<span class="sub">x</span>&minus;&sigma;<span class="sub">y</span>)/2)sin2&theta; + &tau;<span class="sub">xy</span>cos2&theta;</td>
              <td><strong>อย่าลืมเครื่องหมายลบ (&minus;)</strong> หน้าพจน์ sin2&theta;!</td>
            </tr>
            <tr>
              <td class="col-key">ค่าคงตัวของหน่วยแรง</td>
              <td class="col-formula">&sigma;<span class="sub">x</span> + &sigma;<span class="sub">y</span> = &sigma;<span class="sub">x'</span> + &sigma;<span class="sub">y'</span> = &sigma;<span class="sub">1</span> + &sigma;<span class="sub">2</span></td>
              <td>ใช้เช็คคำตอบทันทีหลังคำนวณ (Trace คงที่)</td>
            </tr>
            <tr>
              <td class="col-key">กรณีแรงดึงแกนเดียว (รอยเชื่อม)</td>
              <td class="col-formula">&sigma;<span class="sub">&theta;</span> = &sigma;<span class="sub">x</span> cos<span class="sup">2</span>&theta; &nbsp;|&nbsp; &tau;<span class="sub">&theta;</span> = &minus;&frac12;&sigma;<span class="sub">x</span> sin2&theta;</td>
              <td>เมื่อ &sigma;<span class="sub">y</span>=0, &tau;<span class="sub">xy</span>=0 (เช่น แผ่นเหล็กเชื่อมเอียง)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        กฎเครื่องหมายมุม &theta;: หมุนจากแกน x ไปหาแกน x' <strong>ทวนเข็มนาฬิกา = &theta; เป็นบวก (+)</strong> · <strong>ตามเข็มนาฬิกา = &theta; เป็นลบ (&minus;)</strong>!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างแปลงหน่วยแรงมุม θ = +30°',
      html: 'กำหนด <strong>&sigma;<span class="sub">x</span> = +100</strong>, <strong>&sigma;<span class="sub">y</span> = +20</strong>, <strong>&tau;<span class="sub">xy</span> = +30 MPa</strong> หมุนทวนเข็ม <strong>&theta; = +30&deg;</strong> (2&theta; = 60&deg; &rArr; cos60&deg; = 0.5, sin60&deg; = 0.866):<br/>&bull; ค่าเฉลี่ย = (100+20)/2 = 60, ครึ่งผลต่าง = (100&minus;20)/2 = 40 &rArr; <strong>&sigma;<span class="sub">x&prime;</span> = 60 + 40(0.5) + 30(0.866) = +105.98 MPa</strong><br/>&bull; <strong>&sigma;<span class="sub">y&prime;</span> = 60 &minus; 20 &minus; 25.98 = +14.02 MPa</strong> (ตรวจ: 105.98+14.02 = 120 เป๊ะ!) &nbsp;&bull; <strong>&tau;<span class="sub">x&prime;y&prime;</span> = &minus;40(0.866) + 30(0.5) = &minus;19.64 MPa</strong>',
    },
  });

  // ============================================================
  // PAGE 76: พฤติกรรมแบบพลาสติกและโมเมนต์พลาสติก
  // ============================================================
  const p76Svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p76-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p76-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p76-arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">วิวัฒนาการหน่วยแรงดัด 3 ระยะ: จากเริ่มคราก (M_y) สู่บานพับพลาสติกเต็มหน้าตัด (M_p)</text>

    <!-- Cross-section icon on far left -->
    <g transform="translate(22, 62)">
      <rect x="0" y="14" width="44" height="104" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.6"/>
      <line x1="-8" y1="66" x2="52" y2="66" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 2"/>
      <text x="22" y="8" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">b</text>
      <text x="53" y="70" font-size="8.5" font-weight="700" fill="#dc2626">NA</text>
      <text x="22" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">หน้าตัด b×h</text>
    </g>

    <!-- STAGE 1: Elastic Yield (M_y = sigma_y * S) -->
    <rect x="88" y="34" width="146" height="194" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/>
    <text x="161" y="51" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e40af">1. เริ่มคราก (Elastic Yield)</text>
    <!-- Vertical neutral spine at x=161, y=76..180 (center=128) -->
    <line x1="161" y1="76" x2="161" y2="180" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="106" y1="128" x2="216" y2="128" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
    <!-- Compression triangle (top, pointing left to spine) -->
    <polygon points="161,128 161,76 117,76" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="117" y1="76" x2="157" y2="76" stroke="#dc2626" stroke-width="1.6" marker-end="url(#p76-arr-red)"/>
    <line x1="133" y1="95" x2="157" y2="95" stroke="#dc2626" stroke-width="1.2" marker-end="url(#p76-arr-red)"/>
    <!-- Tension triangle (bottom, pointing right from spine) -->
    <polygon points="161,128 161,180 205,180" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <line x1="161" y1="180" x2="201" y2="180" stroke="#2563eb" stroke-width="1.6" marker-end="url(#p76-arr-blue)"/>
    <line x1="161" y1="161" x2="185" y2="161" stroke="#2563eb" stroke-width="1.2" marker-end="url(#p76-arr-blue)"/>
    <text x="115" y="71" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">σ_y (อัด)</text>
    <text x="206" y="193" text-anchor="middle" font-size="8.8" font-weight="700" fill="#2563eb">σ_y (ดึง)</text>
    <rect x="98" y="200" width="126" height="21" rx="5" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="161" y="214" text-anchor="middle" font-size="9" font-weight="800" fill="#1e3a8a">M_y = σ_y·S = σ_y·bh²/6</text>

    <!-- Arrow 1->2 -->
    <line x1="238" y1="128" x2="254" y2="128" stroke="#0e2240" stroke-width="2" marker-end="url(#p76-arr-dark)"/>

    <!-- STAGE 2: Elasto-Plastic -->
    <rect x="260" y="34" width="146" height="194" rx="10" fill="#ffffff" stroke="#fed7aa" stroke-width="1.4"/>
    <text x="333" y="51" text-anchor="middle" font-size="9.8" font-weight="700" fill="#c2410c">2. กึ่งพลาสติก (Elasto-Plastic)</text>
    <line x1="333" y1="76" x2="333" y2="180" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="278" y1="128" x2="388" y2="128" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
    <!-- Top trapezoid (yielded from y=76..102, elastic 102..128) -->
    <polygon points="333,128 333,76 289,76 289,102" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
    <line x1="289" y1="76" x2="329" y2="76" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p76-arr-red)"/>
    <line x1="289" y1="89" x2="329" y2="89" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p76-arr-red)"/>
    <line x1="289" y1="102" x2="329" y2="102" stroke="#dc2626" stroke-width="1.5" marker-end="url(#p76-arr-red)"/>
    <!-- Bottom trapezoid -->
    <polygon points="333,128 333,180 377,180 377,154" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <line x1="333" y1="154" x2="373" y2="154" stroke="#2563eb" stroke-width="1.5" marker-end="url(#p76-arr-blue)"/>
    <line x1="333" y1="167" x2="373" y2="167" stroke="#2563eb" stroke-width="1.5" marker-end="url(#p76-arr-blue)"/>
    <line x1="333" y1="180" x2="373" y2="180" stroke="#2563eb" stroke-width="1.5" marker-end="url(#p76-arr-blue)"/>
    <text x="284" y="92" text-anchor="end" font-size="8" font-weight="700" fill="#dc2626">คราก</text>
    <text x="378" y="131" font-size="8" font-weight="700" fill="#475569">แกนยืดหยุ่น</text>
    <rect x="270" y="200" width="126" height="21" rx="5" fill="#fff7ed" stroke="#fed7aa" stroke-width="1"/>
    <text x="333" y="214" text-anchor="middle" font-size="9" font-weight="800" fill="#9a3412">M_y &lt; M &lt; M_p</text>

    <!-- Arrow 2->3 -->
    <line x1="410" y1="128" x2="426" y2="128" stroke="#0e2240" stroke-width="2" marker-end="url(#p76-arr-dark)"/>

    <!-- STAGE 3: Full Plastic Hinge (M_p = sigma_y * Z) -->
    <rect x="432" y="34" width="154" height="194" rx="10" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.6"/>
    <text x="509" y="51" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">3. พลาสติกเต็ม (Plastic Hinge)</text>
    <line x1="509" y1="76" x2="509" y2="180" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="448" y1="128" x2="570" y2="128" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 2"/>
    <text x="568" y="123" text-anchor="end" font-size="8.2" font-weight="800" fill="#dc2626">PNA</text>
    <!-- Full top rectangle -->
    <rect x="465" y="76" width="44" height="52" fill="#fecaca" stroke="#dc2626" stroke-width="1.6"/>
    <line x1="465" y1="86" x2="505" y2="86" stroke="#dc2626" stroke-width="1.4" marker-end="url(#p76-arr-red)"/>
    <line x1="465" y1="102" x2="505" y2="102" stroke="#dc2626" stroke-width="1.4" marker-end="url(#p76-arr-red)"/>
    <line x1="465" y1="118" x2="505" y2="118" stroke="#dc2626" stroke-width="1.4" marker-end="url(#p76-arr-red)"/>
    <!-- Full bottom rectangle -->
    <rect x="509" y="128" width="44" height="52" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>
    <line x1="509" y1="138" x2="549" y2="138" stroke="#2563eb" stroke-width="1.4" marker-end="url(#p76-arr-blue)"/>
    <line x1="509" y1="154" x2="549" y2="154" stroke="#2563eb" stroke-width="1.4" marker-end="url(#p76-arr-blue)"/>
    <line x1="509" y1="170" x2="549" y2="170" stroke="#2563eb" stroke-width="1.4" marker-end="url(#p76-arr-blue)"/>
    <text x="487" y="71" text-anchor="middle" font-size="8.5" font-weight="800" fill="#dc2626">C = ½σ_ybh</text>
    <text x="531" y="193" text-anchor="middle" font-size="8.5" font-weight="800" fill="#2563eb">T = ½σ_ybh</text>
    <rect x="442" y="200" width="134" height="21" rx="5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
    <text x="509" y="214" text-anchor="middle" font-size="9" font-weight="800" fill="#065f46">M_p = σ_y·Z = σ_y·bh²/4</text>
  </svg>
  `;

  const p76 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กำลังวัสดุ',
    badge: 'เจาะลึก',
    title: 'พฤติกรรมแบบพลาสติกและโมเมนต์พลาสติก',
    subtitle: 'กำลังรับโมเมนต์สำรองหลังการคราก ตัวประกอบรูปร่าง (Shape Factor) และน้ำหนักวิบัติของคานเหล็ก',
    pageNum: '76',
    bodyHtml: `
      <div class="diagram-box">${p76Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">หน้าตัด / สูตรพลาสติก</th>
              <th style="width:23%;">Elastic (S = I/c)</th>
              <th style="width:24%;">Plastic (Z)</th>
              <th style="width:25%;">Shape Factor (f = Z/S)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">สี่เหลี่ยมผืนผ้า (b &times; h)</td>
              <td class="col-formula">bh<span class="sup">2</span> / 6</td>
              <td class="col-formula">bh<span class="sup">2</span> / 4</td>
              <td class="col-formula" style="color:#1d4ed8;">f = 1.50</td>
            </tr>
            <tr>
              <td class="col-key">เหล็กรูปตัว I (Wide Flange)</td>
              <td class="col-formula">I / (d/2)</td>
              <td class="col-formula">&Sigma;(A<span class="sub">i</span> &middot; y<span class="sub">i</span>)</td>
              <td class="col-formula" style="color:#1d4ed8;">f &approx; 1.12 &ndash; 1.15</td>
            </tr>
            <tr>
              <td class="col-key">วงกลมตัน (เส้นผ่านศูนย์กลาง d)</td>
              <td class="col-formula">&pi;d<span class="sup">3</span> / 32</td>
              <td class="col-formula">d<span class="sup">3</span> / 6</td>
              <td class="col-formula" style="color:#1d4ed8;">f = 16/(3&pi;) &approx; 1.70</td>
            </tr>
            <tr>
              <td class="col-key">แกนสะเทินพลาสติก (PNA)</td>
              <td colspan="3">แบ่งหน้าตัดให้มี <strong>พื้นที่รับอัด = พื้นที่รับดึง (A<span class="sub">C</span> = A<span class="sub">T</span> = A/2)</strong> — หน้าตัดไม่สมมาตร PNA จะ <em>ไม่ตรง</em> กับแกน Centroid!</td>
            </tr>
            <tr>
              <td class="col-key">น้ำหนักวิบัติ (P<span class="sub">u</span>, งานเสมือน)</td>
              <td colspan="3">คานช่วงเดียว (1 บานพับ): <span class="math">P<span class="sub">u</span> = 4M<span class="sub">p</span>/L</span> &nbsp;|&nbsp; คานยึดแน่น 2 ปลาย (3 บานพับ): <span class="math">P<span class="sub">u</span> = 8M<span class="sub">p</span>/L</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        นิยาม Shape Factor: &nbsp; f = M<span class="sub">p</span> / M<span class="sub">y</span> = Z / S &nbsp;(คานตัว I มี f น้อยที่สุดเพราะเนื้อเหล็กส่วนใหญ่ไปกองที่ปีกจึงครากเกือบพร้อมกัน)
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณ M_y, M_p และน้ำหนักวิบัติ P_u',
      html: 'คานเหล็กหน้าตัดสี่เหลี่ยม <strong>b = 100 มม.</strong>, <strong>h = 200 มม.</strong>, <strong>&sigma;<span class="sub">y</span> = 240 MPa</strong>, ช่วงยาว <strong>L = 4 ม.</strong>:<br/>&bull; <strong>M<span class="sub">y</span></strong> = &sigma;<span class="sub">y</span>(bh<span class="sup">2</span>/6) = 240 &times; (100&times;200<span class="sup">2</span>/6) = <strong>160 kN&middot;ม.</strong> &nbsp;|&nbsp; <strong>M<span class="sub">p</span></strong> = 1.5 &times; 160 = <strong>240 kN&middot;ม.</strong> (Z = 10<span class="sup">6</span> มม.<span class="sup">3</span>)<br/>&bull; น้ำหนักวิบัติกลางช่วง: คานช่วงเดียว <strong>P<span class="sub">u</span> = 4(240)/4 = 240 kN</strong> · คานยึดแน่นสองปลาย <strong>P<span class="sub">u</span> = 8(240)/4 = 480 kN</strong>',
    },
  });

  // ============================================================
  // PAGE 77: พลังงานความเค้นและความเครียดสะสม (Strain Energy & Impact)
  // ============================================================
  const p77Svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p77-arr-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155"/>
      </marker>
      <marker id="p77-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p77-arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="234" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">พลังงานความเครียดใต้กราฟ (Resilience vs Toughness) และกลศาสตร์แรงกระแทก</text>

    <!-- LEFT PANEL: Stress-Strain Area Shading -->
    <rect x="14" y="32" width="326" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="177" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e3a8a">1. พื้นที่ใต้กราฟ σ–ε (พลังงานต่อหนึ่งหน่วยปริมาตร)</text>

    <!-- Origin (52, 196) -->
    <!-- Plastic / Toughness remaining area shaded light orange -->
    <path d="M 96 196 L 96 112 C 116 112, 134 114, 158 92 C 194 60, 250 62, 294 102 L 294 196 Z" fill="#ffedd5" stroke="none"/>
    <!-- Elastic Triangle shaded blue: (52,196) -> (96,112) -> (96,196) -->
    <polygon points="52,196 96,112 96,196" fill="#93c5fd" stroke="none"/>

    <!-- Main stress-strain curve -->
    <path d="M 52 196 L 96 112 C 116 112, 134 114, 158 92 C 194 60, 250 62, 294 102" fill="none" stroke="#0e2240" stroke-width="2.5"/>
    <circle cx="96" cy="112" r="3.5" fill="#1d4ed8"/>
    <circle cx="294" cy="102" r="3.8" fill="#dc2626"/>
    <text x="299" y="100" font-size="8.6" font-weight="700" fill="#dc2626">ขาด (ε_f)</text>

    <!-- Dashed guides -->
    <line x1="96" y1="112" x2="96" y2="196" stroke="#1d4ed8" stroke-width="1.4" stroke-dasharray="3 2"/>
    <line x1="52" y1="112" x2="96" y2="112" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="294" y1="102" x2="294" y2="196" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="3 2"/>

    <!-- Axes -->
    <line x1="52" y1="196" x2="322" y2="196" stroke="#334155" stroke-width="1.6" marker-end="url(#p77-arr-axis)"/>
    <line x1="52" y1="196" x2="52" y2="58" stroke="#334155" stroke-width="1.6" marker-end="url(#p77-arr-axis)"/>
    <text x="45" y="65" text-anchor="end" font-size="10.5" font-weight="800" fill="#0e2240">σ</text>
    <text x="326" y="200" font-size="10.5" font-weight="800" fill="#0e2240">ε</text>
    <text x="46" y="116" text-anchor="end" font-size="9" font-weight="700" fill="#1d4ed8">σ_y</text>
    <text x="96" y="209" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">ε_y</text>
    <text x="294" y="209" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">ε_f</text>

    <!-- Annotations for Resilience & Toughness -->
    <line x1="82" y1="168" x2="118" y2="168" stroke="#1d4ed8" stroke-width="1.2"/>
    <rect x="116" y="148" width="114" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.1"/>
    <text x="173" y="162" text-anchor="middle" font-size="8.6" font-weight="800" fill="#1e40af">Modulus of Resilience</text>
    <text x="173" y="176" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">u_r = ½σ_yε_y = σ_y²/(2E)</text>

    <rect x="148" y="88" width="132" height="34" rx="6" fill="#fff7ed" stroke="#fdba74" stroke-width="1.1"/>
    <text x="214" y="102" text-anchor="middle" font-size="8.6" font-weight="800" fill="#c2410c">Modulus of Toughness (u_t)</text>
    <text x="214" y="115" text-anchor="middle" font-size="8.1" fill="#475569">พื้นที่ใต้กราฟทั้งหมด (ฟ้า+ส้ม)</text>

    <!-- RIGHT PANEL: Impact Load Drop Diagram -->
    <rect x="350" y="32" width="236" height="196" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="468" y="49" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b91c1c">2. แรงกระแทกจากน้ำหนักตก (Impact Load)</text>

    <!-- Ceiling support -->
    <line x1="386" y1="62" x2="450" y2="62" stroke="#0e2240" stroke-width="2.4"/>
    <!-- Vertical bar rod -->
    <rect x="413" y="62" width="10" height="114" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.4"/>
    <!-- Dropping weight W -->
    <rect x="394" y="84" width="48" height="24" rx="3" fill="#fecaca" stroke="#dc2626" stroke-width="1.6"/>
    <text x="418" y="100" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">W</text>
    <!-- Drop arrow -->
    <line x1="380" y1="96" x2="380" y2="132" stroke="#dc2626" stroke-width="2" marker-end="url(#p77-arr-red)"/>

    <!-- Collar flange at bottom -->
    <rect x="394" y="168" width="48" height="9" rx="2" fill="#1e3a8a" stroke="#0e2240" stroke-width="1.2"/>
    <!-- Stretched ghost position delta_max -->
    <rect x="394" y="190" width="48" height="9" rx="2" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 2"/>

    <!-- Height h dimension -->
    <line x1="454" y1="108" x2="454" y2="168" stroke="#475569" stroke-width="1.2" marker-start="url(#p77-arr-dim)" marker-end="url(#p77-arr-dim)"/>
    <text x="461" y="141" font-size="9.5" font-weight="700" fill="#0e2240">h</text>
    <!-- Deflection delta_max dimension -->
    <line x1="454" y1="173" x2="454" y2="195" stroke="#2563eb" stroke-width="1.2" marker-start="url(#p77-arr-dim)" marker-end="url(#p77-arr-dim)"/>
    <text x="461" y="188" font-size="8.8" font-weight="700" fill="#2563eb">δ_max</text>

    <!-- Energy conservation formula box on right -->
    <rect x="494" y="68" width="84" height="136" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.1"/>
    <text x="536" y="85" text-anchor="middle" font-size="8.6" font-weight="800" fill="#854d0e">อนุรักษ์พลังงาน</text>
    <text x="536" y="102" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0e2240">W(h + δ_max)</text>
    <text x="536" y="116" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">= ½ k·δ_max²</text>
    <line x1="504" y1="126" x2="568" y2="126" stroke="#fde047" stroke-width="1"/>
    <text x="536" y="142" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e40af">δ_max = IF·δ_st</text>
    <text x="536" y="158" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e40af">σ_max = IF·σ_st</text>
    <text x="536" y="177" text-anchor="middle" font-size="8" font-weight="700" fill="#b91c1c">วางฉับพลัน (h=0):</text>
    <text x="536" y="191" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">IF = 2 เท่า!</text>
  </svg>
  `;

  const p77 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กำลังวัสดุ',
    badge: 'เจาะลึก',
    title: 'พลังงานความเค้นและความเครียดสะสม',
    subtitle: 'พลังงานยืดหยุ่นคืนตัว ความเหนียวดูดซับแรง พลังงานสะสมในชิ้นส่วนโครงสร้าง และตัวคูณแรงกระแทก',
    pageNum: '77',
    bodyHtml: `
      <div class="diagram-box">${p77Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">ประเภทพลังงานความเครียด</th>
              <th style="width:36%;">สูตรคำนวณมาตรฐาน</th>
              <th style="width:36%;">การนำไปประยุกต์ในข้อสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">Modulus of Resilience (u<span class="sub">r</span>)</td>
              <td class="col-formula">u<span class="sub">r</span> = &frac12;&sigma;<span class="sub">y</span>&varepsilon;<span class="sub">y</span> = &sigma;<span class="sub">y</span><span class="sup">2</span> / (2E)</td>
              <td>พลังงานยืดหยุ่นสูงสุดต่อปริมาตร (วัสดุทำสปริงต้องค่าสูง)</td>
            </tr>
            <tr>
              <td class="col-key">พลังงานแรงตามแนวแกน (Axial)</td>
              <td class="col-formula">U = P<span class="sup">2</span>L / (2AE) = AE&delta;<span class="sup">2</span> / (2L)</td>
              <td>แท่งดึง/อัดหน้าตัดคงที่; ใช้ร่วมกับโครงข้อหมุน <span class="math">&Sigma;F<span class="sup">2</span>L/(2AE)</span></td>
            </tr>
            <tr>
              <td class="col-key">พลังงานจากการดัด (Bending)</td>
              <td class="col-formula">U = &int;<span class="sub">0</span><span class="sup">L</span> [M(x)<span class="sup">2</span> / (2EI)] dx</td>
              <td>หาการแอ่นตัวด้วยทฤษฎี Castigliano: <span class="math">&Delta; = &part;U / &part;P</span></td>
            </tr>
            <tr>
              <td class="col-key">พลังงานจากการบิด (Torsion)</td>
              <td class="col-formula">U = T<span class="sup">2</span>L / (2JG)</td>
              <td>เพลาทรงกระบอกรับแรงบิด T คงที่ตลอดความยาว L</td>
            </tr>
            <tr>
              <td class="col-key">ตัวคูณแรงกระแทก (Impact Factor)</td>
              <td class="col-formula">IF = 1 + &radic;(1 + 2h / &delta;<span class="sub">st</span>)</td>
              <td>ใช้หา <span class="math">&sigma;<span class="sub">max</span> = IF&middot;&sigma;<span class="sub">st</span></span> (ถ้าปล่อยชิดผิว <span class="math">h = 0 &rArr; IF = 2</span>)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        ข้อควรจำสำคัญ: พลังงานความเครียดเป็นกำลังสองของแรง จึง <strong>ใช้หลักการซ้อนทับ (Superposition) โดยตรงไม่ได้</strong> — ต้องรวมแรงก่อนแล้วยกกำลังสอง!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณแรงกระแทก (Impact Load)',
      html: 'ปล่อยน้ำหนัก <strong>W = 2 kN</strong> ตกจากความสูง <strong>h = 20 มม.</strong> ลงบนแท่งรับแรงที่ยุบตัวสถิต <strong>&delta;<span class="sub">st</span> = 5 มม.</strong> และหน่วยแรงสถิต <strong>&sigma;<span class="sub">st</span> = 20 MPa</strong>:<br/>&bull; ตัวคูณแรงกระแทก: <strong>IF = 1 + &radic;[1 + 2(20)/5] = 1 + &radic;9 = 1 + 3 = 4 เท่า</strong><br/>&bull; หน่วยแรงสูงสุด <strong>&sigma;<span class="sub">max</span> = 4 &times; 20 = 80 MPa</strong> และระยะยุบสูงสุด <strong>&delta;<span class="sub">max</span> = 4 &times; 5 = 20 มม.</strong> (หากวางฉับพลัน h=0 จะได้ IF = 2 เท่า!)',
    },
  });

  // ============================================================
  // PAGE 78: ถังแรงดันผนังบางและหน่วยแรงตามแนวเส้นรอบวง
  // ============================================================
  const p78Svg = `
  <svg viewBox="0 0 600 228" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p78-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p78-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p78-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">แผนภาพตัด FBD ถังแรงดันผนังบาง (r/t ≥ 10): ทรงกระบอก (Hoop &amp; Long.) vs ทรงกลม</text>

    <!-- PANEL 1: Hoop Stress (Circumferential) -->
    <rect x="14" y="30" width="186" height="184" rx="10" fill="#ffffff" stroke="#fca5a5" stroke-width="1.4"/>
    <text x="107" y="46" text-anchor="middle" font-size="9.6" font-weight="700" fill="#b91c1c">1. แนวเส้นรอบวง (Hoop, σ₁)</text>

    <!-- Half-cylinder shell arch (top semicircle) -->
    <!-- Outer arch R=50, Inner arch r=42, center=(107, 134) -->
    <path d="M 57 134 A 50 50 0 0 1 157 134 L 149 134 A 42 42 0 0 0 65 134 Z" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Internal pressure p upward arrows -->
    <g stroke="#2563eb" stroke-width="1.5" marker-end="url(#p78-arr-blue)">
      <line x1="78" y1="134" x2="78" y2="112"/>
      <line x1="92" y1="134" x2="92" y2="100"/>
      <line x1="107" y1="134" x2="107" y2="96"/>
      <line x1="122" y1="134" x2="122" y2="100"/>
      <line x1="136" y1="134" x2="136" y2="112"/>
    </g>
    <line x1="65" y1="134" x2="149" y2="134" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 2"/>
    <text x="107" y="147" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">p · (2r·Δx)</text>

    <!-- Wall hoop stress sigma_1 downward at both cut edges -->
    <line x1="61" y1="136" x2="61" y2="168" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p78-arr-red)"/>
    <line x1="153" y1="136" x2="153" y2="168" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p78-arr-red)"/>
    <text x="45" y="162" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">σ₁</text>
    <text x="169" y="162" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">σ₁</text>
    <text x="107" y="75" text-anchor="middle" font-size="8.2" fill="#475569">หนา t · รัศมี r</text>

    <rect x="24" y="182" width="166" height="24" rx="5" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
    <text x="107" y="197.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">σ₁ = p·r / t = p·d / (2t)</text>

    <!-- PANEL 2: Longitudinal Stress -->
    <rect x="208" y="30" width="184" height="184" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/>
    <text x="300" y="46" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e40af">2. แนวยาว (Longitudinal, σ₂)</text>

    <!-- Cut cylinder cap facing right -->
    <!-- Closed left dome + cylinder body -->
    <path d="M 272 86 C 234 86, 234 154, 272 154 L 318 154 L 318 86 Z" fill="#dbeafe" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Cut ring cross-section at x=318 -->
    <ellipse cx="318" cy="120" rx="14" ry="34" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.6"/>
    <ellipse cx="318" cy="120" rx="9" ry="26" fill="#eff6ff" stroke="#1e40af" stroke-width="1.2"/>

    <!-- Pressure force p*(pi*r^2) pushing left -->
    <line x1="306" y1="120" x2="262" y2="120" stroke="#2563eb" stroke-width="2.2" marker-end="url(#p78-arr-blue)"/>
    <text x="276" y="111" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1d4ed8">p·πr²</text>

    <!-- Longitudinal stress sigma_2 arrows pulling right on wall ring -->
    <g stroke="#dc2626" stroke-width="1.9" marker-end="url(#p78-arr-red)">
      <line x1="322" y1="89" x2="352" y2="89"/>
      <line x1="331" y1="120" x2="360" y2="120"/>
      <line x1="322" y1="151" x2="352" y2="151"/>
    </g>
    <text x="366" y="123" font-size="10" font-weight="800" fill="#dc2626">σ₂</text>
    <text x="300" y="170" text-anchor="middle" font-size="8.2" fill="#475569">พื้นที่วงแหวนผนัง ≈ 2πr·t</text>

    <rect x="218" y="182" width="164" height="24" rx="5" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
    <text x="300" y="197.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e3a8a">σ₂ = p·r / (2t) = ½σ₁</text>

    <!-- PANEL 3: Spherical Pressure Vessel -->
    <rect x="400" y="30" width="186" height="184" rx="10" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.4"/>
    <text x="493" y="46" text-anchor="middle" font-size="9.6" font-weight="700" fill="#065f46">3. ถังทรงกลม (Spherical)</text>

    <!-- Left hemisphere -->
    <path d="M 498 84 A 36 36 0 0 0 498 156 Z" fill="#ecfdf5" stroke="#065f46" stroke-width="1.6"/>
    <!-- Cut equatorial ring -->
    <ellipse cx="498" cy="120" rx="13" ry="36" fill="#cbd5e1" stroke="#065f46" stroke-width="1.6"/>
    <ellipse cx="498" cy="120" rx="8" ry="28" fill="#ffffff" stroke="#059669" stroke-width="1.2"/>

    <!-- Pressure force left -->
    <line x1="488" y1="120" x2="465" y2="120" stroke="#2563eb" stroke-width="2" marker-end="url(#p78-arr-blue)"/>
    <text x="478" y="110" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1d4ed8">p·πr²</text>

    <!-- Uniform membrane stress right -->
    <g stroke="#059669" stroke-width="1.9" marker-end="url(#p78-arr-green)">
      <line x1="504" y1="88" x2="534" y2="88"/>
      <line x1="511" y1="120" x2="540" y2="120"/>
      <line x1="504" y1="152" x2="534" y2="152"/>
    </g>
    <text x="546" y="123" font-size="10" font-weight="800" fill="#059669">σ</text>
    <text x="493" y="170" text-anchor="middle" font-size="8.2" fill="#065f46">เท่ากันทุกทิศ (σ₁ = σ₂)</text>

    <rect x="410" y="182" width="166" height="24" rx="5" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1"/>
    <text x="493" y="197.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">σ = p·r / (2t) = p·d / (4t)</text>
  </svg>
  `;

  const p78 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กำลังวัสดุ',
    badge: 'เจาะลึก',
    title: 'ถังแรงดันผนังบางและหน่วยแรงตามแนวเส้นรอบวง',
    subtitle: 'สมดุลความดันภายในของท่อทรงกระบอกและถังทรงกลม พร้อมความต่างของแรงเฉือนในระนาบและ 3 มิติ',
    pageNum: '78',
    bodyHtml: `
      <div class="diagram-box">${p78Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">หัวข้อ / ชนิดถังแรงดัน</th>
              <th style="width:36%;">สูตรหน่วยแรง (r = รัศมีภายใน)</th>
              <th style="width:36%;">ลักษณะวิบัติและจุดเน้นข้อสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">เกณฑ์ถังผนังบาง (Thin-Walled)</td>
              <td class="col-formula">r / t &ge; 10 &nbsp;(หรือ d / t &ge; 20)</td>
              <td>ถือว่าหน่วยแรงกระจายสม่ำเสมอตลอดความหนาผนัง t</td>
            </tr>
            <tr>
              <td class="col-key">ทรงกระบอก &mdash; เส้นรอบวง (Hoop)</td>
              <td class="col-formula">&sigma;<span class="sub">1</span> = pr / t = pd / (2t)</td>
              <td><strong>วิกฤตสุด (= 2 เท่าของ &sigma;<span class="sub">2</span>)</strong> ทำให้ท่อแตกเป็นแนวตามยาว</td>
            </tr>
            <tr>
              <td class="col-key">ทรงกระบอก &mdash; แนวยาว (Long.)</td>
              <td class="col-formula">&sigma;<span class="sub">2</span> = pr / (2t) = pd / (4t)</td>
              <td>ใช้เช็กรอยเชื่อมรอบวง (Circumferential Weld)</td>
            </tr>
            <tr>
              <td class="col-key">ถังทรงกลม (Spherical)</td>
              <td class="col-formula">&sigma;<span class="sub">1</span> = &sigma;<span class="sub">2</span> = pr / (2t) = pd / (4t)</td>
              <td>ประหยัดผนังที่สุด (รับความดันได้ <strong>2 เท่า</strong> ของทรงกระบอก)</td>
            </tr>
            <tr>
              <td class="col-key">หน่วยแรงเฉือนสูงสุด (ทรงกระบอก)</td>
              <td class="col-formula">ในระนาบ: pr/(4t) &nbsp;|&nbsp; สัมบูรณ์ 3D: pr/(2t)</td>
              <td><span class="math">&tau;<span class="sub">in-plane</span>=(&sigma;<span class="sub">1</span>&minus;&sigma;<span class="sub">2</span>)/2</span> แต่ <span class="math">&tau;<span class="sub">abs,max</span>=&sigma;<span class="sub">1</span>/2</span> (เทียบ &sigma;<span class="sub">3</span>=0!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        จำสั้นๆ: ท่อทรงกระบอก <strong>&sigma;<span class="sub">Hoop</span> = 2&sigma;<span class="sub">Long</span></strong> เสมอ &mdash; และสำหรับถังทรงกลม &tau;<span class="sub">in-plane</span> = 0 แต่ &tau;<span class="sub">abs,max</span> = pr/(4t)!
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณท่อเหล็กส่งน้ำแรงดันสูง',
      html: 'ท่อเหล็กเส้นผ่านศูนย์กลางภายใน <strong>d = 600 มม.</strong> (r = 300 มม.), ผนังหนา <strong>t = 10 มม.</strong>, รับความดัน <strong>p = 2 MPa</strong>:<br/>&bull; ตรวจผนังบาง: r/t = 300/10 = <strong>30 &ge; 10</strong> (ผ่าน!) &nbsp;&bull; หน่วยแรงเส้นรอบวง (Hoop): <strong>&sigma;<span class="sub">1</span> = (2&times;300)/10 = 60 MPa</strong><br/>&bull; หน่วยแรงแนวยาว: <strong>&sigma;<span class="sub">2</span> = 60/2 = 30 MPa</strong> &nbsp;&bull; หน่วยแรงเฉือนสูงสุด: ในระนาบ = (60&minus;30)/2 = <strong>15 MPa</strong>, สัมบูรณ์ 3 มิติ = 60/2 = <strong>30 MPa</strong>',
    },
  });

  return {
    65: p65,
    66: p66,
    67: p67,
    68: p68,
    69: p69,
    70: p70,
    71: p71,
    72: p72,
    73: p73,
    74: p74,
    75: p75,
    76: p76,
    77: p77,
    78: p78,
  };
}
