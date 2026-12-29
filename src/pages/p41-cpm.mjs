import { renderInteriorPage } from '../components/layout.mjs';

export function renderPage41Cpm() {
  // Helper to render one AON Activity Node
  function nodeBox({ x, y, code, name, d, es, ef, ls, lf, tf, critical }) {
    const border = critical ? '#dc2626' : '#2563eb';
    const headerBg = critical ? '#fee2e2' : '#dbeafe';
    const titleColor = critical ? '#991b1b' : '#1e40af';
    return `
      <g transform="translate(${x}, ${y})">
        <rect x="0" y="0" width="102" height="64" rx="7" fill="#ffffff" stroke="${border}" stroke-width="${critical ? 2.2 : 1.5}"/>
        <!-- Top row: ES | D | EF -->
        <rect x="1" y="1" width="100" height="19" rx="6" fill="${headerBg}"/>
        <line x1="0" y1="20" x2="102" y2="20" stroke="${border}" stroke-width="1"/>
        <line x1="34" y1="0" x2="34" y2="20" stroke="${border}" stroke-width="0.9"/>
        <line x1="68" y1="0" x2="68" y2="20" stroke="${border}" stroke-width="0.9"/>
        <text x="17" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">${es}</text>
        <text x="51" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="${titleColor}">D=${d}</text>
        <text x="85" y="14" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">${ef}</text>

        <!-- Middle row: Activity Name -->
        <text x="51" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="${titleColor}">${code}: ${name}</text>

        <!-- Bottom row: LS | TF | LF -->
        <line x1="0" y1="44" x2="102" y2="44" stroke="${border}" stroke-width="1"/>
        <line x1="34" y1="44" x2="34" y2="64" stroke="${border}" stroke-width="0.9"/>
        <line x1="68" y1="44" x2="68" y2="64" stroke="${border}" stroke-width="0.9"/>
        <text x="17" y="58" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">${ls}</text>
        <text x="51" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="${critical ? '#dc2626' : '#059669'}">TF=${tf}</text>
        <text x="85" y="58" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">${lf}</text>
      </g>
    `;
  }

  const cpmSvg = `
  <svg viewBox="0 0 600 258" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="cp-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
      </marker>
      <marker id="cp-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="250" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="24" y="25" font-size="11.5" font-weight="700" fill="#0e2240">ตัวอย่างโครงข่าย AON (Activity-on-Node) · ระยะเวลาโครงการ = 15 วัน</text>

    <!-- Critical Path Legend pill -->
    <rect x="408" y="11" width="174" height="20" rx="10" fill="#fee2e2" stroke="#fca5a5"/>
    <text x="495" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">เส้นแดง = สายงานวิกฤต (TF = 0)</text>

    <!-- Arrows -->
    <!-- A -> B (Critical) -->
    <path d="M122 104 L160 72" fill="none" stroke="#dc2626" stroke-width="2.5" marker-end="url(#cp-red)"/>
    <!-- A -> C (Non-critical) -->
    <path d="M122 126 L160 158" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#cp-slate)"/>
    <!-- B -> D (Critical) -->
    <path d="M266 72 L308 104" fill="none" stroke="#dc2626" stroke-width="2.5" marker-end="url(#cp-red)"/>
    <!-- C -> D (Non-critical) -->
    <path d="M266 158 L308 126" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 2" marker-end="url(#cp-slate)"/>
    <!-- D -> E (Critical) -->
    <path d="M414 115 L458 115" fill="none" stroke="#dc2626" stroke-width="2.5" marker-end="url(#cp-red)"/>

    <!-- Nodes -->
    ${nodeBox({ x: 18, y: 83, code: 'A', name: 'ขุดดิน', d: 3, es: 0, ef: 3, ls: 0, lf: 3, tf: 0, critical: true })}
    ${nodeBox({ x: 162, y: 40, code: 'B', name: 'ฐานราก', d: 4, es: 3, ef: 7, ls: 3, lf: 7, tf: 0, critical: true })}
    ${nodeBox({ x: 162, y: 126, code: 'C', name: 'เตรียมแบบ', d: 2, es: 3, ef: 5, ls: 5, lf: 7, tf: 2, critical: false })}
    ${nodeBox({ x: 310, y: 83, code: 'D', name: 'โครงสร้าง', d: 5, es: 7, ef: 12, ls: 7, lf: 12, tf: 0, critical: true })}
    ${nodeBox({ x: 460, y: 83, code: 'E', name: 'สถาปัตย์', d: 3, es: 12, ef: 15, ls: 12, lf: 15, tf: 0, critical: true })}

    <!-- Bottom Legend Key explaining the 6 cells of a node -->
    <rect x="18" y="202" width="564" height="42" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
    <g transform="translate(30, 208)">
      <rect x="0" y="0" width="90" height="30" rx="4" fill="#eff6ff" stroke="#1e40af" stroke-width="1.1"/>
      <line x1="0" y1="15" x2="90" y2="15" stroke="#1e40af" stroke-width="0.8"/>
      <line x1="30" y1="0" x2="30" y2="30" stroke="#1e40af" stroke-width="0.8"/>
      <line x1="60" y1="0" x2="60" y2="30" stroke="#1e40af" stroke-width="0.8"/>
      <text x="15" y="11" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0e2240">ES</text>
      <text x="45" y="11" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">D</text>
      <text x="75" y="11" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0e2240">EF</text>
      <text x="15" y="26" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">LS</text>
      <text x="45" y="26" text-anchor="middle" font-size="8.5" font-weight="700" fill="#059669">TF</text>
      <text x="75" y="26" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">LF</text>
    </g>
    <text x="136" y="220" font-size="9.5" fill="#334155"><tspan font-weight="700" fill="#0e2240">แถวบน (เดินหน้า):</tspan> ES = เริ่มเร็วสุด · D = ระยะเวลา · EF = เสร็จเร็วสุด</text>
    <text x="136" y="236" font-size="9.5" fill="#334155"><tspan font-weight="700" fill="#0e2240">แถวล่าง (ถอยหลัง):</tspan> LS = เริ่มช้าสุด · TF = เวลายืดหยุ่นรวม · LF = เสร็จช้าสุด</text>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'VIII',
    sectionName: 'บริหารงานก่อสร้าง',
    badge: 'บริหารงาน',
    title: 'วางแผนงานด้วย CPM',
    subtitle: 'หาสายงานวิกฤต (Critical Path Method) เพื่อคุมแผนก่อสร้างและรู้ว่างานไหนช้าไม่ได้',
    pageNum: '41',
    bodyHtml: `
      <div class="diagram-box">
        ${cpmSvg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th style="width:27%;">ขั้นตอน / ค่าที่ต้องหา</th>
              <th style="width:37%;">สูตรคำนวณ</th>
              <th style="width:36%;">กฎจุดบรรจบ &amp; การตีความ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">เดินหน้า (Forward Pass)</td>
              <td class="col-formula">EF = ES + D</td>
              <td>เมื่อหลายงานมาบรรจบ เลือก EF <strong>มากที่สุด</strong> เป็น ES ถัดไป</td>
            </tr>
            <tr>
              <td class="col-key">ถอยหลัง (Backward Pass)</td>
              <td class="col-formula">LS = LF &minus; D</td>
              <td>เมื่อแตกไปหลายงาน เลือก LS <strong>น้อยที่สุด</strong> เป็น LF งานก่อน</td>
            </tr>
            <tr>
              <td class="col-key">Total Float (TF)</td>
              <td class="col-formula">TF = LS &minus; ES = LF &minus; EF</td>
              <td>เวลาที่งานนี้ช้าได้โดย <strong>ไม่กระทบวันจบโครงการ</strong></td>
            </tr>
            <tr>
              <td class="col-key">Free Float (FF)</td>
              <td class="col-formula">FF = ES<span class="sub">ถัดไป(min)</span> &minus; EF<span class="sub">งานนี้</span></td>
              <td>เวลาที่ช้าได้โดย <strong>ไม่กระทบ ES ของงานถัดไป</strong></td>
            </tr>
            <tr>
              <td class="col-key">สายงานวิกฤต (CP)</td>
              <td class="col-formula">TF = 0 <span style="font-weight:400;font-size:9pt;">(ตลอดเส้นทาง)</span></td>
              <td>เส้นทางยาวสุดของโครงการ — ช้า 1 วัน โครงการช้า 1 วัน</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ · จุดออกสอบบ่อยเรื่อง CPM',
      html: 'หากต้องการ <strong>เร่งรัดโครงการ (Crashing)</strong> ให้เสร็จเร็วกว่า 15 วัน ต้องลดเวลากิจกรรมบนสายงานวิกฤต <strong>A &rarr; B &rarr; D &rarr; E</strong> เท่านั้น การเร่งงาน C (ที่มี TF = 2 วัน) จะไม่ช่วยให้โครงการจบเร็วขึ้นเลย และอาจทำให้สายงานอื่นกลายเป็นสายวิกฤตแทนได้',
    },
  });
}
