import { renderInteriorPage } from '../components/layout.mjs';

export function renderPage12Fbd() {
  const fbdSvg = `
  <svg viewBox="0 0 600 285" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
      <marker id="arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155"/>
      </marker>
    </defs>

    <!-- Background whiteboard card -->
    <rect x="6" y="6" width="588" height="273" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

    <!-- Top title strip inside diagram -->
    <text x="300" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#0e2240">ตัวอย่าง: แปลงคานจริงเป็นแผนภาพวัตถุอิสระ (Free Body Diagram)</text>

    <!-- === LEFT: REAL STRUCTURE === -->
    <rect x="22" y="44" width="246" height="140" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="145" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">1. โครงสร้างจริง (ก่อนตัดแยก)</text>

    <!-- UDL w on left half -->
    <line x1="56" y1="90" x2="148" y2="90" stroke="#dc2626" stroke-width="1.6"/>
    <text x="102" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">w (kN/ม.)</text>
    <g stroke="#dc2626" stroke-width="1.4" marker-end="url(#arr-red)">
      <line x1="60" y1="90" x2="60" y2="112"/>
      <line x1="82" y1="90" x2="82" y2="112"/>
      <line x1="104" y1="90" x2="104" y2="112"/>
      <line x1="126" y1="90" x2="126" y2="112"/>
      <line x1="146" y1="90" x2="146" y2="112"/>
    </g>
    <!-- Point load P on right -->
    <line x1="196" y1="78" x2="196" y2="112" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
    <text x="205" y="88" font-size="11.5" font-weight="700" fill="#dc2626">P</text>

    <!-- Beam bar -->
    <rect x="52" y="116" width="186" height="11" rx="2" fill="#93c5fd" stroke="#0e2240" stroke-width="1.5"/>
    <!-- Pin support A -->
    <polygon points="58,127 48,144 68,144" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.4"/>
    <line x1="43" y1="144" x2="73" y2="144" stroke="#0e2240" stroke-width="1.8"/>
    <text x="58" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">A (Pin)</text>
    <!-- Roller support B -->
    <polygon points="232,127 223,140 241,140" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.4"/>
    <circle cx="227" cy="143" r="2.8" fill="#fff" stroke="#0e2240" stroke-width="1.2"/>
    <circle cx="237" cy="143" r="2.8" fill="#fff" stroke="#0e2240" stroke-width="1.2"/>
    <line x1="218" y1="146" x2="246" y2="146" stroke="#0e2240" stroke-width="1.8"/>
    <text x="232" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#0e2240">B (Roller)</text>

    <!-- Center transformation arrow -->
    <path d="M275 114 H303" stroke="#0e2240" stroke-width="2.6" marker-end="url(#arr-dark)"/>
    <text x="290" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">ตัดแยก</text>

    <!-- === RIGHT: FBD === -->
    <rect x="314" y="44" width="264" height="140" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.6"/>
    <text x="446" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">2. แผนภาพวัตถุอิสระ (FBD)</text>

    <!-- Equivalent Resultant W = wL1 -->
    <rect x="366" y="96" width="90" height="18" fill="#fee2e2" stroke="#fca5a5" stroke-dasharray="3 2" stroke-width="1"/>
    <line x1="411" y1="77" x2="411" y2="112" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>
    <text x="411" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">W = w &times; a</text>

    <!-- Point load P -->
    <line x1="504" y1="78" x2="504" y2="112" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-red)"/>
    <text x="513" y="88" font-size="11.5" font-weight="700" fill="#dc2626">P</text>

    <!-- Isolated Beam Bar -->
    <rect x="360" y="116" width="188" height="11" rx="2" fill="#93c5fd" stroke="#0e2240" stroke-width="1.5"/>

    <!-- Reaction Ax (horizontal) -->
    <line x1="326" y1="121.5" x2="356" y2="121.5" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-blue)"/>
    <text x="336" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Aₓ</text>

    <!-- Reaction Ay (vertical) -->
    <line x1="366" y1="164" x2="366" y2="131" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-blue)"/>
    <text x="382" y="160" font-size="11" font-weight="700" fill="#2563eb">Aᵧ</text>

    <!-- Reaction By (vertical) -->
    <line x1="542" y1="164" x2="542" y2="131" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-blue)"/>
    <text x="556" y="160" font-size="11" font-weight="700" fill="#2563eb">Bᵧ</text>

    <!-- Legend strip at bottom of SVG -->
    <rect x="22" y="196" width="556" height="72" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <text x="38" y="214" font-size="10.5" font-weight="700" fill="#0e2240">แรงปฏิกิริยาตามชนิดจุดรองรับที่ข้อสอบออกบ่อย:</text>

    <!-- Mini 1: Roller -->
    <g transform="translate(36, 224)">
      <circle cx="16" cy="20" r="6" fill="#dbeafe" stroke="#0e2240" stroke-width="1.3"/>
      <line x1="4" y1="26" x2="28" y2="26" stroke="#0e2240" stroke-width="1.5"/>
      <line x1="16" y1="38" x2="16" y2="28" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-blue)"/>
      <text x="36" y="18" font-size="10.5" font-weight="700" fill="#0e2240">Roller (ลูกกลิ้ง)</text>
      <text x="36" y="33" font-size="9.5" fill="#475569">1 แรงตั้งฉากผิว (Rᵧ)</text>
    </g>

    <!-- Mini 2: Pin -->
    <g transform="translate(215, 224)">
      <polygon points="16,12 7,26 25,26" fill="#dbeafe" stroke="#0e2240" stroke-width="1.3"/>
      <line x1="3" y1="26" x2="29" y2="26" stroke="#0e2240" stroke-width="1.5"/>
      <line x1="16" y1="38" x2="16" y2="28" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-blue)"/>
      <line x1="-2" y1="19" x2="9" y2="19" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-blue)"/>
      <text x="36" y="18" font-size="10.5" font-weight="700" fill="#0e2240">Pin / Hinge (บานพับ)</text>
      <text x="36" y="33" font-size="9.5" fill="#475569">2 แรง (Rₓ, Rᵧ) · M = 0</text>
    </g>

    <!-- Mini 3: Fixed -->
    <g transform="translate(404, 224)">
      <rect x="6" y="8" width="8" height="26" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
      <line x1="14" y1="21" x2="32" y2="21" stroke="#0e2240" stroke-width="3"/>
      <path d="M20 12 A 9 9 0 0 1 20 30" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#arr-blue)"/>
      <text x="40" y="18" font-size="10.5" font-weight="700" fill="#0e2240">Fixed (ยึดแน่น)</text>
      <text x="40" y="33" font-size="9.5" fill="#475569">2 แรง + 1 โมเมนต์ (Rₓ, Rᵧ, M)</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'III',
    sectionName: 'กลศาสตร์วิศวกรรม',
    badge: 'กลศาสตร์',
    title: 'แผนภาพวัตถุอิสระ',
    subtitle: 'จุดเริ่มต้นของทุกโจทย์กลศาสตร์และวิเคราะห์โครงสร้าง วาดครบแล้วสมการจะออกเอง',
    pageNum: '12',
    bodyHtml: `
      <div class="step-flow">
        <div class="step-card blue">
          <div class="step-num">1</div>
          <div class="step-text">แยกวัตถุที่สนใจ<br/>ออกจากจุดรองรับ</div>
        </div>
        <div class="step-arrow">&rarr;</div>
        <div class="step-card orange">
          <div class="step-num">2</div>
          <div class="step-text">ใส่แรงภายนอกทั้งหมด<br/>และน้ำหนักตัวมันเอง</div>
        </div>
        <div class="step-arrow">&rarr;</div>
        <div class="step-card green">
          <div class="step-num">3</div>
          <div class="step-text">ใส่แรงปฏิกิริยาที่ถูกตัด<br/>พร้อมระบุระยะให้ครบ</div>
        </div>
      </div>

      <div class="diagram-box">
        ${fbdSvg}
      </div>

      <div class="highlight-banner">
        สมการสมดุล 2 มิติมี 3 สมการ: &nbsp; ΣFₓ = 0 &nbsp;|&nbsp; ΣFᵧ = 0 &nbsp;|&nbsp; ΣM = 0 &nbsp; (เลือกจุดหมุนที่ตัดตัวแปรได้มากที่สุด)
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">การรวมน้ำหนักแผ่เป็นแรงลัพธ์</div>
          <ul>
            <li><strong>สี่เหลี่ยม (w คงที่):</strong> แรงลัพธ์ = <span class="math">w &times; L</span> ลงที่กึ่งกลาง (<span class="math">L/2</span>)</li>
            <li><strong>สามเหลี่ยม (0 ถึง w):</strong> แรงลัพธ์ = <span class="math">&frac12;wL</span> ลงที่ <span class="math">L/3</span> จากฐานสูง</li>
          </ul>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">เทคนิคไม่ให้พลาดในห้องสอบ</div>
          <ul>
            <li>อย่าลืมแรงตามแนวแกนเมื่อเจอแรงเอียง ต้องแตก <span class="math">cos&thinsp;&theta;</span> และ <span class="math">sin&thinsp;&theta;</span></li>
            <li>หากมี <strong>Internal Hinge</strong> ให้แยกชิ้นส่วนแล้วใช้ <span class="math">&Sigma;M<span class="sub">hinge</span> = 0</span></li>
          </ul>
        </div>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎเครื่องหมายที่ต้องจำ',
      html: 'หากไม่แน่ใจทิศทางของแรงปฏิกิริยา ให้ <strong>สมมติทิศทางไว้ก่อน</strong> แล้วตั้งสมการตามปกติ — เมื่อคำนวณออกมาได้ค่า <strong>ติดลบ (−)</strong> แปลว่าแรงจริงมีขนาดเท่าเดิมแต่ชี้ <strong>ทิศทางตรงข้าม</strong> กับที่สมมติไว้',
    },
  });
}
