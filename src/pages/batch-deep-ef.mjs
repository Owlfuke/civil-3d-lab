import { renderInteriorPage } from '../components/layout.mjs';

export function renderBatchDeepEF() {
  // ============================================================
  // PAGE 79: วิธีงานเสมือนหาการเคลื่อนตัวของโครงหมุน
  // ============================================================
  const p79Svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p79-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p79-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p79-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="p79-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT PANEL: Real Truss -->
    <rect x="14" y="14" width="276" height="168" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <rect x="26" y="21" width="252" height="20" rx="5" fill="#eff6ff"/>
    <text x="152" y="34.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="#1e40af">1. โครงหมุนจริง (Real Truss → แรง N)</text>

    <!-- Real Load P at Apex C -->
    <line x1="152" y1="45" x2="152" y2="70" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p79-arr-red)"/>
    <text x="166" y="59" font-size="10.5" font-weight="700" fill="#dc2626">P (แรงจริง)</text>

    <!-- Deflected dashed truss -->
    <polyline points="62,152 152,92 242,152" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
    <circle cx="152" cy="92" r="3" fill="#94a3b8"/>
    <line x1="158" y1="78" x2="158" y2="92" stroke="#ea580c" stroke-width="1.3" marker-end="url(#p79-arr-orange)"/>
    <text x="171" y="90" font-size="9.2" font-weight="700" fill="#ea580c">Δc</text>

    <!-- Truss Members (Real) -->
    <line x1="62" y1="152" x2="152" y2="78" stroke="#2563eb" stroke-width="3.2"/>
    <line x1="242" y1="152" x2="152" y2="78" stroke="#2563eb" stroke-width="3.2"/>
    <line x1="62" y1="152" x2="242" y2="152" stroke="#dc2626" stroke-width="3.2"/>

    <!-- Supports (Pin A, Roller B) -->
    <polygon points="62,152 53,167 71,167" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="48" y1="167" x2="76" y2="167" stroke="#0e2240" stroke-width="1.5"/>
    <polygon points="242,152 234,164 250,164" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.3"/>
    <circle cx="238" cy="167.5" r="2.6" fill="#ffffff" stroke="#0e2240" stroke-width="1.1"/>
    <circle cx="246" cy="167.5" r="2.6" fill="#ffffff" stroke="#0e2240" stroke-width="1.1"/>
    <line x1="230" y1="171" x2="254" y2="171" stroke="#0e2240" stroke-width="1.5"/>

    <!-- Joints -->
    <circle cx="62" cy="152" r="4.2" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>
    <circle cx="242" cy="152" r="4.2" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>
    <circle cx="152" cy="78" r="4.2" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>
    <text x="45" y="156" text-anchor="end" font-size="10" font-weight="700" fill="#0e2240">A</text>
    <text x="258" y="156" font-size="10" font-weight="700" fill="#0e2240">B</text>
    <text x="140" y="75" text-anchor="end" font-size="10" font-weight="700" fill="#0e2240">C</text>

    <!-- Force Labels (Real) -->
    <rect x="64" y="99" width="54" height="16" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="91" y="110.5" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">−N₁ (อัด)</text>
    <rect x="190" y="99" width="54" height="16" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="217" y="110.5" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">−N₂ (อัด)</text>
    <rect x="122" y="156" width="60" height="16" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="0.9"/>
    <text x="152" y="167.5" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">+N₃ (ดึง)</text>

    <!-- RIGHT PANEL: Virtual Truss -->
    <rect x="310" y="14" width="276" height="168" rx="9" fill="#ffffff" stroke="#fed7aa" stroke-width="1.2"/>
    <rect x="322" y="21" width="252" height="20" rx="5" fill="#fff7ed"/>
    <text x="448" y="34.5" text-anchor="middle" font-size="10.4" font-weight="700" fill="#c2410c">2. โครงหมุนเสมือน (Virtual Truss → แรง n)</text>

    <!-- Virtual Unit Load 1 at Apex C -->
    <line x1="448" y1="45" x2="448" y2="70" stroke="#ea580c" stroke-width="2.4" marker-end="url(#p79-arr-orange)"/>
    <rect x="458" y="45" width="90" height="18" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="1"/>
    <text x="503" y="57.5" text-anchor="middle" font-size="9.6" font-weight="700" fill="#c2410c">แรง 1 หน่วย (ที่ C)</text>

    <!-- Truss Members (Virtual) -->
    <line x1="358" y1="152" x2="448" y2="78" stroke="#0284c7" stroke-width="2.8" stroke-dasharray="7 2.5"/>
    <line x1="538" y1="152" x2="448" y2="78" stroke="#0284c7" stroke-width="2.8" stroke-dasharray="7 2.5"/>
    <line x1="358" y1="152" x2="538" y2="152" stroke="#ea580c" stroke-width="2.8" stroke-dasharray="7 2.5"/>

    <!-- Supports (Pin A, Roller B) -->
    <polygon points="358,152 349,167 367,167" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="344" y1="167" x2="372" y2="167" stroke="#0e2240" stroke-width="1.5"/>
    <polygon points="538,152 530,164 546,164" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.3"/>
    <circle cx="534" cy="167.5" r="2.6" fill="#ffffff" stroke="#0e2240" stroke-width="1.1"/>
    <circle cx="542" cy="167.5" r="2.6" fill="#ffffff" stroke="#0e2240" stroke-width="1.1"/>
    <line x1="526" y1="171" x2="550" y2="171" stroke="#0e2240" stroke-width="1.5"/>

    <!-- Joints -->
    <circle cx="358" cy="152" r="4.2" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>
    <circle cx="538" cy="152" r="4.2" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>
    <circle cx="448" cy="78" r="4.2" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>
    <text x="341" y="156" text-anchor="end" font-size="10" font-weight="700" fill="#0e2240">A</text>
    <text x="554" y="156" font-size="10" font-weight="700" fill="#0e2240">B</text>
    <text x="436" y="75" text-anchor="end" font-size="10" font-weight="700" fill="#0e2240">C</text>

    <!-- Force Labels (Virtual) -->
    <rect x="362" y="99" width="52" height="16" rx="4" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="0.9"/>
    <text x="388" y="110.5" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">−n₁ (อัด)</text>
    <rect x="484" y="99" width="52" height="16" rx="4" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="0.9"/>
    <text x="510" y="110.5" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">−n₂ (อัด)</text>
    <rect x="418" y="156" width="60" height="16" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="0.9"/>
    <text x="448" y="167.5" text-anchor="middle" font-size="9" font-weight="700" fill="#c2410c">+n₃ (ดึง)</text>

    <!-- Center Plus / Multiply Connector -->
    <circle cx="300" cy="105" r="11" fill="#0e2240"/>
    <text x="300" y="109" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">&times;</text>

    <!-- Bottom Combined Virtual Work Principle Pill -->
    <rect x="86" y="189" width="428" height="25" rx="12" fill="#0e2240"/>
    <text x="300" y="205.5" text-anchor="middle" font-size="10.8" font-weight="700" fill="#ffffff">งานภายนอกเสมือน (1 &middot; Δ) = งานภายในเสมือน (&Sigma; n &middot; δL)  &rArr;  Δ = &Sigma; (nNL / AE)</text>
  </svg>
  `;

  const p79 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · วิเคราะห์โครงสร้าง',
    badge: 'เจาะลึก',
    title: 'วิธีงานเสมือนหาการเคลื่อนตัวของโครงหมุน',
    subtitle: 'Unit Load Method (Virtual Work) — แยกหาแรงชิ้นส่วนจริง (N) คูณแรงเสมือน (n) แล้วรวมทุกชิ้นส่วน',
    pageNum: '79',
    bodyHtml: `
      <div class="diagram-box">
        ${p79Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">สาเหตุการเคลื่อนตัว</th>
              <th style="width:34%;">สูตรวิธีงานเสมือน (Virtual Work)</th>
              <th style="width:38%;">ความหมายตัวแปรและข้อควรระวัง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. น้ำหนักบรรทุกภายนอก</td>
              <td class="col-formula">&Delta; = &Sigma; (n N L) / (A E)</td>
              <td><span class="math">N</span> = แรงจริง, <span class="math">n</span> = แรงจากหน่วยน้ำหนัก 1 หน่วย (ดึง +, อัด &minus;)</td>
            </tr>
            <tr>
              <td class="col-key">2. อุณหภูมิเปลี่ยนแปลง</td>
              <td class="col-formula">&Delta;<span class="sub">T</span> = &Sigma; n &alpha; &Delta;T L</td>
              <td><span class="math">&alpha;</span> = สปส.ขยายตัวเชิงเส้น, <span class="math">&Delta;T</span> เป็น (+) เมื่อร้อนขึ้น, (&minus;) เมื่อเย็นลง</td>
            </tr>
            <tr>
              <td class="col-key">3. ความคลาดเคลื่อนผลิต</td>
              <td class="col-formula">&Delta;<span class="sub">e</span> = &Sigma; n &Delta;L</td>
              <td><span class="math">&Delta;L</span> = ชิ้นส่วนยาวเกินแบบ (+) หรือสั้นกว่าแบบ (&minus;) — ไม่ขึ้นกับ AE</td>
            </tr>
            <tr>
              <td class="col-key">4. ผลรวมการเคลื่อนตัว</td>
              <td class="col-formula">&Delta;<span class="sub">รวม</span> = &Delta; + &Delta;<span class="sub">T</span> + &Delta;<span class="sub">e</span></td>
              <td>ผลลัพธ์ (+) เคลื่อนตัวทิศเดียวกับแรง 1 หน่วย, (&minus;) เคลื่อนตัวทิศตรงข้าม</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">วิธีวางหน่วยน้ำหนักเสมือน 1 หน่วย</div>
          <p><strong>1 จุดต่อ:</strong> วางแรง 1 หน่วย ณ จุดและทิศที่ต้องการหา &Delta;<br/><strong>ระยะสัมพัทธ์ 2 จุด:</strong> วางแรงคู่ 1 หน่วยดึงเข้าหากันตามแนวเส้นเชื่อม</p>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">เช็กหน่วยให้ตรงก่อนแทนค่าเสมอ</div>
          <p>ค่า <span class="math">n</span> ไม่มีหน่วย (อัตราส่วนแรง) ดังนั้น <span class="math">N</span> กับ <span class="math">AE</span> ต้องใช้หน่วยแรงเดียวกัน (ตัน หรือ กก.) และหน่วย <span class="math">&Delta;</span> จะออกมาตามหน่วยของ <span class="math">L</span></p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณโครงหมุน 3 ชิ้นส่วน (สามเหลี่ยมสมมาตร)',
      html: 'โครงหมุน A–B ยาว 6 ม., สูง 4 ม. (AC = BC = 5 ม.), ค่า AE = 20,000 ตัน ทุกชิ้น, รับแรงดิ่ง P = 16 ตัน ที่จุด C<br/>• <strong>โครงจริง (N):</strong> N<span class="sub">AC</span> = N<span class="sub">BC</span> = &minus;10 ตัน, N<span class="sub">AB</span> = +6 ตัน &nbsp;|&nbsp; <strong>โครงเสมือน (วาง 1 ที่ C):</strong> n<span class="sub">AC</span> = n<span class="sub">BC</span> = &minus;0.625, n<span class="sub">AB</span> = +0.375<br/>• <strong>&Sigma;nNL</strong> = 2(&minus;0.625)(&minus;10)(5) + (0.375)(6)(6) = 62.5 + 13.5 = 76 ตัน&middot;ม. &rarr; <strong>&Delta;<span class="sub">C</span> = 76 &divide; 20,000 = 0.0038 ม. = 3.8 มม. (ลง)</strong>',
    },
  });

  // ============================================================
  // PAGE 80: ทฤษฎีของแคสติเกลียโน
  // ============================================================
  const p80Svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p80-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p80-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p80-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <pattern id="p80-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="#64748b" stroke-width="1.3"/>
      </pattern>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT PANEL: Cantilever Beam & Strain Energy -->
    <rect x="14" y="14" width="336" height="198" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <text x="182" y="32" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">คานยื่นรับแรงปลายคาน P &amp; พลังงานความเครียด (U)</text>

    <!-- Fixed Wall at Left -->
    <rect x="34" y="46" width="16" height="78" fill="url(#p80-hatch)" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="50" y1="44" x2="50" y2="126" stroke="#0e2240" stroke-width="2.2"/>

    <!-- Undeformed Beam Axis (dashed) -->
    <line x1="50" y1="74" x2="296" y2="74" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 3"/>
    <rect x="50" y="69" width="246" height="10" fill="#e2e8f0" opacity="0.55" stroke="#64748b" stroke-width="0.9"/>

    <!-- Deflected Elastic Curve -->
    <path d="M 50 74 C 135 74, 215 86, 296 112" fill="none" stroke="#2563eb" stroke-width="3"/>
    <circle cx="296" cy="112" r="3.8" fill="#2563eb"/>
    <text x="307" y="116" font-size="10" font-weight="700" fill="#0e2240">B′</text>
    <text x="58" y="64" font-size="10" font-weight="700" fill="#0e2240">A (ยึดแน่น)</text>
    <text x="220" y="62" font-size="9.5" font-weight="600" fill="#475569">EI คงที่</text>

    <!-- Tip Load P -->
    <line x1="296" y1="38" x2="296" y2="66" stroke="#dc2626" stroke-width="2.6" marker-end="url(#p80-arr-red)"/>
    <text x="308" y="54" font-size="12" font-weight="700" fill="#dc2626">P</text>

    <!-- Deflection Delta -->
    <line x1="296" y1="74" x2="296" y2="108" stroke="#ea580c" stroke-width="1.6" marker-end="url(#p80-arr-navy)"/>
    <rect x="304" y="82" width="38" height="17" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="1"/>
    <text x="323" y="94" text-anchor="middle" font-size="9.6" font-weight="700" fill="#c2410c">Δ = ∂U/∂P</text>

    <!-- Cut Section x from free end -->
    <line x1="186" y1="54" x2="186" y2="118" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
    <line x1="186" y1="56" x2="296" y2="56" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p80-arr-navy)" marker-end="url(#p80-arr-navy)"/>
    <rect x="232" y="47" width="18" height="14" rx="3" fill="#ffffff"/>
    <text x="241" y="57.5" text-anchor="middle" font-size="10" font-style="italic" font-weight="700" fill="#0e2240">x</text>

    <!-- Span L dimension -->
    <line x1="50" y1="126" x2="296" y2="126" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p80-arr-navy)" marker-end="url(#p80-arr-navy)"/>
    <rect x="163" y="118" width="20" height="14" rx="3" fill="#ffffff"/>
    <text x="173" y="129" text-anchor="middle" font-size="10.5" font-style="italic" font-weight="700" fill="#0e2240">L</text>

    <!-- BMD / Strain Energy Triangle Below -->
    <line x1="50" y1="150" x2="296" y2="150" stroke="#0e2240" stroke-width="1.4"/>
    <polygon points="50,150 50,196 296,150" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
    <text x="58" y="189" font-size="9.4" font-weight="700" fill="#1d4ed8">−PL</text>
    <text x="150" y="168" font-size="9.6" font-weight="700" fill="#1e3a8a">M(x) = −Px</text>
    <text x="173" y="205" text-anchor="middle" font-size="9.2" font-weight="600" fill="#475569">พื้นที่พลังงานความเครียดดัด U = &int; M²/(2EI) dx</text>

    <!-- RIGHT PANEL: Castigliano Derivation Flow -->
    <rect x="362" y="14" width="224" height="198" rx="9" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.3"/>
    <rect x="372" y="22" width="204" height="22" rx="6" fill="#0e2240"/>
    <text x="474" y="36.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">ทฤษฎีบทที่ 2 ของแคสติเกลียโน</text>

    <!-- Box 1: Strain Energy U -->
    <rect x="376" y="52" width="196" height="36" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.1"/>
    <text x="474" y="66" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">1. พลังงานความเครียดดัด (Strain Energy)</text>
    <text x="474" y="81" text-anchor="middle" font-size="10.6" font-weight="700" fill="#0e2240">U = &int;₀ᴸ [ M(x)² / 2EI ] dx</text>

    <!-- Down Arrow 1 -->
    <line x1="474" y1="88" x2="474" y2="105" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p80-arr-blue)"/>
    <text x="518" y="100" font-size="8.8" font-weight="700" fill="#2563eb">ดิฟเทียบแรง P</text>

    <!-- Box 2: Partial Derivative -->
    <rect x="376" y="109" width="196" height="40" rx="7" fill="#fff7ed" stroke="#fdba74" stroke-width="1.1"/>
    <text x="474" y="123" text-anchor="middle" font-size="9" font-weight="700" fill="#c2410c">2. อนุพันธ์ย่อย (Leibniz Rule)</text>
    <text x="474" y="141" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">Δ = ∂U/∂P = &int; (M/EI)(∂M/∂P) dx</text>

    <!-- Down Arrow 2 -->
    <line x1="474" y1="149" x2="474" y2="166" stroke="#059669" stroke-width="1.8" marker-end="url(#p80-arr-navy)"/>

    <!-- Box 3: Final Result -->
    <rect x="376" y="170" width="196" height="33" rx="7" fill="#ecfdf5" stroke="#34d399" stroke-width="1.3"/>
    <text x="474" y="184" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">คานยื่น: M = −Px, ∂M/∂P = −x</text>
    <text x="474" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">ΔB = &int;₀ᴸ (Px²/EI) dx = PL³ / 3EI</text>
  </svg>
  `;

  const p80 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · วิเคราะห์โครงสร้าง',
    badge: 'เจาะลึก',
    title: 'ทฤษฎีของแคสติเกลียโน',
    subtitle: 'Castigliano’s Second Theorem — ดิฟพลังงานความเครียดเทียบแรงกระทำ เพื่อหาการโก่งตัวและมุมหมุน',
    pageNum: '80',
    bodyHtml: `
      <div class="diagram-box">
        ${p80Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ลักษณะโครงสร้าง / สิ่งที่หา</th>
              <th style="width:39%;">สูตรทฤษฎีบทที่ 2 ของแคสติเกลียโน</th>
              <th style="width:34%;">หลักการใช้งานที่ต้องรู้</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. การโก่งตัวของคาน / เฟรม</td>
              <td class="col-formula">&Delta; = &int; [ M (&part;M/&part;P) / EI ] dx</td>
              <td>หาการเคลื่อนตัว ณ ตำแหน่งและทิศของแรง <span class="math">P</span></td>
            </tr>
            <tr>
              <td class="col-key">2. มุมหมุนหน้าตัด (Slope)</td>
              <td class="col-formula">&theta; = &int; [ M (&part;M/&part;M<span class="sub">0</span>) / EI ] dx</td>
              <td>ดิฟเทียบกับโมเมนต์ <span class="math">M<span class="sub">0</span></span> ณ จุดที่ต้องการหามุมหมุน</td>
            </tr>
            <tr>
              <td class="col-key">3. การเคลื่อนตัวโครงหมุน</td>
              <td class="col-formula">&Delta; = &Sigma; [ N L (&part;N/&part;P) / AE ]</td>
              <td>เขียนแรงชิ้นส่วน <span class="math">N</span> ในรูป <span class="math">P</span> แล้วดิฟก่อนรวมผล</td>
            </tr>
            <tr>
              <td class="col-key">4. วิธีแรงสมมติ (Dummy Load)</td>
              <td class="col-formula">ใส่แรงสมมติ Q &rarr; ดิฟ &rarr; แทน Q = 0</td>
              <td>ใช้เมื่อจุดที่ต้องการหา &Delta; หรือ &theta; <strong>ไม่มีแรงจริงกระทำ</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ขอบเขตและเงื่อนไขของทฤษฎีที่ 2</div>
          <p>ใช้ได้เฉพาะโครงสร้างที่ประพฤติตัวแบบ <strong>ยืดหยุ่นเชิงเส้น (Linear Elastic)</strong> อุณหภูมิคงที่ และจุดรองรับไม่ทรุดตัวเท่านั้น</p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">เคล็ดลับทำข้อสอบไว (ห้ามลืม!)</div>
          <p><strong>ดิฟก่อนอินทิเกรตเสมอ!</strong> เมื่อใช้แรงสมมติ <span class="math">Q</span> ให้หา <span class="math">&part;M/&part;Q</span> เสร็จแล้วแทน <span class="math">Q = 0</span> ลงใน <span class="math">M</span> ทันทีก่อนอินทิเกรต จะคำนวณสั้นลงมาก</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างพิสูจน์สูตรคานยื่นรับแรง P ที่ปลาย (Δ = PL³/3EI และ θ = PL²/2EI)',
      html: '1) <strong>หาการโก่งตัว &Delta;<span class="sub">B</span>:</strong> ตัดระยะ x จากปลายอิสระได้ M = &minus;Px, &part;M/&part;P = &minus;x &rarr; &Delta;<span class="sub">B</span> = &int;<span class="sub">0</span><span class="sup">L</span> (&minus;Px)(&minus;x)/(EI) dx = <strong>PL<span class="sup">3</span> / (3EI)</strong><br/>2) <strong>หามุมหมุน &theta;<span class="sub">B</span> (ใช้ Dummy Moment M<span class="sub">0</span>):</strong> M = &minus;Px &minus; M<span class="sub">0</span>, &part;M/&part;M<span class="sub">0</span> = &minus;1 &rarr; แทน M<span class="sub">0</span> = 0 ได้ &theta;<span class="sub">B</span> = &int;<span class="sub">0</span><span class="sup">L</span> (&minus;Px)(&minus;1)/(EI) dx = <strong>PL<span class="sup">2</span> / (2EI)</strong>',
    },
  });

  // ============================================================
  // PAGE 81: วิธีความชันการทรุดตัว
  // ============================================================
  const p81Svg = `
  <svg viewBox="0 0 600 228" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p81-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p81-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p81-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#2563eb"/>
      </marker>
      <marker id="p81-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#ea580c"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="24" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0e2240">องค์ประกอบคาน AB ภายใต้โมเมนต์ปลาย (M) มุมหมุน (θ) และการทรุดตัวสัมพัทธ์ (ψ = Δ/L)</text>

    <!-- Uniform distributed load w (subtle top arrows) -->
    <line x1="120" y1="42" x2="465" y2="42" stroke="#64748b" stroke-width="1.3"/>
    <line x1="150" y1="42" x2="150" y2="66" stroke="#64748b" stroke-width="1.2" marker-end="url(#p81-arr-navy)"/>
    <line x1="210" y1="42" x2="210" y2="66" stroke="#64748b" stroke-width="1.2" marker-end="url(#p81-arr-navy)"/>
    <line x1="270" y1="42" x2="270" y2="66" stroke="#64748b" stroke-width="1.2" marker-end="url(#p81-arr-navy)"/>
    <line x1="330" y1="42" x2="330" y2="66" stroke="#64748b" stroke-width="1.2" marker-end="url(#p81-arr-navy)"/>
    <line x1="390" y1="42" x2="390" y2="66" stroke="#64748b" stroke-width="1.2" marker-end="url(#p81-arr-navy)"/>
    <line x1="450" y1="42" x2="450" y2="66" stroke="#64748b" stroke-width="1.2" marker-end="url(#p81-arr-navy)"/>
    <rect x="242" y="33" width="114" height="16" rx="4" fill="#f8fafc"/>
    <text x="299" y="44.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">น้ำหนักบรรทุก (FEM)</text>

    <!-- Horizontal original axis from A -->
    <line x1="92" y1="88" x2="516" y2="88" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 3"/>
    <text x="524" y="91" font-size="9.5" font-weight="600" fill="#64748b">แนวนอนเดิม</text>

    <!-- Chord line A to B' (tilted CW by psi) -->
    <line x1="92" y1="88" x2="486" y2="146" stroke="#ea580c" stroke-width="1.5" stroke-dasharray="6 3"/>

    <!-- Deflected Elastic Curve A to B' -->
    <path d="M 92 88 C 190 124, 345 100, 486 146" fill="none" stroke="#2563eb" stroke-width="3.2"/>

    <!-- Tangent at A (CW slope theta_A) -->
    <line x1="92" y1="88" x2="218" y2="136" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="3 2"/>
    <!-- Tangent at B' (CW slope theta_B) -->
    <line x1="382" y1="112" x2="526" y2="159" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="3 2"/>

    <!-- Horizontal reference at B' -->
    <line x1="418" y1="146" x2="540" y2="146" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

    <!-- Joint A and B' nodes -->
    <circle cx="92" cy="88" r="5" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <circle cx="486" cy="146" r="5" fill="#ffffff" stroke="#0e2240" stroke-width="2"/>
    <text x="72" y="92" text-anchor="end" font-size="11.5" font-weight="700" fill="#0e2240">A</text>
    <text x="486" y="167" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e2240">B′</text>
    <text x="486" y="81" text-anchor="middle" font-size="10" font-weight="600" fill="#64748b">B (เดิม)</text>

    <!-- Settlement Delta arrow at B -->
    <line x1="486" y1="88" x2="486" y2="138" stroke="#ea580c" stroke-width="1.8" marker-end="url(#p81-arr-orange)"/>
    <rect x="492" y="103" width="22" height="17" rx="4" fill="#fff7ed" stroke="#fdba74"/>
    <text x="503" y="115" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">Δ</text>

    <!-- Angle Arcs: psi (chord rotation), theta_A, theta_B -->
    <!-- psi arc at A -->
    <path d="M 225 88 A 133 133 0 0 1 223 107" fill="none" stroke="#ea580c" stroke-width="1.6" marker-end="url(#p81-arr-orange)"/>
    <rect x="233" y="88" width="54" height="16" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="0.9"/>
    <text x="260" y="99.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">ψ = Δ/L</text>

    <!-- theta_A arc at A -->
    <path d="M 164 88 A 72 72 0 0 1 159 113" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#p81-arr-blue)"/>
    <rect x="166" y="114" width="32" height="16" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="182" y="125.5" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">θA</text>

    <!-- theta_B arc at B' -->
    <path d="M 436 146 A 50 50 0 0 1 439 131" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#p81-arr-blue)"/>
    <rect x="394" y="129" width="32" height="16" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="410" y="140.5" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">θB</text>

    <!-- End Moments M_AB (CW) and M_BA (CW) -->
    <path d="M 74 68 A 24 24 0 0 1 112 72" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p81-arr-red)"/>
    <rect x="24" y="54" width="44" height="18" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="46" y="66.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">MAB (+)</text>

    <path d="M 468 124 A 24 24 0 0 1 506 130" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p81-arr-red)"/>
    <rect x="524" y="116" width="46" height="18" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="547" y="128.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">MBA (+)</text>

    <!-- Span L dimension -->
    <line x1="92" y1="181" x2="486" y2="181" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p81-arr-navy)" marker-end="url(#p81-arr-navy)"/>
    <rect x="262" y="172" width="54" height="16" rx="4" fill="#f8fafc"/>
    <text x="289" y="183.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">L , EI</text>

    <!-- Bottom Sign Convention Strip -->
    <rect x="54" y="195" width="492" height="22" rx="11" fill="#0e2240"/>
    <text x="300" y="209.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff">ข้อตกลงเครื่องหมายมาตรฐาน: ทิศตามเข็มนาฬิกา (CW) เป็นบวก (+) ทั้ง M, θ และ ψ = Δ/L</text>
  </svg>
  `;

  const p81 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · วิเคราะห์โครงสร้าง',
    badge: 'เจาะลึก',
    title: 'วิธีความชันการทรุดตัว',
    subtitle: 'Slope-Deflection Method — วิเคราะห์คานต่อเนื่องและโครงข้อแข็ง โดยตั้งสมการสมดุลจุดต่อหามุมหมุน θ',
    pageNum: '81',
    bodyHtml: `
      <div class="diagram-box">
        ${p81Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">สมการความชันการทรุดตัว</th>
              <th style="width:41%;">สูตรมาตรฐาน (ตามเข็มนาฬิกาเป็น +)</th>
              <th style="width:32%;">เงื่อนไขและการใช้งาน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. โมเมนต์ปลาย A (ทั่วไป)</td>
              <td class="col-formula">M<span class="sub">AB</span> = (2EI/L)(2&theta;<span class="sub">A</span> + &theta;<span class="sub">B</span> &minus; 3&psi;) + FEM<span class="sub">AB</span></td>
              <td><span class="math">&psi; = &Delta;/L</span> (เป็น + เมื่อคอร์ดหมุนตามเข็ม)</td>
            </tr>
            <tr>
              <td class="col-key">2. โมเมนต์ปลาย B (ทั่วไป)</td>
              <td class="col-formula">M<span class="sub">BA</span> = (2EI/L)(2&theta;<span class="sub">B</span> + &theta;<span class="sub">A</span> &minus; 3&psi;) + FEM<span class="sub">BA</span></td>
              <td>สลับตำแหน่ง <span class="math">2&theta;</span> ไว้ที่ปลายใกล้เสมอ</td>
            </tr>
            <tr>
              <td class="col-key">3. สมการลดรูป (ปลาย B พิน)</td>
              <td class="col-formula">M<span class="sub">AB</span> = (3EI/L)(&theta;<span class="sub">A</span> &minus; &psi;) + FEM′<span class="sub">AB</span></td>
              <td>ตัดตัวแปร &theta;<span class="sub">B</span> เมื่อ M<span class="sub">BA</span> = 0 (ลดรูปตัวแปรได้เร็ว)</td>
            </tr>
            <tr>
              <td class="col-key">4. สมการสมดุลจุดต่อ</td>
              <td class="col-formula">&Sigma;M<span class="sub">B</span> = M<span class="sub">BA</span> + M<span class="sub">BC</span> = 0</td>
              <td>ตั้งสมดุลทุกจุดต่อที่หมุนได้ เพื่อแก้หาค่า &theta;</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ค่า FEM พื้นฐานที่ต้องจำแม่น (น้ำหนักลง)</div>
          <p><strong>โหลดแผ่ w:</strong> FEM<span class="sub">AB</span> = &minus;wL<span class="sup">2</span>/12, FEM<span class="sub">BA</span> = +wL<span class="sup">2</span>/12<br/><strong>โหลดจุดกลาง P:</strong> FEM<span class="sub">AB</span> = &minus;PL/8, FEM<span class="sub">BA</span> = +PL/8</p>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">เงื่อนไขขอบเขต &amp; ค่า FEM ลดรูป (พินปลาย)</div>
          <p><strong>ปลายยึดแน่น:</strong> &theta; = 0 ทันที &nbsp;|&nbsp; <strong>ปลายพิน:</strong> FEM′<span class="sub">AB</span> = FEM<span class="sub">AB</span> &minus; &frac12;FEM<span class="sub">BA</span> (โหลดแผ่ w ได้ &minus;wL<span class="sup">2</span>/8)</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · กฎเครื่องหมายตามเข็ม (+) และทางลัดกรณีคานสมมาตร',
      html: 'ยึดกฎเดียวทั้งข้อสอบ: <strong>ตามเข็มนาฬิกา (CW) เป็นบวก (+)</strong> ทั้งโมเมนต์ปลาย (M), มุมหมุน (&theta;) และมุมเอียงคอร์ด (&psi;) — หากคาน 2 ช่วงเท่ากัน (L, EI เท่ากัน) รับโหลดแผ่ w เท่ากันทั้ง 2 ช่วง และยึดแน่น 2 ปลาย: ด้วยความสมมาตรจะได้ <strong>&theta;<span class="sub">B</span> = 0</strong> ทันที ทำให้ <strong>M<span class="sub">BA</span> = +wL<span class="sup">2</span>/12</strong> และ <strong>M<span class="sub">BC</span> = &minus;wL<span class="sup">2</span>/12</strong> โดยไม่ต้องแก้สมการ!',
    },
  });

  // ============================================================
  // PAGE 82: เส้นอิทธิพลสำหรับคานต่อเนื่องหลายช่วง
  // ============================================================
  const p82Svg = `
  <svg viewBox="0 0 600 248" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p82-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#2563eb"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="240" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="22" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">เส้นอิทธิพลเชิงคุณภาพ (Müller-Breslau) ของคานต่อเนื่อง 3 ช่วง (A–B–C–D) &amp; การวางน้ำหนักจร (LL)</text>

    <!-- Vertical Support Guide Lines (x = 135, 275, 415, 555) -->
    <line x1="135" y1="32" x2="135" y2="232" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="275" y1="32" x2="275" y2="232" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="415" y1="32" x2="415" y2="232" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="555" y1="32" x2="555" y2="232" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>

    <!-- Support Labels Top -->
    <text x="135" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">A</text>
    <text x="275" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">B</text>
    <text x="415" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">C</text>
    <text x="555" y="36" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">D</text>
    <text x="205" y="36" text-anchor="middle" font-size="8.6" font-weight="600" fill="#64748b">ช่วง AB</text>
    <text x="345" y="36" text-anchor="middle" font-size="8.6" font-weight="600" fill="#64748b">ช่วง BC</text>
    <text x="485" y="36" text-anchor="middle" font-size="8.6" font-weight="600" fill="#64748b">ช่วง CD</text>

    <!-- ================= ROW 1: ILD for R_B ================= -->
    <rect x="14" y="46" width="106" height="50" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.1"/>
    <text x="67" y="63" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e40af">1. ILD ของ RB</text>
    <text x="67" y="77" text-anchor="middle" font-size="8.2" fill="#334155">ดันจุดรองรับ B ขึ้น +1</text>
    <text x="67" y="90" text-anchor="middle" font-size="8.2" font-weight="700" fill="#2563eb">วาง LL: AB + BC</text>

    <!-- Baseline Row 1 (y = 82) -->
    <line x1="130" y1="82" x2="562" y2="82" stroke="#0e2240" stroke-width="1.3"/>
    <!-- Positive shaded area AB + BC -->
    <path d="M 135 82 C 185 80, 232 50, 275 50 C 318 50, 365 78, 415 82 Z" fill="#bfdbfe" opacity="0.75"/>
    <!-- Negative shaded area CD -->
    <path d="M 415 82 C 455 96, 515 96, 555 82 Z" fill="#fecaca" opacity="0.75"/>
    <!-- Smooth ILD Curve -->
    <path d="M 135 82 C 185 80, 232 50, 275 50 C 318 50, 365 78, 415 82 C 455 96, 515 96, 555 82" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
    <!-- Unit displacement arrow at B -->
    <line x1="275" y1="82" x2="275" y2="55" stroke="#2563eb" stroke-width="1.8" marker-end="url(#p82-arr-blue)"/>
    <text x="205" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">+ (วาง LL)</text>
    <text x="345" y="75" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">+ (วาง LL)</text>
    <text x="485" y="94" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">− (เว้น)</text>
    <!-- Supports A, C, D (B released) -->
    <polygon points="135,82 130,90 140,90" fill="#0e2240"/>
    <polygon points="415,82 410,90 420,90" fill="#0e2240"/>
    <polygon points="555,82 550,90 560,90" fill="#0e2240"/>

    <!-- ================= ROW 2: ILD for +M_mid,AB (Checkerboard!) ================= -->
    <rect x="14" y="112" width="106" height="52" rx="7" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.1"/>
    <text x="67" y="129" text-anchor="middle" font-size="9.6" font-weight="700" fill="#065f46">2. ILD ของ +MกลางAB</text>
    <text x="67" y="143" text-anchor="middle" font-size="8.2" fill="#334155">ใส่บานพับกลาง AB</text>
    <text x="67" y="156" text-anchor="middle" font-size="8.2" font-weight="700" fill="#059669">วางสลับ: AB + CD</text>

    <!-- Baseline Row 2 (y = 148) -->
    <line x1="130" y1="148" x2="562" y2="148" stroke="#0e2240" stroke-width="1.3"/>
    <!-- Positive area AB (kinked peak at 205) -->
    <path d="M 135 148 Q 170 132 205 114 Q 242 132 275 148 Z" fill="#a7f3d0" opacity="0.8"/>
    <!-- Negative area BC -->
    <path d="M 275 148 C 315 166, 375 166, 415 148 Z" fill="#fecaca" opacity="0.75"/>
    <!-- Positive area CD -->
    <path d="M 415 148 C 455 135, 515 135, 555 148 Z" fill="#a7f3d0" opacity="0.8"/>
    <!-- Curve -->
    <path d="M 135 148 Q 170 132 205 114 Q 242 132 275 148 C 315 166, 375 166, 415 148 C 455 135, 515 135, 555 148" fill="none" stroke="#059669" stroke-width="2.2"/>
    <circle cx="205" cy="114" r="3.4" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
    <text x="205" y="142" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">+ (วาง LL)</text>
    <text x="345" y="162" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">− (เว้น)</text>
    <text x="485" y="143" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">+ (วาง LL)</text>
    <!-- Supports A, B, C, D -->
    <polygon points="135,148 130,156 140,156" fill="#0e2240"/>
    <polygon points="275,148 270,156 280,156" fill="#0e2240"/>
    <polygon points="415,148 410,156 420,156" fill="#0e2240"/>
    <polygon points="555,148 550,156 560,156" fill="#0e2240"/>

    <!-- ================= ROW 3: ILD for -M_B (Adjacent Spans!) ================= -->
    <rect x="14" y="178" width="106" height="52" rx="7" fill="#fff7ed" stroke="#fdba74" stroke-width="1.1"/>
    <text x="67" y="195" text-anchor="middle" font-size="9.6" font-weight="700" fill="#c2410c">3. ILD ของ −MB</text>
    <text x="67" y="209" text-anchor="middle" font-size="8.2" fill="#334155">ใส่บานพับเหนือเสา B</text>
    <text x="67" y="222" text-anchor="middle" font-size="8.2" font-weight="700" fill="#ea580c">วางติดกัน: AB + BC</text>

    <!-- Baseline Row 3 (y = 214) -->
    <line x1="130" y1="214" x2="562" y2="214" stroke="#0e2240" stroke-width="1.3"/>
    <!-- Two adjacent lobes AB & BC (causing max -M_B) -->
    <path d="M 135 214 C 175 186, 238 186, 275 214 Z" fill="#fed7aa" opacity="0.85"/>
    <path d="M 275 214 C 312 186, 375 186, 415 214 Z" fill="#fed7aa" opacity="0.85"/>
    <!-- Opposite lobe CD -->
    <path d="M 415 214 C 455 229, 515 229, 555 214 Z" fill="#dbeafe" opacity="0.8"/>
    <!-- Curve -->
    <path d="M 135 214 C 175 186, 238 186, 275 214 C 312 186, 375 186, 415 214 C 455 229, 515 229, 555 214" fill="none" stroke="#ea580c" stroke-width="2.2"/>
    <circle cx="275" cy="214" r="3.6" fill="#ffffff" stroke="#ea580c" stroke-width="1.8"/>
    <text x="205" y="206" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">วาง LL (เพิ่ม −MB)</text>
    <text x="345" y="206" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">วาง LL (เพิ่ม −MB)</text>
    <text x="485" y="226" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">เว้น (ลด −MB)</text>
    <!-- Supports -->
    <polygon points="135,214 130,222 140,222" fill="#0e2240"/>
    <polygon points="275,214 270,222 280,222" fill="#0e2240"/>
    <polygon points="415,214 410,222 420,222" fill="#0e2240"/>
    <polygon points="555,214 550,222 560,222" fill="#0e2240"/>
  </svg>
  `;

  const p82 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · วิเคราะห์โครงสร้าง',
    badge: 'เจาะลึก',
    title: 'เส้นอิทธิพลสำหรับคานต่อเนื่องหลายช่วง',
    subtitle: 'หลักของมุลเลอร์-เบรสเลา (Müller-Breslau Principle) — จัดรูปแบบน้ำหนักจร (LL) ให้เกิดค่าวิกฤตสูงสุด',
    pageNum: '82',
    bodyHtml: `
      <div class="diagram-box">
        ${p82Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:30%;">ค่าแรงวิกฤตที่ต้องการออกแบบ</th>
              <th style="width:34%;">ช่วงที่ต้องวางน้ำหนักจร (LL)</th>
              <th style="width:36%;">รูปแบบการจัดวาง (Load Pattern)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. โมเมนต์บวกสูงสุดกลางช่วง AB</td>
              <td class="col-formula">วางช่วง AB และ CD (เว้น BC)</td>
              <td>แบบสลับช่วง (<strong>Checkerboard / Alternate</strong>)</td>
            </tr>
            <tr>
              <td class="col-key">2. โมเมนต์บวกสูงสุดกลางช่วงใน BC</td>
              <td class="col-formula">วางช่วง BC (เว้น AB และ CD)</td>
              <td>วางเฉพาะช่วงที่เส้นอิทธิพลอยู่ด้านบวก</td>
            </tr>
            <tr>
              <td class="col-key">3. โมเมนต์ลบสูงสุดเหนือเสา B</td>
              <td class="col-formula">วาง 2 ช่วงติดกัน AB และ BC</td>
              <td>แบบสองช่วงประชิด (<strong>Adjacent Spans</strong>)</td>
            </tr>
            <tr>
              <td class="col-key">4. แรงปฏิกิริยา R<span class="sub">B</span> &amp; แรงเฉือน V<span class="sub">B</span></td>
              <td class="col-formula">วางช่วง AB และ BC (เว้น CD)</td>
              <td>วางทุกช่วงที่เส้นอิทธิพลมีเครื่องหมายเดียวกัน</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        จำกฎทองการจัดวางน้ำหนัก: &nbsp; <strong>DL (น้ำหนักคงที่) วางเต็มทุกช่วงเสมอ</strong> &nbsp;|&nbsp; <strong>LL (น้ำหนักจร) วางเฉพาะช่วงที่ ILD มีเครื่องหมายเดียวกับสิ่งที่หา</strong>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · หลักมุลเลอร์-เบรสเลา (ออกสอบ กว. ทุกปี!)',
      html: 'วิธีวาด ILD ทันทีโดยไม่คำนวณ: <strong>"ปลดแรงที่ต้องการหา &rarr; ดันหรือบิดไปทางบวก 1 หน่วย &rarr; รูปร่างคานที่แอ่นตัวคือกราฟ ILD"</strong><br/>• <strong>โครงสร้าง Determinate:</strong> เส้นอิทธิพลเป็น <strong>เส้นตรง</strong>เสมอ &nbsp;|&nbsp; <strong>คานต่อเนื่อง (Indeterminate):</strong> เส้นอิทธิพลเป็น <strong>เส้นโค้ง</strong><br/>• ท่องสั้นๆ: <strong>+M กลางช่วง = วางหมากรุก (สลับช่วง)</strong> &nbsp;|&nbsp; <strong>&minus;M เหนือเสา = วาง 2 ช่วงขนาบเสานั้น</strong>',
    },
  });

  // ============================================================
  // PAGE 83: การวิเคราะห์โครงสร้างด้วยวิธีเมตริกซ์เบื้องต้น
  // ============================================================
  const p83Svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p83-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p83-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p83-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <pattern id="p83-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.2"/>
      </pattern>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="224" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- TOP BAND: 2-DOF Spring / Axial Bar System -->
    <rect x="14" y="12" width="572" height="84" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <text x="300" y="28" text-anchor="middle" font-size="10.4" font-weight="700" fill="#0e2240">แบบจำลองสปริง / ชิ้นส่วนรับแรงแกน 2-DOF (k = AE/L) และจุดต่อ 1–2–3</text>

    <!-- Fixed Wall at Node 1 -->
    <rect x="52" y="38" width="14" height="46" fill="url(#p83-hatch)" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="66" y1="36" x2="66" y2="86" stroke="#0e2240" stroke-width="2.2"/>

    <!-- Spring 1 (Node 1 to Node 2) -->
    <path d="M 66 61 L 104 61 L 112 50 L 126 72 L 140 50 L 154 72 L 168 50 L 182 72 L 190 61 L 236 61" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="118" y="34" width="64" height="15" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="150" y="44.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">ชิ้นส่วน ① : k₁</text>

    <!-- Spring 2 (Node 2 to Node 3) -->
    <path d="M 236 61 L 278 61 L 286 50 L 300 72 L 314 50 L 328 72 L 342 50 L 356 72 L 364 61 L 412 61" fill="none" stroke="#059669" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="292" y="34" width="64" height="15" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="0.9"/>
    <text x="324" y="44.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">ชิ้นส่วน ② : k₂</text>

    <!-- Node Circles -->
    <circle cx="66" cy="61" r="7.5" fill="#0e2240"/>
    <text x="66" y="64.5" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">1</text>
    <text x="66" y="92" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">u₁ = 0 (ยึดแน่น)</text>

    <circle cx="236" cy="61" r="7.5" fill="#2563eb"/>
    <text x="236" y="64.5" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">2</text>
    <line x1="236" y1="78" x2="270" y2="78" stroke="#dc2626" stroke-width="1.8" marker-end="url(#p83-arr-red)"/>
    <text x="254" y="90" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">u₂, F₂</text>

    <circle cx="412" cy="61" r="7.5" fill="#059669"/>
    <text x="412" y="64.5" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">3</text>
    <line x1="422" y1="61" x2="478" y2="61" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p83-arr-red)"/>
    <text x="518" y="65" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">u₃, F₃ (แรงภายนอก)</text>

    <!-- BOTTOM BAND: Matrix Assembly Visual -->
    <!-- Local Matrices (Left) -->
    <rect x="14" y="106" width="174" height="112" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="101" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">เมตริกซ์ชิ้นส่วน [k]</text>

    <!-- [k^(1)] -->
    <rect x="24" y="128" width="154" height="38" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
    <text x="52" y="150" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">[k⁽¹⁾] =</text>
    <path d="M 84 132 H 79 V 162 H 84" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
    <path d="M 164 132 H 169 V 162 H 164" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
    <text x="104" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">k₁</text>
    <text x="144" y="144" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">−k₁</text>
    <text x="104" y="158" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">−k₁</text>
    <text x="144" y="158" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">k₁</text>

    <!-- [k^(2)] -->
    <rect x="24" y="172" width="154" height="38" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/>
    <text x="52" y="194" text-anchor="middle" font-size="9.2" font-weight="700" fill="#065f46">[k⁽²⁾] =</text>
    <path d="M 84 176 H 79 V 206 H 84" fill="none" stroke="#065f46" stroke-width="1.4"/>
    <path d="M 164 176 H 169 V 206 H 164" fill="none" stroke="#065f46" stroke-width="1.4"/>
    <text x="104" y="188" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">k₂</text>
    <text x="144" y="188" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">−k₂</text>
    <text x="104" y="202" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">−k₂</text>
    <text x="144" y="202" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">k₂</text>

    <!-- Arrow Local -> Global -->
    <line x1="191" y1="162" x2="213" y2="162" stroke="#0e2240" stroke-width="2" marker-end="url(#p83-arr-navy)"/>
    <text x="202" y="153" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0e2240">ประกอบ</text>

    <!-- Global Stiffness Equation [K]{u}={F} (Right) -->
    <rect x="218" y="106" width="368" height="112" rx="9" fill="#ffffff" stroke="#fed7aa" stroke-width="1.2"/>
    <text x="402" y="121" text-anchor="middle" font-size="9.8" font-weight="700" fill="#c2410c">ประกอบเมตริกซ์รวม [K]{u} = {F}  &amp;  ใส่เงื่อนไขขอบเขต (u₁ = 0)</text>

    <!-- Column headers 1,2,3 -->
    <text x="258" y="135" text-anchor="middle" font-size="8.2" font-weight="700" fill="#94a3b8">u₁</text>
    <text x="316" y="135" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">u₂</text>
    <text x="372" y="135" text-anchor="middle" font-size="8.2" font-weight="700" fill="#059669">u₃</text>

    <!-- Highlight Active Reduced 2x2 Submatrix -->
    <rect x="285" y="160" width="112" height="46" rx="5" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>

    <!-- Global [K] Brackets -->
    <path d="M 237 140 H 231 V 206 H 237" fill="none" stroke="#0e2240" stroke-width="1.6"/>
    <path d="M 395 140 H 401 V 206 H 395" fill="none" stroke="#0e2240" stroke-width="1.6"/>

    <!-- Row 1 (crossed out for BC) -->
    <text x="258" y="152" text-anchor="middle" font-size="9" fill="#94a3b8">k₁</text>
    <text x="316" y="152" text-anchor="middle" font-size="9" fill="#94a3b8">−k₁</text>
    <text x="372" y="152" text-anchor="middle" font-size="9" fill="#94a3b8">0</text>
    <!-- Row 2 -->
    <text x="258" y="176" text-anchor="middle" font-size="9" fill="#94a3b8">−k₁</text>
    <text x="316" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">k₁+k₂</text>
    <text x="372" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">−k₂</text>
    <!-- Row 3 -->
    <text x="258" y="198" text-anchor="middle" font-size="9" fill="#94a3b8">0</text>
    <text x="316" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">−k₂</text>
    <text x="372" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">k₂</text>

    <!-- Strike-through Row 1 & Col 1 (BC cut) -->
    <line x1="234" y1="149" x2="398" y2="149" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2"/>
    <line x1="258" y1="139" x2="258" y2="206" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2"/>

    <!-- {u} vector -->
    <path d="M 417 140 H 412 V 206 H 417" fill="none" stroke="#0e2240" stroke-width="1.6"/>
    <path d="M 449 140 H 454 V 206 H 449" fill="none" stroke="#0e2240" stroke-width="1.6"/>
    <text x="433" y="152" text-anchor="middle" font-size="8.8" fill="#94a3b8">0</text>
    <text x="433" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">u₂</text>
    <text x="433" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">u₃</text>

    <!-- = sign -->
    <text x="468" y="177" text-anchor="middle" font-size="13" font-weight="700" fill="#0e2240">=</text>

    <!-- {F} vector -->
    <path d="M 487 140 H 482 V 206 H 487" fill="none" stroke="#0e2240" stroke-width="1.6"/>
    <path d="M 521 140 H 526 V 206 H 521" fill="none" stroke="#0e2240" stroke-width="1.6"/>
    <text x="504" y="152" text-anchor="middle" font-size="8.8" fill="#94a3b8">R₁</text>
    <text x="504" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">F₂</text>
    <text x="504" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">F₃</text>

    <!-- BC Annotation -->
    <rect x="532" y="144" width="48" height="46" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="556" y="159" text-anchor="middle" font-size="8" font-weight="700" fill="#dc2626">ตัดแถว</text>
    <text x="556" y="171" text-anchor="middle" font-size="8" font-weight="700" fill="#dc2626">และหลัก 1</text>
    <text x="556" y="183" text-anchor="middle" font-size="7.6" fill="#7f1d1d">(u₁ = 0)</text>
  </svg>
  `;

  const p83 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · วิเคราะห์โครงสร้าง',
    badge: 'เจาะลึก',
    title: 'การวิเคราะห์โครงสร้างด้วยวิธีเมตริกซ์เบื้องต้น',
    subtitle: 'Direct Stiffness Method ([K]{u} = {F}) — รากฐานของโปรแกรมวิเคราะห์โครงสร้างสมัยใหม่ (ETABS, SAP2000)',
    pageNum: '83',
    bodyHtml: `
      <div class="diagram-box">
        ${p83Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ขั้นตอนวิธีเมตริกซ์ความแกร่ง</th>
              <th style="width:36%;">สมการ / การดำเนินการหลัก</th>
              <th style="width:37%;">จุดตรวจสอบสำคัญในการคำนวณ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. กำหนดพิกัดและ DOF</td>
              <td class="col-formula">ระบุ Node &amp; DOF (u, v, &theta;)</td>
              <td>แยกองศาอิสระที่เคลื่อนได้ (<span class="math">u<span class="sub">f</span></span>) กับจุดรองรับ (<span class="math">u<span class="sub">s</span> = 0</span>)</td>
            </tr>
            <tr>
              <td class="col-key">2. สร้าง [k] ชิ้นส่วน</td>
              <td class="col-formula">k = (AE/L) &middot; [1, &minus;1 ; &minus;1, 1]</td>
              <td>โครงหมุน 2 มิติที่วางเอียง ต้องแปลงแกนด้วย <span class="math">[T]<span class="sup">T</span>[k][T]</span></td>
            </tr>
            <tr>
              <td class="col-key">3. ประกอบ [K] รวม</td>
              <td class="col-formula">K<span class="sub">ij</span> = &Sigma; k<span class="sub">ij</span> ตามหมายเลข DOF</td>
              <td><strong>[K] ต้องสมมาตร (K<span class="sub">ij</span> = K<span class="sub">ji</span>)</strong> และเส้นทแยงมุมเป็น (+) เสมอ</td>
            </tr>
            <tr>
              <td class="col-key">4. ใส่ Boundary Conditions</td>
              <td class="col-formula">ตัดแถว–หลักที่จุดยึดแน่น (u = 0)</td>
              <td>ได้เมตริกซ์ลดรูป <span class="math">[K<span class="sub">ff</span>]</span> ที่หาผกผัน (Invertible) ได้</td>
            </tr>
            <tr>
              <td class="col-key">5. แก้หา {u} และแรงภายใน</td>
              <td class="col-formula">{u<span class="sub">f</span>} = [K<span class="sub">ff</span>]<span class="sup">&minus;1</span>{F<span class="sub">f</span>}, N = k(u<span class="sub">j</span>&minus;u<span class="sub">i</span>)</td>
              <td>แทน {u} กลับสมการแถวที่ตัดออก จะได้แรงปฏิกิริยา R<span class="sub">1</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างแก้ระบบสปริง 2 ตัว (2-DOF)',
      html: 'สปริงอนุกรมยึดผนังจุด 1 (u<span class="sub">1</span> = 0): k<span class="sub">1</span> = 200 kN/m, k<span class="sub">2</span> = 100 kN/m, แรง F<span class="sub">2</span> = 0, F<span class="sub">3</span> = 10 kN<br/>• ตัดแถว/หลัก 1 ได้: <strong>300u<span class="sub">2</span> &minus; 100u<span class="sub">3</span> = 0</strong> (&rArr; u<span class="sub">3</span> = 3u<span class="sub">2</span>) และ <strong>&minus;100u<span class="sub">2</span> + 100u<span class="sub">3</span> = 10</strong><br/>• แทนค่าได้ 200u<span class="sub">2</span> = 10 &rArr; <strong>u<span class="sub">2</span> = 0.05 ม., u<span class="sub">3</span> = 0.15 ม.</strong> &nbsp;|&nbsp; แรงปฏิกิริยา: R<span class="sub">1</span> = &minus;k<span class="sub">1</span>u<span class="sub">2</span> = <strong>&minus;10 kN</strong> (สมดุลเป๊ะ!)',
    },
  });

  // ============================================================
  // PAGE 84: ผลของการทรุดตัวของจุดรองรับต่อโมเมนต์ดัด
  // ============================================================
  const p84Svg = `
  <svg viewBox="0 0 600 242" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p84-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p84-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p84-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
      </marker>
      <pattern id="p84-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.2"/>
      </pattern>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="234" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- TOP SECTION: Fixed-Fixed Beam Settling by Delta -->
    <rect x="14" y="12" width="572" height="114" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <text x="300" y="28" text-anchor="middle" font-size="10.6" font-weight="700" fill="#0e2240">คานยึดแน่น 2 ปลาย (Fixed–Fixed) ปลายขวาทรุดตัวลง Δ (ไม่มีน้ำหนักบรรทุกภายนอก)</text>

    <!-- Left Fixed Support A -->
    <rect x="74" y="38" width="14" height="54" fill="url(#p84-hatch)" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="88" y1="36" x2="88" y2="94" stroke="#0e2240" stroke-width="2.2"/>
    <text x="64" y="68" text-anchor="end" font-size="10.5" font-weight="700" fill="#0e2240">A</text>

    <!-- Right Fixed Support B (settled down) -->
    <rect x="492" y="66" width="14" height="52" fill="url(#p84-hatch)" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="492" y1="64" x2="492" y2="120" stroke="#0e2240" stroke-width="2.2"/>
    <text x="516" y="96" font-size="10.5" font-weight="700" fill="#0e2240">B′</text>

    <!-- Original horizontal dashed axis -->
    <line x1="88" y1="62" x2="492" y2="62" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5 3"/>

    <!-- S-Shaped Elastic Curve (inflection at midpoint x = 290, y = 78) -->
    <path d="M 88 62 C 210 62, 230 78, 290 78 C 350 78, 370 94, 492 94" fill="none" stroke="#2563eb" stroke-width="3.2"/>
    <!-- Inflection Point dot -->
    <circle cx="290" cy="78" r="4" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>
    <rect x="235" y="42" width="110" height="16" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="290" y="53.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e40af">จุดดัดกลับ (M = 0 ที่ L/2)</text>
    <line x1="290" y1="58" x2="290" y2="72" stroke="#1e40af" stroke-width="1" stroke-dasharray="2 2"/>

    <!-- Settlement Arrow Delta at Right -->
    <line x1="492" y1="44" x2="492" y2="60" stroke="#ea580c" stroke-width="2" marker-end="url(#p84-arr-orange)"/>
    <line x1="498" y1="62" x2="528" y2="62" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="518" y1="62" x2="518" y2="91" stroke="#ea580c" stroke-width="1.7" marker-end="url(#p84-arr-orange)"/>
    <text x="536" y="81" font-size="10.5" font-weight="700" fill="#c2410c">Δ</text>

    <!-- Induced CCW End Moments M = 6EIΔ/L² -->
    <!-- CCW at A -->
    <path d="M 105 45 A 20 20 0 0 0 105 79" fill="none" stroke="#dc2626" stroke-width="2.1" marker-end="url(#p84-arr-red)"/>
    <rect x="116" y="79" width="76" height="17" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="0.9"/>
    <text x="154" y="91" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">M = 6EIΔ/L²</text>
    <!-- CCW at B' -->
    <path d="M 476 76 A 20 20 0 0 0 476 110" fill="none" stroke="#dc2626" stroke-width="2.1" marker-end="url(#p84-arr-red)"/>
    <rect x="382" y="99" width="76" height="17" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="0.9"/>
    <text x="420" y="111" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">M = 6EIΔ/L²</text>

    <!-- Reactions R_A (up) and R_B (down) -->
    <line x1="88" y1="118" x2="88" y2="98" stroke="#059669" stroke-width="2" marker-end="url(#p84-arr-navy)"/>
    <text x="108" y="116" font-size="8.6" font-weight="700" fill="#065f46">RA = 12EIΔ/L³ (ขึ้น)</text>

    <!-- BOTTOM LEFT: SFD -->
    <rect x="14" y="134" width="280" height="96" rx="9" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.2"/>
    <text x="154" y="150" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">แผนภาพแรงเฉือน (SFD — คงที่ตลอดช่วง)</text>
    <rect x="54" y="164" width="200" height="36" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/>
    <line x1="40" y1="200" x2="268" y2="200" stroke="#0e2240" stroke-width="1.4"/>
    <text x="154" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">V = +12EIΔ / L³</text>
    <text x="54" y="214" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">A</text>
    <text x="254" y="214" text-anchor="middle" font-size="8.8" font-weight="700" fill="#475569">B</text>

    <!-- BOTTOM RIGHT: BMD -->
    <rect x="306" y="134" width="280" height="96" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <text x="446" y="150" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">แผนภาพโมเมนต์ดัด (BMD — เส้นตรงตัดศูนย์ที่ L/2)</text>
    <!-- Baseline y = 185 -->
    <line x1="336" y1="185" x2="556" y2="185" stroke="#0e2240" stroke-width="1.4"/>
    <!-- Left negative triangle (-6EIΔ/L² below or above? Standard: + up, - down) -->
    <polygon points="346,185 346,214 446,185" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <!-- Right positive triangle (+6EIΔ/L² above) -->
    <polygon points="446,185 546,156 546,185" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
    <circle cx="446" cy="185" r="3" fill="#0e2240"/>
    <text x="382" y="219" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">−6EIΔ/L² (ดึงบน)</text>
    <text x="506" y="167" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">+6EIΔ/L² (ดึงล่าง)</text>
    <text x="446" y="201" text-anchor="middle" font-size="8.2" font-weight="700" fill="#475569">L/2</text>
  </svg>
  `;

  const p84 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · วิเคราะห์โครงสร้าง',
    badge: 'เจาะลึก',
    title: 'ผลของการทรุดตัวของจุดรองรับต่อโมเมนต์ดัด',
    subtitle: 'Support Settlement Effects — ทำไมฐานรากทรุดต่างระดับถึงทำให้คานต่อเนื่องแตกร้าว แต่คานช่วงเดี่ยวไม่พัง?',
    pageNum: '84',
    bodyHtml: `
      <div class="diagram-box">
        ${p84Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">ประเภทโครงสร้าง</th>
              <th style="width:34%;">โมเมนต์ดัดและแรงเฉือนที่เกิดขึ้น</th>
              <th style="width:38%;">พฤติกรรมทางวิศวกรรม</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. โครงสร้าง Determinate<br/><span style="font-weight:400;font-size:8.2pt;">(คานช่วงเดี่ยว / คานยื่น)</span></td>
              <td class="col-formula" style="color:#059669;">M = 0 , V = 0 (ไม่มีหน่วยแรง!)</td>
              <td>โครงสร้างหมุนตัวตามแบบวัตถุแข็งเกร็ง (Rigid-Body Motion) จึง <strong>ไม่เกิดแรงภายในเพิ่ม</strong></td>
            </tr>
            <tr>
              <td class="col-key">2. คานยึดแน่น 2 ปลาย<br/><span style="font-weight:400;font-size:8.2pt;">(Fixed–Fixed, Indeterminate)</span></td>
              <td class="col-formula">M = 6EI&Delta;/L<span class="sup">2</span> , V = 12EI&Delta;/L<span class="sup">3</span></td>
              <td>ปลายไม่ทรุดเกิด <strong>โมเมนต์ลบ</strong> (ดึงบน), ปลายที่ทรุดเกิด <strong>โมเมนต์บวก</strong> (ดึงล่าง)</td>
            </tr>
            <tr>
              <td class="col-key">3. คานยึดแน่น–พิน<br/><span style="font-weight:400;font-size:8.2pt;">(Fixed–Pin, Indeterminate)</span></td>
              <td class="col-formula">M<span class="sub">A</span> = 3EI&Delta;/L<span class="sup">2</span> , V = 3EI&Delta;/L<span class="sup">3</span></td>
              <td>ปลายพินหมุนอิสระ (M<span class="sub">B</span> = 0) โมเมนต์ที่ปลายยึดแน่นลดลงครึ่งหนึ่งเมื่อเทียบกับ Fixed–Fixed</td>
            </tr>
            <tr>
              <td class="col-key">4. อิทธิพลของความแกร่ง (EI)</td>
              <td class="col-formula">M &prop; (EI / L<span class="sup">2</span>) &middot; &Delta;</td>
              <td>คานยิ่ง <strong>สั้น (L น้อย)</strong> และ <strong>ลึก/แกร่ง (EI สูง)</strong> ยิ่งเกิดโมเมนต์แตกร้าวจากฐานรากทรุดรุนแรง!</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณโมเมนต์จากการทรุดตัว & ข้อสอบหลอกยอดฮิต',
      html: 'คานยึดแน่น 2 ปลาย ช่วง L = 6 ม., ค่า EI = 12,000 ตัน&middot;ม.<span class="sup">2</span>, ปลายขวาทรุดตัวลง &Delta; = 2 ซม. (0.02 ม.)<br/>• โมเมนต์ที่เกิดขึ้นทั้งสองปลาย: <strong>M = (6 &times; 12,000 &times; 0.02) &divide; 6<span class="sup">2</span> = 1,440 &divide; 36 = 40 ตัน&middot;ม.</strong> &nbsp;|&nbsp; แรงเฉือน <strong>V = 2M/L = 13.33 ตัน</strong><br/>• <strong>จุดดักหลอก กว.:</strong> ถ้าโจทย์ให้คานช่วงเดี่ยว (Simply Supported) หรือคานยื่นทรุดตัว ให้ตอบทันทีว่า <strong>เกิดโมเมนต์ = 0</strong>!',
    },
  });

  // ============================================================
  // PAGE 85: การประมาณค่าการโก่งตัวของคานด้วยวิธีพื้นที่โมเมนต์
  // ============================================================
  const p85Svg = `
  <svg viewBox="0 0 600 236" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p85-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p85-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p85-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#2563eb"/>
      </marker>
      <marker id="p85-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#ea580c"/>
      </marker>
      <pattern id="p85-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#64748b" stroke-width="1.2"/>
      </pattern>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="228" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT SIDE (3 aligned diagrams: Beam, M/EI, Elastic Curve) -->
    <!-- Vertical alignment guides x = 86 (A) and x = 356 (B) -->
    <line x1="86" y1="22" x2="86" y2="220" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="356" y1="22" x2="356" y2="220" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>

    <!-- 1. BEAM (y = 42) -->
    <text x="18" y="45" font-size="9" font-weight="700" fill="#0e2240">1. คาน</text>
    <rect x="74" y="24" width="12" height="36" fill="url(#p85-hatch)" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="86" y1="22" x2="86" y2="62" stroke="#0e2240" stroke-width="2.2"/>
    <rect x="86" y="38" width="270" height="8" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.3"/>
    <line x1="356" y1="14" x2="356" y2="34" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p85-arr-red)"/>
    <text x="368" y="27" font-size="10.5" font-weight="700" fill="#dc2626">P</text>
    <text x="94" y="32" font-size="9.5" font-weight="700" fill="#0e2240">A (θA = 0)</text>
    <text x="366" y="46" font-size="9.5" font-weight="700" fill="#0e2240">B</text>

    <!-- 2. M/EI DIAGRAM (y = 84 to 132) -->
    <text x="18" y="106" font-size="9" font-weight="700" fill="#1d4ed8">2. M/EI</text>
    <line x1="86" y1="84" x2="356" y2="84" stroke="#0e2240" stroke-width="1.4"/>
    <polygon points="86,84 86,132 356,84" fill="#dbeafe" stroke="#2563eb" stroke-width="1.7"/>
    <text x="94" y="126" font-size="9" font-weight="700" fill="#1d4ed8">−PL/EI</text>
    <!-- Centroid C at x = 86 + (1/3)*270 = 176 -->
    <circle cx="176" cy="100" r="3.6" fill="#dc2626"/>
    <text x="176" y="94" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">C (จุดศูนย์ถ่วง)</text>
    <!-- x_bar_B from B (356) to C (176) -->
    <line x1="176" y1="138" x2="356" y2="138" stroke="#ea580c" stroke-width="1.3" marker-start="url(#p85-arr-navy)" marker-end="url(#p85-arr-navy)"/>
    <line x1="176" y1="104" x2="176" y2="142" stroke="#ea580c" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="228" y="129" width="74" height="16" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="0.9"/>
    <text x="265" y="140.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">x̄B = (2/3)L</text>

    <!-- 3. ELASTIC CURVE (y = 166 to 216) -->
    <text x="18" y="185" font-size="9" font-weight="700" fill="#065f46">3. โค้ง</text>
    <text x="18" y="197" font-size="9" font-weight="700" fill="#065f46">แอ่นตัว</text>
    <!-- Tangent at A (horizontal) -->
    <line x1="86" y1="166" x2="386" y2="166" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="5 3"/>
    <text x="200" y="161" text-anchor="middle" font-size="8.4" font-weight="700" fill="#2563eb">เส้นสัมผัสที่ A (แนวนอน)</text>
    <!-- Elastic Curve -->
    <path d="M 86 166 C 180 166, 265 180, 356 212" fill="none" stroke="#059669" stroke-width="2.8"/>
    <!-- Tangent at B -->
    <line x1="230" y1="166" x2="386" y2="223" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 2"/>
    <!-- Angle theta_B/A between tangents at x=230 -->
    <path d="M 276 166 A 46 46 0 0 1 273 181" fill="none" stroke="#dc2626" stroke-width="1.6" marker-end="url(#p85-arr-red)"/>
    <text x="292" y="178" font-size="9" font-weight="700" fill="#dc2626">θB/A</text>
    <!-- Deviation t_B/A at B -->
    <line x1="356" y1="166" x2="356" y2="209" stroke="#ea580c" stroke-width="2" marker-end="url(#p85-arr-orange)"/>
    <rect x="362" y="177" width="46" height="24" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="1"/>
    <text x="385" y="188" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">tB/A</text>
    <text x="385" y="198" text-anchor="middle" font-size="7.8" font-weight="700" fill="#065f46">(= ΔB)</text>

    <!-- RIGHT PANEL: Theorem 1 & Theorem 2 Summary Cards -->
    <rect x="418" y="16" width="168" height="96" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
    <rect x="428" y="24" width="148" height="20" rx="5" fill="#1d4ed8"/>
    <text x="502" y="37.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ทฤษฎีบทที่ 1 (ความชัน)</text>
    <text x="502" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">θB/A = Area (M/EI)</text>
    <text x="502" y="79" text-anchor="middle" font-size="8.4" fill="#334155">มุมระหว่างเส้นสัมผัสที่ B</text>
    <text x="502" y="92" text-anchor="middle" font-size="8.4" fill="#334155">กับเส้นสัมผัสที่ A = พื้นที่ M/EI</text>
    <text x="502" y="106" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1d4ed8">คานยื่น: θB = ½·L·(PL/EI) = PL²/2EI</text>

    <rect x="418" y="122" width="168" height="100" rx="9" fill="#fff7ed" stroke="#fdba74" stroke-width="1.2"/>
    <rect x="428" y="130" width="148" height="20" rx="5" fill="#ea580c"/>
    <text x="502" y="143.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ทฤษฎีบทที่ 2 (ระยะโก่ง)</text>
    <text x="502" y="167" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">tB/A = Area &times; x̄B</text>
    <text x="502" y="185" text-anchor="middle" font-size="8.4" fill="#334155">วัดระยะ x̄B จากจุด B เสมอ!</text>
    <text x="502" y="199" text-anchor="middle" font-size="8.4" font-weight="700" fill="#c2410c">ΔB = (PL²/2EI) &times; (2/3)L</text>
    <text x="502" y="214" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">= PL³ / 3EI</text>
  </svg>
  `;

  const p85 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · วิเคราะห์โครงสร้าง',
    badge: 'เจาะลึก',
    title: 'การประมาณค่าการโก่งตัวของคานด้วยวิธีพื้นที่โมเมนต์',
    subtitle: 'Moment-Area Method (ทฤษฎีบทของโมห์ร) — หาความชันและระยะโก่งได้ไวด้วยพื้นที่และเซนทรอยด์ของ M/EI',
    pageNum: '85',
    bodyHtml: `
      <div class="diagram-box">
        ${p85Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">รูปร่างกราฟ M/EI (ฐาน b, สูง h)</th>
              <th style="width:24%;">พื้นที่ (Area)</th>
              <th style="width:24%;">เซนทรอยด์จากด้านสูง</th>
              <th style="width:24%;">เซนทรอยด์จากปลายแหลม</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. สี่เหลี่ยมผืนผ้า (โมเมนต์คงที่)</td>
              <td class="col-formula">b &middot; h</td>
              <td class="col-center"><span class="math">b / 2</span></td>
              <td class="col-center"><span class="math">b / 2</span></td>
            </tr>
            <tr>
              <td class="col-key">2. สามเหลี่ยม (โหลดจุด P, ดีกรี 1)</td>
              <td class="col-formula">(1/2) b h</td>
              <td class="col-center"><span class="math">(1/3) b</span></td>
              <td class="col-center"><span class="math">(2/3) b</span></td>
            </tr>
            <tr>
              <td class="col-key">3. พาราโบลานูน (ครึ่งหนึ่งของ w)</td>
              <td class="col-formula">(2/3) b h</td>
              <td class="col-center"><span class="math">(3/8) b</span></td>
              <td class="col-center"><span class="math">(5/8) b</span></td>
            </tr>
            <tr>
              <td class="col-key">4. พาราโบลาเว้า / สแปนเดรล (ดีกรี 2)</td>
              <td class="col-formula">(1/3) b h</td>
              <td class="col-center"><span class="math">(1/4) b</span></td>
              <td class="col-center"><span class="math">(3/4) b</span></td>
            </tr>
            <tr>
              <td class="col-key">5. โค้งสแปนเดรลดีกรี n ทั่วไป</td>
              <td class="col-formula">[1 / (n+1)] b h</td>
              <td class="col-center"><span class="math">[1 / (n+2)] b</span></td>
              <td class="col-center"><span class="math">[(n+1) / (n+2)] b</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคานยื่นรับโหลดแผ่ w (ใช้สูตรสแปนเดรล 1/3) & ทริคเลือกจุดอ้างอิง',
      html: 'คานยื่นยาว L ยึดแน่นที่ A รับโหลดแผ่ w: กราฟ M/EI เป็นพาราโบลาเว้า (ดีกรี 2) สูง h = wL<span class="sup">2</span>/(2EI) ที่ A<br/>• <strong>มุมหมุนปลายคาน:</strong> &theta;<span class="sub">B</span> = (1/3)L &times; wL<span class="sup">2</span>/(2EI) = <strong>wL<span class="sup">3</span>/(6EI)</strong> &nbsp;|&nbsp; <strong>ระยะโก่งปลายคาน:</strong> &Delta;<span class="sub">B</span> = t<span class="sub">B/A</span> = [wL<span class="sup">3</span>/(6EI)] &times; (3/4)L = <strong>wL<span class="sup">4</span>/(8EI)</strong><br/>• <strong>กฎเหล็ก:</strong> เลือกจุด A ที่มีเส้นสัมผัสแนวนอน (&theta;<span class="sub">A</span> = 0 เช่น ผนังยึดแน่น หรือกึ่งกลางคานสมมาตร) จะได้ &Delta;<span class="sub">B</span> = t<span class="sub">B/A</span> ทันที!',
    },
  });

  // ============================================================
  // PAGE 86: ระยะยึดรั้งและระยะต่อทาบเหล็กเสริมตามมาตรฐาน วสท.
  // ============================================================
  const p86Svg = `
  <svg viewBox="0 0 600 228" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p86-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p86-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#dc2626"/>
      </marker>
      <marker id="p86-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#2563eb"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT & CENTER: Beam-Column Joint + Beam Span -->
    <!-- Column Concrete Outline -->
    <rect x="36" y="16" width="96" height="196" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Beam Concrete Outline -->
    <rect x="132" y="54" width="330" height="110" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Hide shared border line -->
    <line x1="132" y1="56" x2="132" y2="162" stroke="#e2e8f0" stroke-width="2.2"/>
    <!-- Critical section dashed line at column face -->
    <line x1="132" y1="36" x2="132" y2="180" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>
    <text x="132" y="29" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">หน้าตัดวิกฤต (หน้าเสา)</text>

    <!-- Column vertical bars (gray subtle) -->
    <line x1="48" y1="18" x2="48" y2="210" stroke="#64748b" stroke-width="2.4"/>
    <line x1="120" y1="18" x2="120" y2="210" stroke="#64748b" stroke-width="2.4"/>

    <!-- TOP BAR with 90° Standard Hook inside Column + Straight ld into Beam -->
    <path d="M 66 130 L 66 78 Q 66 68 76 68 L 352 68" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>

    <!-- Dimension l_dh (Column face to outer edge of 90° hook) -->
    <line x1="66" y1="45" x2="132" y2="45" stroke="#2563eb" stroke-width="1.3" marker-start="url(#p86-arr-blue)" marker-end="url(#p86-arr-blue)"/>
    <rect x="85" y="36" width="28" height="15" rx="3" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.8"/>
    <text x="99" y="47" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">ldh</text>

    <!-- Dimension 12 db (90° Hook Extension) -->
    <line x1="55" y1="68" x2="55" y2="130" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p86-arr-navy)" marker-end="url(#p86-arr-navy)"/>
    <rect x="14" y="90" width="38" height="16" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="33" y="101.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">12 db</text>
    <text x="84" y="143" font-size="8.2" font-weight="700" fill="#dc2626">งอขอ 90°</text>

    <!-- Dimension l_d (Straight Development Length in beam) -->
    <line x1="134" y1="84" x2="352" y2="84" stroke="#dc2626" stroke-width="1.3" marker-start="url(#p86-arr-red)" marker-end="url(#p86-arr-red)"/>
    <rect x="192" y="76" width="106" height="16" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="0.9"/>
    <text x="245" y="87.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">ระยะยึดรั้งตรง (ld)</text>
    <text x="245" y="104" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">เหล็กบน &gt; 30 ซม. &rArr; คูณตัวประกอบ 1.3</text>

    <!-- BOTTOM BARS with Tension Lap Splice (Class A / Class B) -->
    <line x1="68" y1="149" x2="342" y2="149" stroke="#2563eb" stroke-width="3.4" stroke-linecap="round"/>
    <line x1="230" y1="142" x2="452" y2="142" stroke="#059669" stroke-width="3.4" stroke-linecap="round"/>
    <!-- Tie wire marks -->
    <line x1="242" y1="138" x2="242" y2="153" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="286" y1="138" x2="286" y2="153" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="330" y1="138" x2="330" y2="153" stroke="#0e2240" stroke-width="1.4"/>

    <!-- Lap Splice Dimension -->
    <line x1="230" y1="176" x2="342" y2="176" stroke="#059669" stroke-width="1.4" marker-start="url(#p86-arr-navy)" marker-end="url(#p86-arr-navy)"/>
    <line x1="230" y1="152" x2="230" y2="181" stroke="#059669" stroke-width="1" stroke-dasharray="2 2"/>
    <line x1="342" y1="152" x2="342" y2="181" stroke="#059669" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="200" y="183" width="174" height="28" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/>
    <text x="287" y="195" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">ระยะต่อทาบแรงดึง (Lap Splice)</text>
    <text x="287" y="206.5" text-anchor="middle" font-size="8.2" fill="#065f46">Class A = 1.0 ld  |  Class B = 1.3 ld</text>

    <!-- RIGHT INSET: 180° Standard Hook -->
    <rect x="476" y="18" width="108" height="194" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <rect x="484" y="26" width="92" height="20" rx="5" fill="#0e2240"/>
    <text x="530" y="39.5" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">งอขอมาตรฐาน 180°</text>

    <!-- 180° Hook shape -->
    <path d="M 556 76 L 510 76 A 14 14 0 0 0 510 104 L 538 104" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
    <!-- 4db extension label -->
    <line x1="510" y1="115" x2="538" y2="115" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p86-arr-navy)" marker-end="url(#p86-arr-navy)"/>
    <text x="530" y="130" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">&ge; 4db และ &ge; 6.5 ซม.</text>
    <!-- Inner bend diameter note -->
    <rect x="485" y="144" width="90" height="58" rx="6" fill="#fff7ed" stroke="#fdba74" stroke-width="1"/>
    <text x="530" y="159" text-anchor="middle" font-size="8.5" font-weight="700" fill="#c2410c">เส้นผ่านศูนย์กลางดัด</text>
    <text x="530" y="173" text-anchor="middle" font-size="8.4" fill="#334155">DB10–DB25: <tspan font-weight="700">6db</tspan></text>
    <text x="530" y="186" text-anchor="middle" font-size="8.4" fill="#334155">DB28–DB32: <tspan font-weight="700">8db</tspan></text>
    <text x="530" y="198" text-anchor="middle" font-size="7.8" font-weight="700" fill="#dc2626">(กันคอนกรีตแตกในโค้ง)</text>
  </svg>
  `;

  const p86 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · ออกแบบคอนกรีตและเหล็ก',
    badge: 'เจาะลึก',
    title: 'ระยะยึดรั้งและระยะต่อทาบเหล็กเสริมตามมาตรฐาน วสท.',
    subtitle: 'Development Length (ld) & Lap Splice — ฝังและต่อทาบให้ยาวพอจนเหล็กครากได้เต็มกำลังไม่หลุดถอน',
    pageNum: '86',
    bodyHtml: `
      <div class="diagram-box">
        ${p86Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">รายการ (มาตรฐาน วสท.)</th>
              <th style="width:36%;">สูตรคำนวณ (หน่วย ksc, ซม.)</th>
              <th style="width:37%;">เงื่อนไขและข้อกำหนดเพิ่มเติม</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. ระยะยึดรั้งแรงดึง (l<span class="sub">d</span>)</td>
              <td class="col-formula">l<span class="sub">db</span> = 0.06 A<span class="sub">b</span> f<span class="sub">y</span> / &radic;f<span class="sub">c</span>′</td>
              <td>ไม่น้อยกว่า <span class="math">0.006 d<span class="sub">b</span> f<span class="sub">y</span></span> และต้อง <strong>&ge; 30 ซม.</strong></td>
            </tr>
            <tr>
              <td class="col-key">2. ตัวคูณเหล็กบน (Top Bar)</td>
              <td class="col-formula">คูณตัวประกอบ &alpha; = 1.3</td>
              <td>เมื่อมีคอนกรีตสดหล่ออยู่ใต้เหล็กหนามากกว่า <strong>30 ซม.</strong></td>
            </tr>
            <tr>
              <td class="col-key">3. ระยะยึดรั้งงอขอ (l<span class="sub">dh</span>)</td>
              <td class="col-formula">l<span class="sub">dh</span> = (318 d<span class="sub">b</span> / &radic;f<span class="sub">c</span>′) &middot; (f<span class="sub">y</span>/4,200)</td>
              <td>ไม่น้อยกว่า <span class="math">8d<span class="sub">b</span></span> และ <strong>&ge; 15 ซม.</strong> (ใช้กับแรงดึงเท่านั้น)</td>
            </tr>
            <tr>
              <td class="col-key">4. ระยะยึดรั้งแรงอัด (l<span class="sub">dc</span>)</td>
              <td class="col-formula">l<span class="sub">dc</span> = 0.075 d<span class="sub">b</span> f<span class="sub">y</span> / &radic;f<span class="sub">c</span>′</td>
              <td>ไม่น้อยกว่า <span class="math">0.0044 d<span class="sub">b</span> f<span class="sub">y</span></span> และ <strong>&ge; 20 ซม.</strong> (ห้ามใช้งอขอ!)</td>
            </tr>
            <tr>
              <td class="col-key">5. ระยะต่อทาบแรงดึง (l<span class="sub">s</span>)</td>
              <td class="col-formula">Class A = 1.0 l<span class="sub">d</span> | Class B = 1.3 l<span class="sub">d</span></td>
              <td>Class A ใช้เมื่อใส่ A<span class="sub">s</span> &ge; 2 เท่าที่ต้องการและต่อ &le; 50%; ทั่วไปใช้ Class B</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · จุดออกสอบยอดฮิตเรื่องการต่อทาบและระยะฝังเหล็ก',
      html: '• <strong>ห้ามใช้งอขอ (Hook) ช่วยรับแรงอัดเด็ดขาด!</strong> เพราะแรงอัดปลายเหล็กจะดันคอนกรีตหุ้มกะเทาะ (งอขอใช้ได้เฉพาะแรงดึง)<br/>• <strong>ตำแหน่งต่อทาบปลอดภัย (หลีกเลี่ยงเขตโมเมนต์สูงสุด):</strong> เหล็กล่างให้ต่อทาบใกล้ <strong>หัวเสา</strong>, เหล็กบนให้ต่อทาบ <strong>กลางช่วงคาน</strong> และเยื้องจุดต่อ (Staggered)<br/>• <strong>เหล็กขนาดใหญ่กว่า DB36:</strong> ห้ามต่อทาบแบบวางซ้อน ต้องใช้ข้อต่อเชิงกล (Coupler) หรือการเชื่อมแทน',
    },
  });

  // ============================================================
  // PAGE 87: การออกแบบพื้นท้องเรียบและพื้นสองทางด้วย SDM
  // ============================================================
  const p87Svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p87-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p87-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="224" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT PANEL: Two-Way Slab with Edge Beams (45° Tributary Area) -->
    <rect x="14" y="14" width="278" height="204" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <rect x="24" y="21" width="258" height="20" rx="5" fill="#eff6ff"/>
    <text x="153" y="34.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e40af">1. พื้นสองทางมีคาน (m = S/L &ge; 0.5)</text>

    <!-- Slab Panel Outer Edge Beams (x: 56..250 -> L=194, y: 62..172 -> S=110) -->
    <rect x="52" y="58" width="202" height="118" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="60" y="66" width="186" height="102" fill="#ffffff" stroke="#0e2240" stroke-width="1.2"/>

    <!-- 45° Tributary Polygons (Height S/2 = 51) -->
    <!-- Left Triangle -->
    <polygon points="60,66 111,117 60,168" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
    <!-- Right Triangle -->
    <polygon points="246,66 195,117 246,168" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/>
    <!-- Top Trapezoid -->
    <polygon points="60,66 246,66 195,117 111,117" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
    <!-- Bottom Trapezoid -->
    <polygon points="60,168 246,168 195,117 111,117" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>

    <!-- 45° angle mark & Labels -->
    <text x="77" y="96" font-size="8.2" font-weight="700" fill="#1d4ed8">45°</text>
    <text x="153" y="88" text-anchor="middle" font-size="8.6" font-weight="700" fill="#065f46">คางหมู &rarr; คานด้านยาว</text>
    <text x="153" y="154" text-anchor="middle" font-size="8.6" font-weight="700" fill="#065f46">คางหมู &rarr; คานด้านยาว</text>
    <text x="79" y="121" text-anchor="middle" font-size="8" font-weight="700" fill="#1d4ed8">สามเหลี่ยม</text>
    <text x="227" y="121" text-anchor="middle" font-size="8" font-weight="700" fill="#1d4ed8">สามเหลี่ยม</text>

    <!-- Dimensions S and L -->
    <line x1="36" y1="66" x2="36" y2="168" stroke="#dc2626" stroke-width="1.3" marker-start="url(#p87-arr-red)" marker-end="url(#p87-arr-red)"/>
    <text x="27" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">S</text>
    <line x1="60" y1="186" x2="246" y2="186" stroke="#0e2240" stroke-width="1.3" marker-start="url(#p87-arr-navy)" marker-end="url(#p87-arr-navy)"/>
    <rect x="139" y="178" width="28" height="15" rx="3" fill="#ffffff"/>
    <text x="153" y="189" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">L</text>

    <text x="153" y="209" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">ช่วงสั้น S รับโมเมนต์มากกว่า &rArr; วางเหล็ก S ชั้นนอกสุด</text>

    <!-- RIGHT PANEL: Flat Slab / Flat Plate (Column Strip vs Middle Strip) -->
    <rect x="308" y="14" width="278" height="204" rx="9" fill="#ffffff" stroke="#fed7aa" stroke-width="1.2"/>
    <rect x="318" y="21" width="258" height="20" rx="5" fill="#fff7ed"/>
    <text x="447" y="34.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#c2410c">2. พื้นไร้คาน (Flat Slab / DDM · แถบเสา–แถบกลาง)</text>

    <!-- Slab Panel Grid (x: 344..552, y: 60..176) -->
    <!-- Column Strips (Top & Bottom bands = 0.25 l2 each) -->
    <rect x="344" y="60" width="208" height="30" fill="#dbeafe"/>
    <rect x="344" y="146" width="208" height="30" fill="#dbeafe"/>
    <!-- Middle Strip (Center band = 0.50 l2) -->
    <rect x="344" y="90" width="208" height="56" fill="#fef3c7"/>
    <!-- Panel Border -->
    <rect x="344" y="60" width="208" height="116" fill="none" stroke="#0e2240" stroke-width="1.4"/>
    <!-- Strip Dividers -->
    <line x1="344" y1="90" x2="552" y2="90" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 2"/>
    <line x1="344" y1="146" x2="552" y2="146" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 2"/>

    <!-- 4 Columns + Dashed Drop Panels -->
    <!-- Top-Left Col -->
    <rect x="344" y="60" width="28" height="24" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="3 2"/>
    <rect x="344" y="60" width="12" height="12" fill="#0e2240"/>
    <!-- Top-Right Col -->
    <rect x="524" y="60" width="28" height="24" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="3 2"/>
    <rect x="540" y="60" width="12" height="12" fill="#0e2240"/>
    <!-- Bottom-Left Col -->
    <rect x="344" y="152" width="28" height="24" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="3 2"/>
    <rect x="344" y="164" width="12" height="12" fill="#0e2240"/>
    <!-- Bottom-Right Col -->
    <rect x="524" y="152" width="28" height="24" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1" stroke-dasharray="3 2"/>
    <rect x="540" y="164" width="12" height="12" fill="#0e2240"/>

    <!-- Strip Labels -->
    <text x="448" y="78" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e40af">แถบเสา (Column Strip · 0.25 l₂)</text>
    <text x="448" y="114" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">แถบกลาง (Middle Strip)</text>
    <text x="448" y="128" text-anchor="middle" font-size="8" fill="#78350f">ความกว้างที่เหลือ (~0.50 l₂)</text>
    <text x="448" y="164" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1e40af">แถบเสา (Column Strip · 0.25 l₂)</text>

    <!-- Dimensions l_n and l_2 -->
    <line x1="356" y1="187" x2="540" y2="187" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p87-arr-navy)" marker-end="url(#p87-arr-navy)"/>
    <rect x="424" y="179" width="48" height="15" rx="3" fill="#ffffff"/>
    <text x="448" y="190" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0e2240">lₙ (ช่วงสุทธิ)</text>

    <line x1="330" y1="60" x2="330" y2="176" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p87-arr-navy)" marker-end="url(#p87-arr-navy)"/>
    <text x="321" y="122" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0e2240">l₂</text>

    <text x="447" y="209" text-anchor="middle" font-size="8.4" font-weight="700" fill="#c2410c">เส้นประรอบเสา = แป้นหัวเสา (Drop Panel) ต้านเฉือนทะลุ</text>
  </svg>
  `;

  const p87 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · ออกแบบคอนกรีตและเหล็ก',
    badge: 'เจาะลึก',
    title: 'การออกแบบพื้นท้องเรียบและพื้นสองทางด้วย SDM',
    subtitle: 'Two-Way Slab (วิธีสัมประสิทธิ์ วสท.) vs Flat Plate / Flat Slab (วิธีออกแบบโดยตรง DDM)',
    pageNum: '87',
    bodyHtml: `
      <div class="diagram-box">
        ${p87Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ประเด็นการออกแบบ</th>
              <th style="width:36%;">สูตรและเกณฑ์สำคัญ (SDM)</th>
              <th style="width:37%;">รายละเอียดเชิงปฏิบัติ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. เกณฑ์พื้นสองทาง</td>
              <td class="col-formula">m = S / L &ge; 0.5 (หรือ L/S &le; 2.0)</td>
              <td>ถ่ายแรงลง 4 ด้าน (ถ้า m &lt; 0.5 ออกแบบเป็นพื้นทางเดียว)</td>
            </tr>
            <tr>
              <td class="col-key">2. พื้นสองทางมีคาน (วสท.)</td>
              <td class="col-formula">M = C &middot; w &middot; S<span class="sup">2</span> (วิธีสัมประสิทธิ์)</td>
              <td>เปิดตารางค่า C ตามเงื่อนไขขอบต่อเชื่อม (Case 1–9)</td>
            </tr>
            <tr>
              <td class="col-key">3. พื้นไร้คาน (วิธี DDM)</td>
              <td class="col-formula">M<span class="sub">0</span> = w<span class="sub">u</span> l<span class="sub">2</span> l<span class="sub">n</span><span class="sup">2</span> / 8</td>
              <td>ช่วงในแบ่งเป็น <strong>&minus;M = 0.65 M<span class="sub">0</span></strong> และ <strong>+M = 0.35 M<span class="sub">0</span></strong></td>
            </tr>
            <tr>
              <td class="col-key">4. การแบ่งโมเมนต์ลงแถบ</td>
              <td class="col-formula">Column Strip รับ ~60–75% ของ M</td>
              <td>ที่เหลือลง Middle Strip (แถบเสารับโมเมนต์ลบมากที่สุด)</td>
            </tr>
            <tr>
              <td class="col-key">5. แรงเฉือนทะลุ (Punching)</td>
              <td class="col-formula">V<span class="sub">c</span> = 1.06 &radic;f<span class="sub">c</span>′ &middot; b<span class="sub">0</span> d (ksc)</td>
              <td>หน้าตัดวิกฤตห่างขอบเสา <strong>d/2</strong> รอบเสา; แก้ด้วย <strong>Drop Panel</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · จุดวิบัติอันตรายที่สุดของพื้นไร้คาน & เงื่อนไขใช้ DDM',
      html: '• จุดวิบัติแบบเปราะที่อันตรายที่สุดของ Flat Plate คือ <strong>แรงเฉือนทะลุรอบหัวเสา (Punching Shear)</strong> ที่ระยะ <strong>d/2</strong> รอบขอบเสา — ป้องกันโดยเพิ่มความหนาพื้น ใส่ <strong>Drop Panel</strong> หรือใส่เหล็กต้านเฉือนทะลุ (Shear Studs)<br/>• <strong>เงื่อนไขใช้ Direct Design Method (DDM):</strong> ต้องมีอย่างน้อย <strong>3 ช่วงต่อเนื่อง</strong> ในแต่ละทิศ, อัตราส่วน L/S &le; 2.0, ช่วงติดกันต่างกันไม่เกิน 1/3 และ LL &le; 2 DL',
    },
  });

  // ============================================================
  // PAGE 88: การออกแบบเสารับแรงอัดพร้อมแรงดัด
  // ============================================================
  const p88Svg = `
  <svg viewBox="0 0 600 238" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p88-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="p88-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT/MAIN PANEL: P-M Interaction Diagram -->
    <rect x="14" y="12" width="386" height="214" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <text x="207" y="29" text-anchor="middle" font-size="10.6" font-weight="700" fill="#0e2240">แผนภาพปฏิสัมพันธ์แรงอัด–แรงดัด (P–M Interaction Diagram)</text>

    <!-- Axes: Origin at (66, 200) -->
    <line x1="66" y1="205" x2="66" y2="38" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p88-arr-navy)"/>
    <line x1="60" y1="200" x2="382" y2="200" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p88-arr-navy)"/>
    <text x="54" y="44" text-anchor="end" font-size="10.5" font-weight="700" fill="#0e2240">Pn</text>
    <text x="378" y="216" text-anchor="end" font-size="10.5" font-weight="700" fill="#0e2240">Mn</text>

    <!-- Shaded Zones inside Nominal Curve -->
    <!-- Compression-Controlled Zone (above ray to Balanced Point (280, 128)) -->
    <path d="M 66 56 C 145 58, 240 84, 280 128 L 66 200 Z" fill="#dbeafe" opacity="0.58"/>
    <!-- Tension-Controlled Zone (below ray to Balanced Point) -->
    <path d="M 66 200 L 280 128 C 258 164, 212 188, 174 200 Z" fill="#fee2e2" opacity="0.58"/>

    <!-- Nominal Capacity Curve (Pn, Mn) -->
    <path d="M 66 56 C 145 58, 240 84, 280 128 C 258 164, 212 188, 174 200" fill="none" stroke="#0e2240" stroke-width="2.4"/>

    <!-- Design Capacity Curve (phi Pn, phi Mn) with flat cap 0.80 phi P0 -->
    <path d="M 66 86 L 138 86 C 178 96, 212 114, 224 148 C 212 174, 182 190, 158 200" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>

    <!-- Balanced Ray (Slope = 1 / e_b) -->
    <line x1="66" y1="200" x2="314" y2="117" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="320" y="114" font-size="8.6" font-weight="700" fill="#c2410c">e = eb</text>

    <!-- Key Points -->
    <!-- P0 -->
    <circle cx="66" cy="56" r="4" fill="#0e2240"/>
    <text x="61" y="59" text-anchor="end" font-size="9.5" font-weight="700" fill="#0e2240">P₀</text>
    <text x="74" y="52" font-size="8.2" font-weight="700" fill="#0e2240">อัดล้วน (e = 0)</text>

    <!-- 0.80 phi P0 cap -->
    <circle cx="66" cy="86" r="3.2" fill="#2563eb"/>
    <text x="148" y="81" font-size="8.2" font-weight="700" fill="#1d4ed8">เพดาน 0.80φP₀</text>

    <!-- Balanced Failure Point (Pb, Mb) -->
    <circle cx="280" cy="128" r="5" fill="#ea580c" stroke="#ffffff" stroke-width="1.4"/>
    <rect x="288" y="120" width="104" height="28" rx="5" fill="#fff7ed" stroke="#fdba74" stroke-width="1"/>
    <text x="340" y="132" text-anchor="middle" font-size="8.6" font-weight="700" fill="#c2410c">จุดสมดุล (Mb, Pb)</text>
    <text x="340" y="143.5" text-anchor="middle" font-size="7.8" fill="#7c2d12">εc=0.003 พร้อม εs=εy</text>

    <!-- Pure Bending M0 -->
    <circle cx="174" cy="200" r="4" fill="#dc2626"/>
    <text x="174" y="214" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">M₀ (ดัดล้วน)</text>

    <!-- Safe Load Point (Mu, Pu) -->
    <circle cx="152" cy="134" r="4" fill="#059669" stroke="#ffffff" stroke-width="1.2"/>
    <text x="142" y="131" text-anchor="end" font-size="8.4" font-weight="700" fill="#065f46">(Mu, Pu)</text>

    <!-- Region Callout Labels -->
    <rect x="144" y="96" width="108" height="24" rx="5" fill="rgba(255,255,255,0.88)" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="198" y="106.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e40af">คุมด้วยแรงอัด (e &lt; eb)</text>
    <text x="198" y="117" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1d4ed8">φ = 0.70 (ปลอกเดี่ยว)</text>

    <rect x="234" y="165" width="114" height="24" rx="5" fill="rgba(255,255,255,0.9)" stroke="#fca5a5" stroke-width="0.9"/>
    <text x="291" y="175.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">คุมด้วยแรงดึง (e &gt; eb)</text>
    <text x="291" y="186" text-anchor="middle" font-size="7.8" font-weight="700" fill="#b91c1c">φ = 0.90 (เหล็กครากก่อน)</text>

    <!-- RIGHT PANEL: Eccentric Column Cross-Section -->
    <rect x="412" y="12" width="174" height="214" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="422" y="20" width="154" height="20" rx="5" fill="#0e2240"/>
    <text x="499" y="33.5" text-anchor="middle" font-size="9.4" font-weight="700" fill="#ffffff">ระยะเยื้องศูนย์ e = Mu / Pu</text>

    <!-- Column Elevation top slice -->
    <rect x="454" y="88" width="90" height="72" rx="4" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Stirrup inside -->
    <rect x="464" y="98" width="70" height="52" rx="4" fill="none" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2"/>
    <!-- 6 longitudinal rebars -->
    <circle cx="471" cy="105" r="4" fill="#dc2626"/>
    <circle cx="499" cy="105" r="4" fill="#dc2626"/>
    <circle cx="527" cy="105" r="4" fill="#dc2626"/>
    <circle cx="471" cy="143" r="4" fill="#2563eb"/>
    <circle cx="499" cy="143" r="4" fill="#2563eb"/>
    <circle cx="527" cy="143" r="4" fill="#2563eb"/>

    <!-- Centerline -->
    <line x1="499" y1="54" x2="499" y2="168" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
    <!-- Eccentric Load Pu -->
    <line x1="531" y1="48" x2="531" y2="83" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p88-arr-red)"/>
    <text x="545" y="64" font-size="10.2" font-weight="700" fill="#dc2626">Pu</text>
    <!-- Eccentricity e bracket -->
    <line x1="499" y1="68" x2="531" y2="68" stroke="#0e2240" stroke-width="1.2"/>
    <text x="515" y="63" text-anchor="middle" font-size="9.5" font-style="italic" font-weight="700" fill="#0e2240">e</text>

    <!-- Bottom summary inside right panel -->
    <rect x="422" y="172" width="154" height="44" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/>
    <text x="499" y="186" text-anchor="middle" font-size="8.6" font-weight="700" fill="#065f46">เหล็กยืน ρg = Ast / Ag</text>
    <text x="499" y="199" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0e2240">1% &le; ρg &le; 8%</text>
    <text x="499" y="211" text-anchor="middle" font-size="7.8" fill="#065f46">(เสาสี่เหลี่ยม &ge; 4 เส้น, กลม &ge; 6 เส้น)</text>
  </svg>
  `;

  const p88 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · ออกแบบคอนกรีตและเหล็ก',
    badge: 'เจาะลึก',
    title: 'การออกแบบเสารับแรงอัดพร้อมแรงดัด',
    subtitle: 'P–M Interaction Diagram & Slenderness Check — การวิเคราะห์กำลังเสา คสล. ตามมาตรฐาน วสท.',
    pageNum: '88',
    bodyHtml: `
      <div class="diagram-box">
        ${p88Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ขั้นตอนออกแบบเสา คสล.</th>
              <th style="width:37%;">สูตรและเกณฑ์ (มาตรฐาน วสท.)</th>
              <th style="width:36%;">หมายเหตุที่ออกสอบบ่อย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. กำลังรับแรงอัดล้วน (P<span class="sub">0</span>)</td>
              <td class="col-formula">P<span class="sub">0</span> = 0.85f<span class="sub">c</span>′(A<span class="sub">g</span>&minus;A<span class="sub">st</span>) + f<span class="sub">y</span>A<span class="sub">st</span></td>
              <td>ปลอกเดี่ยวคุมสูงสุด <strong>0.80&phi;P<span class="sub">0</span></strong> (&phi;=0.70); ปลอกเกลียว <strong>0.85&phi;P<span class="sub">0</span></strong> (&phi;=0.75)</td>
            </tr>
            <tr>
              <td class="col-key">2. ระยะเยื้องศูนย์ (e)</td>
              <td class="col-formula">e = M<span class="sub">u</span> / P<span class="sub">u</span></td>
              <td><span class="math">e &lt; e<span class="sub">b</span></span> = คุมแรงอัด (เปราะ), <span class="math">e &gt; e<span class="sub">b</span></span> = คุมแรงดึง (เหนียว)</td>
            </tr>
            <tr>
              <td class="col-key">3. เช็กเสาสั้น (Braced Frame)</td>
              <td class="col-formula">k l<span class="sub">u</span> / r &le; 34 &minus; 12 (M<span class="sub">1</span>/M<span class="sub">2</span>)</td>
              <td>โครงค้ำยัน (ไม่เซ): ไม่เกินเกณฑ์คิดเป็นเสาสั้น ไม่ต้องขยายโมเมนต์</td>
            </tr>
            <tr>
              <td class="col-key">4. เช็กเสาสั้น (Sway Frame)</td>
              <td class="col-formula">k l<span class="sub">u</span> / r &le; 22</td>
              <td>โครงไม่ค้ำยัน (เซได้): เกิน 22 ต้องขยายโมเมนต์ด้วยตัวคูณ <span class="math">&delta;<span class="sub">s</span></span></td>
            </tr>
            <tr>
              <td class="col-key">5. รัศมีไจเรชัน (r)</td>
              <td class="col-formula">เหลี่ยม: r = 0.30h | กลม: r = 0.25D</td>
              <td>ค่าประมาณตาม วสท. ใช้เช็ก <span class="math">kl<span class="sub">u</span>/r</span> ได้ทันทีโดยไม่ต้องหา I</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · อ่านแผนภาพ P–M ให้ขาดก่อนเข้าห้องสอบ กว.',
      html: '• <strong>ช่วงควบคุมด้วยแรงดึง (ใต้จุดสมดุล P<span class="sub">b</span>):</strong> เมื่อแรงอัด P <strong>เพิ่มขึ้น</strong> กำลังรับโมเมนต์ M<span class="sub">n</span> กลับ <strong>เพิ่มขึ้นด้วย!</strong> (เพราะแรงอัดช่วยกดลดแรงดึง)<br/>• <strong>ช่วงควบคุมด้วยแรงอัด (เหนือจุดสมดุล P<span class="sub">b</span>):</strong> ยิ่งแรงอัด P เพิ่มขึ้น กำลังรับโมเมนต์ M<span class="sub">n</span> จะ <strong>ลดลง</strong><br/>• <strong>จุดสมดุล (Balanced Failure: M<span class="sub">b</span>, P<span class="sub">b</span>):</strong> คือจุดที่เสาสามารถต้านทานโมเมนต์ดัด M<span class="sub">n</span> ได้ <strong>สูงที่สุด</strong> ของหน้าตัด!',
    },
  });

  // ============================================================
  // PAGE 89: การออกแบบจุดเชื่อมต่อโครงสร้างเหล็ก
  // ============================================================
  const p89Svg = `
  <svg viewBox="0 0 600 230" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p89-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p89-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="222" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT PANEL: Bolted Lap/Splice Connection -->
    <rect x="14" y="12" width="286" height="206" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <rect x="24" y="20" width="266" height="20" rx="5" fill="#eff6ff"/>
    <text x="157" y="33.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e40af">1. รอยต่อสลักเกลียว (Bolted Lap / Shear &amp; Bearing)</text>

    <!-- Plan View of Overlapped Plates -->
    <rect x="42" y="54" width="144" height="72" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
    <rect x="118" y="54" width="146" height="72" fill="#cbd5e1" fill-opacity="0.72" stroke="#0e2240" stroke-width="1.4"/>
    <!-- Tension arrows T -->
    <line x1="42" y1="90" x2="21" y2="90" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p89-arr-red)"/>
    <text x="27" y="81" font-size="10" font-weight="700" fill="#dc2626">T</text>
    <line x1="264" y1="90" x2="288" y2="90" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p89-arr-red)"/>
    <text x="282" y="81" font-size="10" font-weight="700" fill="#dc2626">T</text>

    <!-- 4 Bolts (2x2) -->
    <circle cx="140" cy="74" r="6.5" fill="#0e2240" stroke="#ffffff" stroke-width="1.2"/>
    <circle cx="168" cy="74" r="6.5" fill="#0e2240" stroke="#ffffff" stroke-width="1.2"/>
    <circle cx="140" cy="106" r="6.5" fill="#0e2240" stroke="#ffffff" stroke-width="1.2"/>
    <circle cx="168" cy="106" r="6.5" fill="#0e2240" stroke="#ffffff" stroke-width="1.2"/>

    <!-- Dimensions s (pitch) and Le (edge distance) -->
    <line x1="140" y1="47" x2="168" y2="47" stroke="#0e2240" stroke-width="1.1" marker-start="url(#p89-arr-navy)" marker-end="url(#p89-arr-navy)"/>
    <text x="154" y="45" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">s</text>
    <line x1="168" y1="135" x2="186" y2="135" stroke="#dc2626" stroke-width="1.1" marker-start="url(#p89-arr-navy)" marker-end="url(#p89-arr-navy)"/>
    <text x="177" y="147" text-anchor="middle" font-size="8.6" font-weight="700" fill="#dc2626">Le</text>
    <text x="86" y="142" text-anchor="middle" font-size="8" fill="#475569">s &ge; 2⅔d (นิยม 3d)</text>
    <text x="234" y="142" text-anchor="middle" font-size="8" fill="#475569">Le &ge; 1.5d</text>

    <!-- Side Section Inset: Single Shear Plane & Bearing -->
    <rect x="28" y="154" width="258" height="54" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Two overlapped plates side view -->
    <rect x="44" y="168" width="128" height="12" fill="#93c5fd" stroke="#1e40af" stroke-width="1.2"/>
    <rect x="116" y="180" width="128" height="12" fill="#94a3b8" stroke="#0e2240" stroke-width="1.2"/>
    <!-- Bolt shank + head + nut -->
    <rect x="139" y="161" width="10" height="38" fill="#0e2240"/>
    <rect x="135" y="161" width="18" height="7" rx="1" fill="#334155"/>
    <rect x="135" y="192" width="18" height="7" rx="1" fill="#334155"/>
    <!-- Shear Plane dashed red line -->
    <line x1="112" y1="180" x2="180" y2="180" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2"/>
    <text x="228" y="172" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">ระนาบเฉือน (Shear Plane)</text>
    <text x="82" y="201" text-anchor="middle" font-size="8" font-weight="700" fill="#1e40af">Bearing ที่ขอบรูแผ่นเหล็ก</text>

    <!-- RIGHT PANEL: Fillet Weld Cross-Section -->
    <rect x="312" y="12" width="274" height="206" rx="9" fill="#ffffff" stroke="#fed7aa" stroke-width="1.2"/>
    <rect x="322" y="20" width="254" height="20" rx="5" fill="#fff7ed"/>
    <text x="449" y="33.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#c2410c">2. หน้าตัดรอยเชื่อมฟิลเล็ต (Fillet Weld)</text>

    <!-- Vertical & Horizontal Steel Plates (T-joint corner) -->
    <rect x="366" y="54" width="26" height="108" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="342" y="162" width="210" height="24" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.5"/>

    <!-- 45° Fillet Weld Triangle (corner at 392,162; leg w = 78 -> (392,84) and (470,162)) -->
    <polygon points="392,162 392,84 470,162" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>

    <!-- Effective Throat Line te = 0.707w from (392,162) to midpoint (431,123) -->
    <line x1="392" y1="162" x2="431" y2="123" stroke="#dc2626" stroke-width="2.4" marker-end="url(#p89-arr-red)"/>
    <!-- Right-angle symbol at midpoint -->
    <path d="M 424 130 L 431 137 L 438 130" fill="none" stroke="#dc2626" stroke-width="1.2"/>

    <!-- Leg Size w vertical -->
    <line x1="354" y1="84" x2="354" y2="162" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p89-arr-navy)" marker-end="url(#p89-arr-navy)"/>
    <text x="344" y="126" text-anchor="middle" font-size="10.5" font-style="italic" font-weight="700" fill="#0e2240">w</text>
    <!-- Leg Size w horizontal -->
    <line x1="392" y1="196" x2="470" y2="196" stroke="#0e2240" stroke-width="1.2" marker-start="url(#p89-arr-navy)" marker-end="url(#p89-arr-navy)"/>
    <text x="431" y="210" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">ขาเชื่อม w</text>

    <!-- Effective Throat Callout Box -->
    <rect x="444" y="64" width="132" height="44" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.1"/>
    <text x="510" y="79" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">ความหนาคอเชื่อม (te)</text>
    <text x="510" y="96" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">te = 0.707 w</text>
    <line x1="444" y1="96" x2="418" y2="132" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3 2"/>

    <text x="516" y="138" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">45° (cos45° = 0.707)</text>
    <text x="516" y="151" text-anchor="middle" font-size="8.2" font-weight="700" fill="#c2410c">วิบัติแรงเฉือนที่คอเชื่อม</text>
  </svg>
  `;

  const p89 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · ออกแบบคอนกรีตและเหล็ก',
    badge: 'เจาะลึก',
    title: 'การออกแบบจุดเชื่อมต่อโครงสร้างเหล็ก',
    subtitle: 'Bolted & Welded Connections (AISC / วสท.) — สลักเกลียวกำลังสูงรับแรงเฉือน–แบกทาน และรอยเชื่อมฟิลเล็ต',
    pageNum: '89',
    bodyHtml: `
      <div class="diagram-box">
        ${p89Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">ประเภทจุดต่อ / รูปแบบวิบัติ</th>
              <th style="width:36%;">สูตรกำลังต้านทาน (AISC)</th>
              <th style="width:37%;">ค่ามาตรฐานและข้อกำหนดสำคัญ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. สลักเกลียวรับแรงเฉือน</td>
              <td class="col-formula">R<span class="sub">n</span> = F<span class="sub">nv</span> A<span class="sub">b</span> &times; m</td>
              <td>Single Shear <span class="math">m=1</span>, Double Shear <span class="math">m=2</span> (A325, A490)</td>
            </tr>
            <tr>
              <td class="col-key">2. แรงแบกทานขอบรู (Bearing)</td>
              <td class="col-formula">R<span class="sub">n</span> = 2.4 d t F<span class="sub">u</span> (ไม่เกิน 1.2L<span class="sub">c</span>tF<span class="sub">u</span>)</td>
              <td>ขึ้นกับความหนาแผ่น <span class="math">t</span> และระยะขอบสุทธิ <span class="math">L<span class="sub">c</span></span> (&phi; = 0.75)</td>
            </tr>
            <tr>
              <td class="col-key">3. การเฉือนฉีกเป็นก้อน</td>
              <td class="col-formula">R<span class="sub">n</span> = 0.6F<span class="sub">u</span>A<span class="sub">nv</span> + U<span class="sub">bs</span>F<span class="sub">u</span>A<span class="sub">nt</span></td>
              <td>Block Shear (ไม่เกิน <span class="math">0.6F<span class="sub">y</span>A<span class="sub">gv</span> + U<span class="sub">bs</span>F<span class="sub">u</span>A<span class="sub">nt</span></span>)</td>
            </tr>
            <tr>
              <td class="col-key">4. รอยเชื่อมฟิลเล็ต (ASD)</td>
              <td class="col-formula">F<span class="sub">w</span> = 0.30 F<span class="sub">EXX</span> , q = F<span class="sub">w</span>(0.707w)</td>
              <td>ลวด <strong>E70XX:</strong> F<span class="sub">w</span> = 21 ksi &approx; <strong>1,470 ksc</strong></td>
            </tr>
            <tr>
              <td class="col-key">5. รอยเชื่อมฟิลเล็ต (LRFD)</td>
              <td class="col-formula">&phi;R<span class="sub">n</span> = 0.75(0.60F<span class="sub">EXX</span>)(0.707wL<span class="sub">w</span>)</td>
              <td>ลวด <strong>E70XX:</strong> &phi;F<span class="sub">nw</span> = 31.5 ksi &approx; <strong>2,215 ksc</strong> บนคอเชื่อม</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคำนวณความยาวรอยเชื่อมฟิลเล็ต (วิธี ASD · ลวด E70XX)',
      html: 'แผ่นเหล็กดึงแรงใช้งาน T = 20 ตัน (20,000 กก.) เชื่อมฟิลเล็ตด้วยลวด <strong>E70XX (F<span class="sub">w</span> = 1,470 ksc)</strong> ขาเชื่อม w = 6 มม. (0.6 ซม.)<br/>1) ความหนาคอเชื่อม: <strong>t<span class="sub">e</span> = 0.707 &times; 0.6 = 0.424 ซม.</strong> &rarr; กำลังต่อความยาว: <strong>q = 1,470 &times; 0.424 = 623.6 กก./ซม.</strong><br/>2) ความยาวเชื่อมรวมที่ต้องการ: <strong>L<span class="sub">w</span> = 20,000 &divide; 623.6 = 32.1 ซม.</strong> &rarr; เชื่อม 2 ข้างสมมาตร ข้างละ <strong>17 ซม.</strong>',
    },
  });

  // ============================================================
  // PAGE 90: ออกแบบชิ้นส่วนเหล็กรับแรงอัดและแรงดัดผสม
  // ============================================================
  const p90Svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p90-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p90-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="p90-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
      </marker>
      <marker id="p90-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="224" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT PANEL: H-Section Beam-Column under P, Mx, My -->
    <rect x="14" y="12" width="256" height="208" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <rect x="24" y="20" width="236" height="20" rx="5" fill="#eff6ff"/>
    <text x="142" y="33.5" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e40af">1. หน้าตัดเหล็ก H รับ P + Mx + My</text>

    <!-- Axes x-x and y-y -->
    <line x1="48" y1="126" x2="236" y2="126" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>
    <line x1="142" y1="54" x2="142" y2="196" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>
    <text x="244" y="129" font-size="9.2" font-weight="700" fill="#475569">x</text>
    <text x="149" y="60" font-size="9.2" font-weight="700" fill="#475569">y</text>

    <!-- Steel Wide-Flange H-Section -->
    <path d="M 96 76 H 188 V 90 H 150 V 162 H 188 V 176 H 96 V 162 H 134 V 90 H 96 Z" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.8"/>

    <!-- Axial Compression P at Centroid (circle with X / dot) -->
    <circle cx="142" cy="126" r="10" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/>
    <text x="142" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">P</text>

    <!-- Strong-Axis Bending Mx (curved red arrow around x-axis) -->
    <path d="M 218 106 A 20 20 0 0 1 218 146" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p90-arr-red)"/>
    <rect x="206" y="150" width="46" height="16" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="229" y="161.5" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Mx (แกนแข็ง)</text>

    <!-- Weak-Axis Bending My (curved orange arrow around y-axis) -->
    <path d="M 122 192 A 22 14 0 0 0 162 192" fill="none" stroke="#ea580c" stroke-width="2.2" marker-end="url(#p90-arr-orange)"/>
    <rect x="28" y="184" width="60" height="16" rx="4" fill="#fff7ed" stroke="#fdba74"/>
    <text x="58" y="195.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#c2410c">My (แกนอ่อน)</text>

    <text x="142" y="212" text-anchor="middle" font-size="8.2" font-weight="600" fill="#475569">ต้องเช็ก Interaction ทั้งแรงอัดและแรงดัด 2 แกน</text>

    <!-- RIGHT PANEL: Second-Order Moment Amplification (P-delta & P-Delta) -->
    <rect x="282" y="12" width="304" height="208" rx="9" fill="#ffffff" stroke="#fed7aa" stroke-width="1.2"/>
    <rect x="292" y="20" width="284" height="20" rx="5" fill="#fff7ed"/>
    <text x="434" y="33.5" text-anchor="middle" font-size="9.6" font-weight="700" fill="#c2410c">2. ผลขยายโมเมนต์อันดับสอง (P–δ และ P–Δ)</text>

    <!-- Sub-panel (a): Non-Sway P-delta (B1) -->
    <text x="358" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">(a) ไม่เซข้าง: P–δ (B₁)</text>
    <!-- Vertical dashed centerline -->
    <line x1="346" y1="74" x2="346" y2="178" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- Bowed column -->
    <path d="M 346 74 Q 382 126 346 178" fill="none" stroke="#2563eb" stroke-width="3"/>
    <!-- Pin supports top & bottom -->
    <polygon points="346,178 339,188 353,188" fill="#0e2240"/>
    <circle cx="346" cy="74" r="3.4" fill="#ffffff" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Axial load P -->
    <line x1="346" y1="56" x2="346" y2="70" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p90-arr-red)"/>
    <text x="358" y="66" font-size="9.5" font-weight="700" fill="#dc2626">Pu</text>
    <!-- Lateral bow delta -->
    <line x1="346" y1="126" x2="362" y2="126" stroke="#ea580c" stroke-width="1.4" marker-end="url(#p90-arr-orange)"/>
    <text x="376" y="130" font-size="9.5" font-weight="700" fill="#c2410c">δ</text>
    <rect x="298" y="192" width="118" height="20" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="357" y="205" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1e40af">Mเพิ่ม = Pu&middot;δ &rarr; คูณ B₁</text>

    <!-- Divider -->
    <line x1="432" y1="48" x2="432" y2="212" stroke="#e2e8f0" stroke-width="1.2"/>

    <!-- Sub-panel (b): Sway P-Delta (B2) -->
    <text x="508" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">(b) เซข้าง: P–Δ (B₂)</text>
    <!-- Original vertical dashed -->
    <line x1="484" y1="74" x2="484" y2="178" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <!-- Swayed column -->
    <path d="M 526 74 C 526 116, 484 138, 484 178" fill="none" stroke="#dc2626" stroke-width="3"/>
    <!-- Fixed base -->
    <line x1="470" y1="178" x2="498" y2="178" stroke="#0e2240" stroke-width="2.2"/>
    <!-- Vertical Pu and Horizontal H at top -->
    <line x1="526" y1="56" x2="526" y2="70" stroke="#dc2626" stroke-width="2.2" marker-end="url(#p90-arr-red)"/>
    <text x="539" y="66" font-size="9.5" font-weight="700" fill="#dc2626">Pu</text>
    <line x1="452" y1="74" x2="478" y2="74" stroke="#0e2240" stroke-width="2" marker-end="url(#p90-arr-navy)"/>
    <text x="458" y="69" font-size="9" font-weight="700" fill="#0e2240">H</text>
    <!-- Drift Delta -->
    <line x1="484" y1="74" x2="522" y2="74" stroke="#ea580c" stroke-width="1.4" marker-end="url(#p90-arr-orange)"/>
    <text x="504" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">Δ</text>
    <rect x="448" y="192" width="124" height="20" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="510" y="205" text-anchor="middle" font-size="8.4" font-weight="700" fill="#dc2626">Mเพิ่ม = Pu&middot;Δ &rarr; คูณ B₂</text>
  </svg>
  `;

  const p90 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · ออกแบบคอนกรีตและเหล็ก',
    badge: 'เจาะลึก',
    title: 'ออกแบบชิ้นส่วนเหล็กรับแรงอัดและแรงดัดผสม',
    subtitle: 'Steel Beam-Column (AISC LRFD / ASD) — สมการปฏิสัมพันธ์และตัวคูณขยายโมเมนต์ P–Δ / P–δ',
    pageNum: '90',
    bodyHtml: `
      <div class="diagram-box">
        ${p90Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">เงื่อนไข / มาตรฐาน AISC</th>
              <th style="width:45%;">สมการปฏิสัมพันธ์ (Interaction Formula)</th>
              <th style="width:28%;">เกณฑ์และตัวคูณลดกำลัง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. LRFD: แรงอัดเด่น<br/><span style="font-weight:400;font-size:8.2pt;">เมื่อ P<span class="sub">u</span> / (&phi;P<span class="sub">n</span>) &ge; 0.2</span></td>
              <td class="col-formula">(P<span class="sub">u</span>/&phi;P<span class="sub">n</span>) + (8/9)[(M<span class="sub">ux</span>/&phi;M<span class="sub">nx</span>) + (M<span class="sub">uy</span>/&phi;M<span class="sub">ny</span>)] &le; 1.0</td>
              <td>ใช้ตัวคูณ <strong>8/9</strong> หน้าพจน์โมเมนต์ (&phi;<span class="sub">c</span>=0.90, &phi;<span class="sub">b</span>=0.90)</td>
            </tr>
            <tr>
              <td class="col-key">2. LRFD: แรงดัดเด่น<br/><span style="font-weight:400;font-size:8.2pt;">เมื่อ P<span class="sub">u</span> / (&phi;P<span class="sub">n</span>) &lt; 0.2</span></td>
              <td class="col-formula">(P<span class="sub">u</span> / 2&phi;P<span class="sub">n</span>) + (M<span class="sub">ux</span>/&phi;M<span class="sub">nx</span>) + (M<span class="sub">uy</span>/&phi;M<span class="sub">ny</span>) &le; 1.0</td>
              <td>ลดน้ำหนักพจน์แรงอัดลงครึ่งหนึ่ง (หาร <strong>2</strong>)</td>
            </tr>
            <tr>
              <td class="col-key">3. ASD: วิธีหน่วยแรงยอมให้<br/><span style="font-weight:400;font-size:8.2pt;">เมื่อ f<span class="sub">a</span> / F<span class="sub">a</span> &gt; 0.15</span></td>
              <td class="col-formula">(f<span class="sub">a</span>/F<span class="sub">a</span>) + [C<span class="sub">mx</span>f<span class="sub">bx</span> / ((1&minus;f<span class="sub">a</span>/F′<span class="sub">ex</span>)F<span class="sub">bx</span>)] + ... &le; 1.0</td>
              <td>ถ้า f<span class="sub">a</span>/F<span class="sub">a</span> &le; 0.15 ตัดตัวขยายออกเป็น f<span class="sub">a</span>/F<span class="sub">a</span> + f<span class="sub">bx</span>/F<span class="sub">bx</span> + f<span class="sub">by</span>/F<span class="sub">by</span> &le; 1</td>
            </tr>
            <tr>
              <td class="col-key">4. ตัวขยายโมเมนต์ B<span class="sub">1</span></td>
              <td class="col-formula">B<span class="sub">1</span> = C<span class="sub">m</span> / (1 &minus; P<span class="sub">u</span>/P<span class="sub">e1</span>) &ge; 1.0</td>
              <td>P<span class="sub">e1</span> = &pi;<span class="sup">2</span>EI/(K<span class="sub">1</span>L)<span class="sup">2</span>; โมเมนต์รวม M<span class="sub">u</span> = B<span class="sub">1</span>M<span class="sub">nt</span> + B<span class="sub">2</span>M<span class="sub">lt</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · 3 จุดหลอกในข้อสอบ กว. เหล็กรับแรงอัดและแรงดัดผสม',
      html: '1) <strong>เช็กอัตราส่วน P<span class="sub">u</span>/(&phi;P<span class="sub">n</span>) ก่อนเลือกสูตรเสมอ!</strong> ถ้า &ge; 0.2 ใช้สูตร <strong>8/9</strong> แต่ถ้า &lt; 0.2 ใช้สูตร <strong>P<span class="sub">u</span>/(2&phi;P<span class="sub">n</span>)</strong><br/>2) ค่า <strong>B<span class="sub">1</span> ต้องไม่น้อยกว่า 1.0 เสมอ</strong> (หากคำนวณได้ 0.85 ให้ปัดใช้ 1.0 เพื่อไม่ให้ลดค่าโมเมนต์)<br/>3) ค่า <strong>C<span class="sub">m</span> = 0.6 &minus; 0.4(M<span class="sub">1</span>/M<span class="sub">2</span>)</strong>: ดัดโค้งทางเดียว (Single Curvature) แทน M<span class="sub">1</span>/M<span class="sub">2</span> เป็น <strong>ลบ (&minus;)</strong> (C<span class="sub">m</span> สูงสุด 1.0); ดัดตัว S (Double Curvature) เป็น <strong>บวก (+)</strong>',
    },
  });

  // ============================================================
  // PAGE 91: คอนกรีตอัดแรงเบื้องต้น
  // ============================================================
  const p91Svg = `
  <svg viewBox="0 0 600 228" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p91-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0e2240">หลักการซ้อนทับหน่วยแรงในคานคอนกรีตอัดแรง (Stress Superposition · อัด − , ดึง +)</text>

    <!-- Neutral Axis Dashed Line across all 5 panels (y = 112) -->
    <line x1="20" y1="112" x2="582" y2="112" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="4 3"/>

    <!-- PANEL 1: Beam Section with Eccentric Tendon -->
    <rect x="28" y="54" width="54" height="116" rx="2" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Tendon dot below NA -->
    <circle cx="55" cy="144" r="5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <line x1="68" y1="112" x2="68" y2="144" stroke="#dc2626" stroke-width="1.2" marker-start="url(#p91-arr-navy)" marker-end="url(#p91-arr-navy)"/>
    <text x="76" y="132" font-size="9.5" font-style="italic" font-weight="700" fill="#dc2626">e</text>
    <text x="55" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">หน้าตัดคาน</text>
    <text x="55" y="184" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">ลวดอัดแรง P</text>

    <!-- PANEL 2: Axial Prestress (-P/A) -->
    <text x="150" y="46" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">1. อัดตามแกน</text>
    <line x1="172" y1="54" x2="172" y2="170" stroke="#0e2240" stroke-width="1.4"/>
    <rect x="130" y="54" width="42" height="116" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="151" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">− P/A</text>
    <text x="151" y="124" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">(อัดทั้งหน้าตัด)</text>
    <text x="151" y="184" text-anchor="middle" font-size="8.2" fill="#475569">−P/A</text>

    <!-- PLUS SIGN 1 -->
    <text x="195" y="116" text-anchor="middle" font-size="16" font-weight="700" fill="#0e2240">+</text>

    <!-- PANEL 3: Eccentric Prestress (±Pe/S) -->
    <text x="260" y="46" text-anchor="middle" font-size="9.2" font-weight="700" fill="#c2410c">2. อัดเยื้องศูนย์</text>
    <line x1="260" y1="54" x2="260" y2="170" stroke="#0e2240" stroke-width="1.4"/>
    <!-- Top Tension (+Pe/S right) -->
    <polygon points="260,54 294,54 260,112" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <!-- Bottom Compression (-Pe/S left) -->
    <polygon points="260,112 226,170 260,170" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <text x="284" y="70" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">+Pe/S</text>
    <text x="236" y="162" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">−Pe/S</text>
    <text x="260" y="184" text-anchor="middle" font-size="8.2" fill="#475569">±Pe/S</text>

    <!-- PLUS SIGN 2 -->
    <text x="316" y="116" text-anchor="middle" font-size="16" font-weight="700" fill="#0e2240">+</text>

    <!-- PANEL 4: External Bending Moment (∓M/S) -->
    <text x="382" y="46" text-anchor="middle" font-size="9.2" font-weight="700" fill="#065f46">3. น้ำหนักบรรทุก M</text>
    <line x1="382" y1="54" x2="382" y2="170" stroke="#0e2240" stroke-width="1.4"/>
    <!-- Top Compression (-M/S left) -->
    <polygon points="382,54 342,54 382,112" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>
    <!-- Bottom Tension (+M/S right) -->
    <polygon points="382,112 422,170 382,170" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="355" y="70" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">−M/S</text>
    <text x="410" y="162" text-anchor="middle" font-size="8.2" font-weight="700" fill="#dc2626">+M/S</text>
    <text x="382" y="184" text-anchor="middle" font-size="8.2" fill="#475569">∓M/S</text>

    <!-- EQUALS SIGN -->
    <text x="446" y="116" text-anchor="middle" font-size="16" font-weight="700" fill="#0e2240">=</text>

    <!-- PANEL 5: Net Compression Stress (All Blue, No Cracks!) -->
    <text x="524" y="46" text-anchor="middle" font-size="9.4" font-weight="700" fill="#0e2240">หน่วยแรงสุทธิ (Net)</text>
    <line x1="560" y1="54" x2="560" y2="170" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Trapezoid fully on compression (left) side -->
    <polygon points="560,54 478,54 532,170 560,170" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
    <text x="518" y="88" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0e2240">อัดทั้งหน้าตัด</text>
    <text x="518" y="102" text-anchor="middle" font-size="8.4" font-weight="700" fill="#065f46">(ไม่แตกร้าว!)</text>
    <text x="506" y="67" text-anchor="middle" font-size="8" font-weight="700" fill="#1e3a8a">fบน &lt; 0</text>
    <text x="530" y="164" text-anchor="middle" font-size="8" font-weight="700" fill="#1e3a8a">fล่าง &le; 0</text>
    <text x="524" y="184" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">หักล้างแรงดึงหมด!</text>

    <!-- Bottom Formula Pill -->
    <rect x="86" y="194" width="428" height="23" rx="11.5" fill="#0e2240"/>
    <text x="300" y="209.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">fบน = −P/A + Pe/S − M/S   |   fล่าง = −P/A − Pe/S + M/S   (อัด − , ดึง +)</text>
  </svg>
  `;

  const p91 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · ออกแบบคอนกรีตและเหล็ก',
    badge: 'เจาะลึก',
    title: 'คอนกรีตอัดแรงเบื้องต้น',
    subtitle: 'Prestressed Concrete — อัดแรงล่วงหน้าเพื่อหักล้างแรงดึง ลดรอยแตกร้าว และทำช่วงพาดได้ยาวกว่า คสล.',
    pageNum: '91',
    bodyHtml: `
      <div class="diagram-box">
        ${p91Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:27%;">หัวข้อสำคัญคอนกรีตอัดแรง</th>
              <th style="width:37%;">รายละเอียด / ลักษณะการทำงาน</th>
              <th style="width:36%;">ตัวอย่างงาน &amp; ค่ามาตรฐาน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. Pre-tensioning<br/><span style="font-weight:400;font-size:8.2pt;">(ดึงลวดก่อนเทคอนกรีต)</span></td>
              <td>ดึงลวดบนแท่นในโรงงาน &rarr; เทคอนกรีต &rarr; ตัดลวดถ่ายแรงผ่าน <strong>แรงยึดเหนี่ยว (Bond)</strong></td>
              <td>แผ่นพื้นสำเร็จรูป (Plank), เสาเข็ม, คานสะพาน I-Girder</td>
            </tr>
            <tr>
              <td class="col-key">2. Post-tensioning<br/><span style="font-weight:400;font-size:8.2pt;">(ดึงลวดหลังเทคอนกรีต)</span></td>
              <td>ฝังท่อปลอก (Duct) &rarr; เทคอนกรีตจนได้กำลัง &rarr; ดึงลวดด้วยแม่แรง &rarr; ยึดด้วย <strong>สมอปลาย (Anchor)</strong></td>
              <td>พื้นไร้คานอาคารสูง (Post-Tension Slab), สะพานช่วงยาว</td>
            </tr>
            <tr>
              <td class="col-key">3. ลวดอัดแรงกำลังสูง</td>
              <td>PC Wire / PC Strand (7 เส้นตีเกลียว) กำลังดึงประลัย <strong>f<span class="sub">pu</span> = 18,600 ksc</strong></td>
              <td>ใช้คู่กับคอนกรีตกำลังสูง (f<span class="sub">c</span>′ &ge; 320–400 ksc)</td>
            </tr>
            <tr>
              <td class="col-key">4. การสูญเสียทันที (Immediate)</td>
              <td><strong>หดตัวยืดหยุ่น (ES)</strong>, <strong>เสียดทานท่อ (FR)</strong>, <strong>สมอรูด (ANC)</strong></td>
              <td>FR และ ANC เกิดเฉพาะระบบ Post-tension เท่านั้น</td>
            </tr>
            <tr>
              <td class="col-key">5. สูญเสียตามเวลา (Time)</td>
              <td><strong>การคืบ (Creep)</strong>, <strong>การหดตัว (Shrinkage)</strong>, <strong>ลวดคลายตัว (Relaxation)</strong></td>
              <td>รวมสูญเสียทั้งหมดมักอยู่ที่ <strong>15%–25%</strong> ของแรงดึงเริ่มต้น</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · 2 ระยะวิกฤตที่ต้องตรวจสอบ & เหตุผลที่ต้องใช้ลวดกำลังสูง',
      html: '• <strong>ระยะถ่ายแรง (Transfer: P<span class="sub">i</span> + น้ำหนักตัวเอง M<span class="sub">D</span>):</strong> ระวัง <strong>ผิวบนแตกร้าวจากแรงดึง</strong> (ลวดล่างดึงคานโก่งขึ้น) และผิวล่างถูกอัดเกิน<br/>• <strong>ระยะใช้งาน (Service: P<span class="sub">e</span> + M<span class="sub">D</span> + M<span class="sub">L</span>):</strong> ระวัง <strong>ผิวล่างแตกร้าวจากแรงดึง</strong> และผิวบนถูกอัดเกิน<br/>• <strong>ทำไมห้ามใช้เหล็ก SD40 ทำคอนกรีตอัดแรง?</strong> เพราะเมื่อหักการสูญเสีย (Creep + Shrinkage) แล้ว แรงอัดในเหล็กธรรมดาจะหายไปเกือบหมด!',
    },
  });

  // ============================================================
  // PAGE 92: รายละเอียดการเสริมเหล็กเพื่อต้านทานแผ่นดินไหว
  // ============================================================
  const p92Svg = `
  <svg viewBox="0 0 600 238" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p92-arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0e2240"/>
      </marker>
      <marker id="p92-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#dc2626"/>
      </marker>
    </defs>

    <!-- Outer Frame -->
    <rect x="4" y="4" width="592" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- LEFT/MAIN PANEL: Seismic Beam-Column Joint Detailing -->
    <rect x="14" y="12" width="388" height="214" rx="9" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <text x="208" y="29" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">จุดต่อเสา–คานต้านแผ่นดินไหว (โครงเหนียวพิเศษ · มยผ. 1301/1302-61)</text>

    <!-- Concrete Column & Beam -->
    <rect x="52" y="38" width="84" height="178" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.5"/>
    <rect x="136" y="84" width="248" height="84" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Hide internal border -->
    <line x1="136" y1="86" x2="136" y2="166" stroke="#e2e8f0" stroke-width="2.2"/>

    <!-- Shaded Plastic Hinge Zone (2h from column face: x = 136..272) -->
    <rect x="136" y="85" width="136" height="82" fill="#ffedd5" opacity="0.72"/>
    <!-- Shaded Joint Core (x = 53..135, y = 85..167) -->
    <rect x="53" y="85" width="82" height="82" fill="#dbeafe" opacity="0.72"/>

    <!-- Column Longitudinal Bars -->
    <line x1="65" y1="40" x2="65" y2="214" stroke="#1e40af" stroke-width="2.8"/>
    <line x1="94" y1="40" x2="94" y2="214" stroke="#1e40af" stroke-width="2.2"/>
    <line x1="123" y1="40" x2="123" y2="214" stroke="#1e40af" stroke-width="2.8"/>

    <!-- Column Hoops (above, INSIDE JOINT CORE, and below) -->
    <line x1="61" y1="48" x2="127" y2="48" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="61" y1="60" x2="127" y2="60" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="61" y1="72" x2="127" y2="72" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Joint Core Transverse Hoops (highlighted blue!) -->
    <line x1="61" y1="98" x2="127" y2="98" stroke="#2563eb" stroke-width="2.1"/>
    <line x1="61" y1="114" x2="127" y2="114" stroke="#2563eb" stroke-width="2.1"/>
    <line x1="61" y1="130" x2="127" y2="130" stroke="#2563eb" stroke-width="2.1"/>
    <line x1="61" y1="146" x2="127" y2="146" stroke="#2563eb" stroke-width="2.1"/>
    <line x1="61" y1="158" x2="127" y2="158" stroke="#2563eb" stroke-width="2.1"/>
    <!-- Below joint -->
    <line x1="61" y1="178" x2="127" y2="178" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="61" y1="190" x2="127" y2="190" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="61" y1="202" x2="127" y2="202" stroke="#0e2240" stroke-width="1.6"/>

    <!-- Beam Top & Bottom Longitudinal Bars anchored into Joint Core -->
    <path d="M 74 134 L 74 102 Q 74 94 82 94 L 380 94" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>
    <path d="M 74 118 L 74 150 Q 74 158 82 158 L 380 158" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>

    <!-- Beam Closed Hoops in Plastic Hinge Zone (closely spaced <= d/4) -->
    <line x1="145" y1="90" x2="145" y2="162" stroke="#ea580c" stroke-width="2"/>
    <line x1="162" y1="90" x2="162" y2="162" stroke="#ea580c" stroke-width="2"/>
    <line x1="179" y1="90" x2="179" y2="162" stroke="#ea580c" stroke-width="2"/>
    <line x1="196" y1="90" x2="196" y2="162" stroke="#ea580c" stroke-width="2"/>
    <line x1="213" y1="90" x2="213" y2="162" stroke="#ea580c" stroke-width="2"/>
    <line x1="230" y1="90" x2="230" y2="162" stroke="#ea580c" stroke-width="2"/>
    <line x1="247" y1="90" x2="247" y2="162" stroke="#ea580c" stroke-width="2"/>
    <line x1="264" y1="90" x2="264" y2="162" stroke="#ea580c" stroke-width="2"/>
    <!-- Wider stirrups outside 2h -->
    <line x1="298" y1="90" x2="298" y2="162" stroke="#475569" stroke-width="1.6"/>
    <line x1="332" y1="90" x2="332" y2="162" stroke="#475569" stroke-width="1.6"/>
    <line x1="366" y1="90" x2="366" y2="162" stroke="#475569" stroke-width="1.6"/>

    <!-- Plastic Hinge Zone Dimension 2h -->
    <line x1="136" y1="68" x2="272" y2="68" stroke="#ea580c" stroke-width="1.4" marker-start="url(#p92-arr-red)" marker-end="url(#p92-arr-red)"/>
    <line x1="272" y1="64" x2="272" y2="85" stroke="#ea580c" stroke-width="1" stroke-dasharray="2 2"/>
    <rect x="148" y="42" width="114" height="22" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="1"/>
    <text x="205" y="52.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#c2410c">เขตจุดหมุนพลาสติก (2h)</text>
    <text x="205" y="62" text-anchor="middle" font-size="7.8" font-weight="700" fill="#dc2626">ปลอกถี่ s &le; d/4 (แรก &le; 5 ซม.)</text>

    <!-- Strong Column - Weak Beam Badge -->
    <rect x="148" y="180" width="234" height="36" rx="6" fill="#0e2240"/>
    <text x="265" y="195" text-anchor="middle" font-size="9.2" font-weight="700" fill="#facc15">หลักเสาแข็ง – คานอ่อน (Strong Column–Weak Beam)</text>
    <text x="265" y="209" text-anchor="middle" font-size="9.4" font-weight="700" fill="#ffffff">&Sigma;Mnc &ge; 1.2 &Sigma;Mnb   (ให้คานครากก่อนเสา!)</text>

    <!-- Joint Core Label -->
    <rect x="18" y="114" width="30" height="26" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
    <text x="33" y="125" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1d4ed8">ปลอก</text>
    <text x="33" y="135" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1d4ed8">จุดต่อ</text>

    <!-- RIGHT PANEL: 135° Seismic Closed Hoop Detail -->
    <rect x="412" y="12" width="174" height="214" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <rect x="422" y="20" width="154" height="20" rx="5" fill="#dc2626"/>
    <text x="499" y="33.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">เหล็กปลอกปิดงอขอ 135°</text>

    <!-- Outer Concrete Square -->
    <rect x="438" y="52" width="122" height="106" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.3"/>
    <!-- Confined Core highlight -->
    <rect x="454" y="68" width="90" height="74" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="2.6"/>

    <!-- 135° Hooks bent into core at top-right corner (544, 68) -->
    <line x1="540" y1="72" x2="516" y2="96" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="536" y1="68" x2="512" y2="92" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/>

    <!-- Corner Longitudinal Bars -->
    <circle cx="462" cy="76" r="5" fill="#0e2240"/>
    <circle cx="536" cy="76" r="5" fill="#0e2240"/>
    <circle cx="462" cy="134" r="5" fill="#0e2240"/>
    <circle cx="536" cy="134" r="5" fill="#0e2240"/>

    <!-- Angle 135° label -->
    <text x="494" y="106" text-anchor="middle" font-size="10.2" font-weight="700" fill="#dc2626">งอ 135°</text>
    <text x="494" y="119" text-anchor="middle" font-size="8.2" font-weight="700" fill="#7f1d1d">เข้าแกนกลาง</text>

    <!-- Hook Extension Spec Box -->
    <rect x="422" y="168" width="154" height="48" rx="6" fill="#fefce8" stroke="#facc15" stroke-width="1.1"/>
    <text x="499" y="182" text-anchor="middle" font-size="8.8" font-weight="700" fill="#854d0e">ปลายงอขอ 135° ต้องยาว:</text>
    <text x="499" y="196" text-anchor="middle" font-size="9.6" font-weight="700" fill="#0e2240">&ge; 6 db และ &ge; 7.5 ซม.</text>
    <text x="499" y="209" text-anchor="middle" font-size="7.8" fill="#713f12">โอบรัดแกนคอนกรีตไม่ให้ระเบิด!</text>
  </svg>
  `;

  const p92 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · ออกแบบคอนกรีตและเหล็ก',
    badge: 'เจาะลึก',
    title: 'รายละเอียดการเสริมเหล็กเพื่อต้านทานแผ่นดินไหว',
    subtitle: 'Ductile Seismic Detailing (มยผ. 1301/1302-61) — สร้างความเหนียวให้โครงสร้างโยกตัวได้โดยไม่พังถล่ม',
    pageNum: '92',
    bodyHtml: `
      <div class="diagram-box">
        ${p92Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">ข้อกำหนด มยผ. 1301/1302-61</th>
              <th style="width:34%;">เกณฑ์การเสริมเหล็ก (โครงเหนียวพิเศษ)</th>
              <th style="width:38%;">เหตุผลเชิงวิศวกรรมแผ่นดินไหว</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. หลักเสาแข็ง–คานอ่อน</td>
              <td class="col-formula">&Sigma;M<span class="sub">nc</span> &ge; 1.2 &Sigma;M<span class="sub">nb</span></td>
              <td>บังคับให้เกิดจุดหมุนพลาสติกที่ปลาย<strong>คาน</strong>ก่อนเสา กันตึกถล่มทั้งชั้น (Soft Story)</td>
            </tr>
            <tr>
              <td class="col-key">2. เขตวิกฤตปลายคาน (2h)</td>
              <td class="col-formula">s &le; d/4 (ปลอกแรก &le; 5 ซม.)</td>
              <td>ใส่ปลอกปิดถี่ตลอดระยะ <strong>2h</strong> จากหน้าเสา (และ &le; 6d<span class="sub">b</span>–8d<span class="sub">b</span>, ไม่เกิน 15–30 ซม.)</td>
            </tr>
            <tr>
              <td class="col-key">3. เหล็กปลอกงอขอ 135°</td>
              <td class="col-formula">งอ 135° ปลายยาว &ge; 6d<span class="sub">b</span> (&ge; 7.5 ซม.)</td>
              <td>ห้ามใช้งอขอ 90° เพราะเมื่อคอนกรีตหุ้มกะเทาะ ปลอกจะอ้าหลุดทันที</td>
            </tr>
            <tr>
              <td class="col-key">4. เหล็กต่อเนื่องในคาน</td>
              <td class="col-formula">หน้าเสา: ล่าง &ge; 50% บน | ตลอดช่วง &ge; 25%</td>
              <td>รองรับการกลับทิศของโมเมนต์ (Moment Reversal) เมื่ออาคารโยกซ้าย–ขวา</td>
            </tr>
            <tr>
              <td class="col-key">5. ปลอกในจุดต่อเสา–คาน</td>
              <td class="col-formula">ใส่เหล็กปลอกเสาต่อเนื่องผ่านจุดต่อ</td>
              <td>ต้านแรงเฉือนจุดต่อที่รุนแรงและกันเหล็กยืนเสาโก่งเดาะ (Buckling)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ · 4 หัวใจการเสริมเหล็กต้านแผ่นดินไหว (มยผ. 1301/1302-61)',
      html: '<strong>1) เสาต้องแข็งกว่าคาน (&Sigma;M<span class="sub">nc</span> &ge; 1.2&Sigma;M<span class="sub">nb</span>)</strong> &nbsp;|&nbsp; <strong>2) เหล็กปลอกทุกวงต้องงอขอ 135°</strong> ฝังเข้าแกนกลาง &ge; 6d<span class="sub">b</span> (และ &ge; 7.5 ซม.)<br/><strong>3) ห้ามต่อทาบเหล็กเสริมในเขตจุดหมุนพลาสติก (2h) และในจุดต่อเสา–คาน</strong> &nbsp;|&nbsp; <strong>4) ต้องใส่เหล็กปลอกต่อเนื่องภายในจุดต่อเสา–คานเสมอ!</strong>',
    },
  });

  return {
    79: p79,
    80: p80,
    81: p81,
    82: p82,
    83: p83,
    84: p84,
    85: p85,
    86: p86,
    87: p87,
    88: p88,
    89: p89,
    90: p90,
    91: p91,
    92: p92,
  };
}
