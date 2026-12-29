import { renderInteriorPage } from '../components/layout.mjs';

export function renderPage29RcBeam() {
  const rcSvg = `
  <svg viewBox="0 0 600 250" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="arr-navy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
      <marker id="arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="242" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- Panel Labels -->
    <text x="105" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e2240">1. หน้าตัดคาน คสล.</text>
    <text x="295" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e2240">2. การกระจายความเครียด (Strain)</text>
    <text x="488" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e2240">3. บล็อกแรงอัด (Whitney)</text>

    <!-- === 1. BEAM CROSS SECTION === -->
    <!-- Outer concrete section -->
    <rect x="52" y="48" width="106" height="162" rx="2" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.8"/>
    <!-- Compression zone highlight (depth c) -->
    <rect x="53" y="49" width="104" height="58" fill="#dbeafe" opacity="0.85"/>
    <!-- Stirrup -->
    <rect x="63" y="58" width="84" height="142" rx="5" fill="none" stroke="#475569" stroke-width="1.6" stroke-dasharray="4 2"/>
    <!-- Top hanger bars -->
    <circle cx="71" cy="66" r="4" fill="#64748b"/>
    <circle cx="139" cy="66" r="4" fill="#64748b"/>
    <!-- Tension main rebars As -->
    <circle cx="72" cy="188" r="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="105" cy="188" r="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <circle cx="138" cy="188" r="6" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2"/>
    <rect x="65" y="160" width="80" height="17" rx="4" fill="rgba(255,255,255,0.88)"/>
    <text x="105" y="172" text-anchor="middle" font-size="9.6" font-weight="700" fill="#dc2626">เหล็กดึง (Aₛ)</text>

    <!-- Dimension b -->
    <line x1="52" y1="224" x2="158" y2="224" stroke="#0e2240" stroke-width="1.2" marker-start="url(#arr-navy)" marker-end="url(#arr-navy)"/>
    <text x="105" y="238" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="700" fill="#0e2240">b</text>

    <!-- Dimension d -->
    <line x1="34" y1="48" x2="34" y2="188" stroke="#0e2240" stroke-width="1.2" marker-start="url(#arr-navy)" marker-end="url(#arr-navy)"/>
    <line x1="28" y1="48" x2="48" y2="48" stroke="#64748b" stroke-width="0.9"/>
    <line x1="28" y1="188" x2="58" y2="188" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3 2"/>
    <text x="23" y="122" text-anchor="middle" font-size="12" font-style="italic" font-weight="700" fill="#0e2240">d</text>

    <!-- Neutral Axis dashed line spanning all panels -->
    <line x1="48" y1="107" x2="560" y2="107" stroke="#64748b" stroke-width="1.1" stroke-dasharray="5 3"/>
    <rect x="163" y="96" width="54" height="18" rx="4" fill="#f8fafc"/>
    <text x="190" y="109" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">แกน N.A.</text>

    <!-- === 2. STRAIN DIAGRAM === -->
    <line x1="295" y1="48" x2="295" y2="210" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Strain triangle: top left compression, bottom right tension -->
    <polygon points="295,48 250,48 295,107" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>
    <polygon points="295,107 356,188 295,188" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
    <text x="248" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">εc = 0.003</text>
    <text x="356" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">εs ≥ εy</text>
    <!-- c dimension -->
    <line x1="230" y1="48" x2="230" y2="107" stroke="#1d4ed8" stroke-width="1.1" marker-start="url(#arr-navy)" marker-end="url(#arr-navy)"/>
    <text x="219" y="82" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="700" fill="#1d4ed8">c</text>

    <!-- === 3. WHITNEY STRESS BLOCK === -->
    <line x1="432" y1="48" x2="432" y2="210" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Stress rectangle depth a = beta1 * c -->
    <rect x="432" y="48" width="76" height="48" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>
    <text x="470" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">0.85 fc′</text>
    <!-- Dimension a -->
    <line x1="418" y1="48" x2="418" y2="96" stroke="#1d4ed8" stroke-width="1.1" marker-start="url(#arr-navy)" marker-end="url(#arr-navy)"/>
    <text x="406" y="76" text-anchor="middle" font-size="11" font-style="italic" font-weight="700" fill="#1d4ed8">a</text>

    <!-- Resultant Compression Force C -->
    <line x1="564" y1="72" x2="514" y2="72" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-c)"/>
    <text x="546" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">C = 0.85fc′ab</text>

    <!-- Resultant Tension Force T -->
    <line x1="432" y1="188" x2="548" y2="188" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arr-t)"/>
    <text x="512" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">T = Aₛfᵧ</text>

    <!-- Lever arm jd = d - a/2 -->
    <line x1="560" y1="72" x2="560" y2="188" stroke="#0e2240" stroke-width="1.3" marker-start="url(#arr-navy)" marker-end="url(#arr-navy)"/>
    <rect x="526" y="118" width="62" height="22" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="557" y="133" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2240">d − a/2</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VI',
    sectionName: 'ออกแบบคอนกรีตและเหล็ก',
    badge: 'ออกแบบ',
    title: 'ออกแบบคานรับแรงดัด',
    subtitle: 'หลักวิธีหน่วยแรงประลัย (SDM · วสท.) — จับสมดุล C = T ให้แม่นก็ทำโจทย์ได้ทุกข้อ',
    pageNum: '29',
    bodyHtml: `
      <div class="diagram-box">
        ${rcSvg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th style="width:27%;">ขั้นตอนออกแบบ (SDM)</th>
              <th style="width:39%;">สูตรหลักที่ต้องใช้</th>
              <th style="width:34%;">เกณฑ์ควบคุม (มาตรฐาน วสท.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. โมเมนต์ประลัย (M<span class="sub">u</span>)</td>
              <td class="col-formula">M<span class="sub">u</span> = 1.4M<span class="sub">D</span> + 1.7M<span class="sub">L</span></td>
              <td>ต้องออกแบบให้ <span class="math">&phi;M<span class="sub">n</span> &ge; M<span class="sub">u</span></span> (&phi; = 0.90)</td>
            </tr>
            <tr>
              <td class="col-key">2. หาความลึกบล็อกแรงอัด</td>
              <td class="col-formula">a = (A<span class="sub">s</span> &times; f<span class="sub">y</span>) &divide; (0.85 f<span class="sub">c</span>′ b)</td>
              <td>มาจากสมดุลแรงอัด–แรงดึง (<span class="math">C = T</span>)</td>
            </tr>
            <tr>
              <td class="col-key">3. กำลังต้านทานแรงดัด</td>
              <td class="col-formula">&phi;M<span class="sub">n</span> = &phi; A<span class="sub">s</span> f<span class="sub">y</span> (d &minus; a/2)</td>
              <td>หน่วยแรง ksc, ซม. &rarr; หาร 10<span class="sup">5</span> ได้ ตัน&middot;ม.</td>
            </tr>
            <tr>
              <td class="col-key">4. เหล็กเสริมขั้นต่ำ</td>
              <td class="col-formula">&rho;<span class="sub">min</span> = 14 &divide; f<span class="sub">y</span> <span style="font-weight:400;font-size:8.8pt;">(ksc)</span></td>
              <td>SD40 &rarr; &rho;<span class="sub">min</span> = 0.0035 (กันวิบัติฉับพลัน)</td>
            </tr>
            <tr>
              <td class="col-key">5. คุมการวิบัติแบบเหนียว</td>
              <td class="col-formula">&rho; &le; 0.75&rho;<span class="sub">b</span></td>
              <td>เหล็กต้องครากก่อนคอนกรีตแตก (เตือนภัยได้)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ค่า &beta;<span class="sub">1</span> ตามกำลังคอนกรีต f<span class="sub">c</span>′</div>
          <p>เมื่อ <span class="math">f<span class="sub">c</span>′ &le; 280 ksc</span> ใช้ <strong>&beta;<span class="sub">1</span> = 0.85</strong> (ถ้าสูงกว่านั้นลดลง 0.05 ทุก 70 ksc แต่ไม่น้อยกว่า 0.65)</p>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">พื้นที่เหล็กข้ออ้อยที่ออกสอบบ่อย</div>
          <p><strong>DB12</strong> = 1.13 ซม.<span class="sup">2</span> &nbsp;|&nbsp; <strong>DB16</strong> = 2.01 ซม.<span class="sup">2</span><br/><strong>DB20</strong> = 3.14 ซม.<span class="sup">2</span> &nbsp;|&nbsp; <strong>DB25</strong> = 4.91 ซม.<span class="sup">2</span></p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · ตัวอย่างคิดจริง (หน่วย ksc)',
      html: 'คาน b = 25 ซม., d = 45 ซม., f<span class="sub">c</span>′ = 240 ksc, SD40 (f<span class="sub">y</span> = 4,000 ksc) ใส่ 3-DB16 (A<span class="sub">s</span> = 6.03 ซม.<span class="sup">2</span>)<br/>ได้ <strong>a = (6.03 &times; 4,000) &divide; (0.85 &times; 240 &times; 25) = 4.73 ซม.</strong> &rarr; <strong>&phi;M<span class="sub">n</span> = 0.90 &times; 6.03 &times; 4,000 &times; (45 &minus; 2.36) &divide; 10<span class="sup">5</span> = 9.25 ตัน&middot;ม.</strong>',
    },
  });
}
