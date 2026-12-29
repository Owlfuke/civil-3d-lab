import { renderInteriorPage } from '../components/layout.mjs';

export function renderPage19BeamFormulas() {
  const beamsSvg = `
  <svg viewBox="0 0 540 318" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="ld" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
      </marker>
      <marker id="dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#475569"/>
      </marker>
      <pattern id="wall-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="7" height="7" fill="#e7d6c1"/>
        <line x1="0" y1="0" x2="0" y2="7" stroke="#927556" stroke-width="1.5"/>
      </pattern>
    </defs>

    <!-- ===== CASE 1: Simply Supported + UDL w ===== -->
    <g transform="translate(0, 4)">
      <text x="270" y="10" text-anchor="middle" font-size="12" font-style="italic" font-weight="600" fill="#0e2240">w</text>
      <line x1="120" y1="15" x2="420" y2="15" stroke="#1e293b" stroke-width="1.3"/>
      <g stroke="#1e293b" stroke-width="1.15" marker-end="url(#ld)">
        <line x1="126" y1="15" x2="126" y2="27"/><line x1="152" y1="15" x2="152" y2="27"/>
        <line x1="178" y1="15" x2="178" y2="27"/><line x1="204" y1="15" x2="204" y2="27"/>
        <line x1="230" y1="15" x2="230" y2="27"/><line x1="256" y1="15" x2="256" y2="27"/>
        <line x1="284" y1="15" x2="284" y2="27"/><line x1="310" y1="15" x2="310" y2="27"/>
        <line x1="336" y1="15" x2="336" y2="27"/><line x1="362" y1="15" x2="362" y2="27"/>
        <line x1="388" y1="15" x2="388" y2="27"/><line x1="414" y1="15" x2="414" y2="27"/>
      </g>
      <rect x="114" y="29" width="312" height="8" rx="1" fill="#9fb9d3" stroke="#0e2240" stroke-width="1.3"/>
      <!-- Pin left -->
      <polygon points="122,37 115,47 129,47" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
      <line x1="108" y1="47" x2="136" y2="47" stroke="#855a36" stroke-width="2.2"/>
      <!-- Roller right -->
      <polygon points="418,37 411,44 425,44" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
      <circle cx="414" cy="46.2" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
      <circle cx="422" cy="46.2" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
      <line x1="404" y1="48.5" x2="432" y2="48.5" stroke="#855a36" stroke-width="2.2"/>
      <!-- Dimension L -->
      <line x1="122" y1="53" x2="256" y2="53" stroke="#475569" stroke-width="1" marker-start="url(#dim)"/>
      <line x1="284" y1="53" x2="418" y2="53" stroke="#475569" stroke-width="1" marker-end="url(#dim)"/>
      <text x="270" y="56.5" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="600" fill="#0e2240">L</text>
    </g>

    <!-- ===== CASE 2: Simply Supported + Center Point Load P ===== -->
    <g transform="translate(0, 68)">
      <line x1="270" y1="4" x2="270" y2="25" stroke="#0e2240" stroke-width="1.9" marker-end="url(#ld)"/>
      <text x="281" y="15" font-size="12" font-style="italic" font-weight="700" fill="#0e2240">P</text>
      <rect x="114" y="28" width="312" height="8" rx="1" fill="#9fb9d3" stroke="#0e2240" stroke-width="1.3"/>
      <polygon points="122,36 115,46 129,46" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
      <line x1="108" y1="46" x2="136" y2="46" stroke="#855a36" stroke-width="2.2"/>
      <polygon points="418,36 411,43 425,43" fill="#cbd5e1" stroke="#0e2240" stroke-width="1.2"/>
      <circle cx="414" cy="45.2" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
      <circle cx="422" cy="45.2" r="2" fill="#fff" stroke="#0e2240" stroke-width="1"/>
      <line x1="404" y1="47.5" x2="432" y2="47.5" stroke="#855a36" stroke-width="2.2"/>
      <line x1="122" y1="52" x2="256" y2="52" stroke="#475569" stroke-width="1" marker-start="url(#dim)"/>
      <line x1="284" y1="52" x2="418" y2="52" stroke="#475569" stroke-width="1" marker-end="url(#dim)"/>
      <text x="270" y="55.5" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="600" fill="#0e2240">L</text>
    </g>

    <!-- ===== CASE 3: Cantilever + UDL w ===== -->
    <g transform="translate(0, 130)">
      <rect x="104" y="6" width="16" height="44" fill="url(#wall-hatch)"/>
      <line x1="120" y1="6" x2="120" y2="50" stroke="#0e2240" stroke-width="1.6"/>
      <text x="270" y="10" text-anchor="middle" font-size="12" font-style="italic" font-weight="600" fill="#0e2240">w</text>
      <line x1="120" y1="15" x2="420" y2="15" stroke="#1e293b" stroke-width="1.3"/>
      <g stroke="#1e293b" stroke-width="1.15" marker-end="url(#ld)">
        <line x1="130" y1="15" x2="130" y2="27"/><line x1="156" y1="15" x2="156" y2="27"/>
        <line x1="182" y1="15" x2="182" y2="27"/><line x1="208" y1="15" x2="208" y2="27"/>
        <line x1="234" y1="15" x2="234" y2="27"/><line x1="260" y1="15" x2="260" y2="27"/>
        <line x1="286" y1="15" x2="286" y2="27"/><line x1="312" y1="15" x2="312" y2="27"/>
        <line x1="338" y1="15" x2="338" y2="27"/><line x1="364" y1="15" x2="364" y2="27"/>
        <line x1="390" y1="15" x2="390" y2="27"/><line x1="416" y1="15" x2="416" y2="27"/>
      </g>
      <rect x="120" y="29" width="300" height="8" rx="1" fill="#9fb9d3" stroke="#0e2240" stroke-width="1.3"/>
      <line x1="120" y1="49" x2="256" y2="49" stroke="#475569" stroke-width="1" marker-start="url(#dim)"/>
      <line x1="284" y1="49" x2="420" y2="49" stroke="#475569" stroke-width="1" marker-end="url(#dim)"/>
      <line x1="420" y1="42" x2="420" y2="54" stroke="#475569" stroke-width="0.9"/>
      <text x="270" y="52.5" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="600" fill="#0e2240">L</text>
    </g>

    <!-- ===== CASE 4: Cantilever + Tip Point Load P ===== -->
    <g transform="translate(0, 192)">
      <rect x="104" y="6" width="16" height="44" fill="url(#wall-hatch)"/>
      <line x1="120" y1="6" x2="120" y2="50" stroke="#0e2240" stroke-width="1.6"/>
      <line x1="418" y1="4" x2="418" y2="26" stroke="#0e2240" stroke-width="1.9" marker-end="url(#ld)"/>
      <text x="428" y="16" font-size="12" font-style="italic" font-weight="700" fill="#0e2240">P</text>
      <rect x="120" y="28" width="300" height="8" rx="1" fill="#9fb9d3" stroke="#0e2240" stroke-width="1.3"/>
      <line x1="120" y1="48" x2="256" y2="48" stroke="#475569" stroke-width="1" marker-start="url(#dim)"/>
      <line x1="284" y1="48" x2="420" y2="48" stroke="#475569" stroke-width="1" marker-end="url(#dim)"/>
      <line x1="420" y1="41" x2="420" y2="53" stroke="#475569" stroke-width="0.9"/>
      <text x="270" y="51.5" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="600" fill="#0e2240">L</text>
    </g>

    <!-- ===== CASE 5: Fixed-Fixed + UDL w ===== -->
    <g transform="translate(0, 254)">
      <rect x="104" y="6" width="16" height="44" fill="url(#wall-hatch)"/>
      <line x1="120" y1="6" x2="120" y2="50" stroke="#0e2240" stroke-width="1.6"/>
      <rect x="420" y="6" width="16" height="44" fill="url(#wall-hatch)"/>
      <line x1="420" y1="6" x2="420" y2="50" stroke="#0e2240" stroke-width="1.6"/>
      <text x="270" y="10" text-anchor="middle" font-size="12" font-style="italic" font-weight="600" fill="#0e2240">w</text>
      <line x1="120" y1="15" x2="420" y2="15" stroke="#1e293b" stroke-width="1.3"/>
      <g stroke="#1e293b" stroke-width="1.15" marker-end="url(#ld)">
        <line x1="130" y1="15" x2="130" y2="27"/><line x1="156" y1="15" x2="156" y2="27"/>
        <line x1="182" y1="15" x2="182" y2="27"/><line x1="208" y1="15" x2="208" y2="27"/>
        <line x1="234" y1="15" x2="234" y2="27"/><line x1="260" y1="15" x2="260" y2="27"/>
        <line x1="286" y1="15" x2="286" y2="27"/><line x1="312" y1="15" x2="312" y2="27"/>
        <line x1="338" y1="15" x2="338" y2="27"/><line x1="364" y1="15" x2="364" y2="27"/>
        <line x1="390" y1="15" x2="390" y2="27"/><line x1="410" y1="15" x2="410" y2="27"/>
      </g>
      <rect x="120" y="29" width="300" height="8" rx="1" fill="#9fb9d3" stroke="#0e2240" stroke-width="1.3"/>
      <line x1="120" y1="49" x2="256" y2="49" stroke="#475569" stroke-width="1" marker-start="url(#dim)"/>
      <line x1="284" y1="49" x2="420" y2="49" stroke="#475569" stroke-width="1" marker-end="url(#dim)"/>
      <text x="270" y="52.5" text-anchor="middle" font-size="11.5" font-style="italic" font-weight="600" fill="#0e2240">L</text>
    </g>
  </svg>
  `;

  return renderInteriorPage({
    sectionRoman: 'IV',
    sectionName: 'กำลังวัสดุ',
    badge: 'กำลังวัสดุ',
    title: 'สูตรโมเมนต์และการแอ่นตัวที่ต้องจำ',
    subtitle: 'ห้ากรณีมาตรฐานที่ข้อสอบ กว. หยิบมาคำนวณบ่อยที่สุดในตารางเดียว',
    pageNum: '19',
    bodyHtml: `
      <div class="diagram-box" style="margin-top:-2mm;">
        ${beamsSvg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead>
            <tr>
              <th style="width:40%;">กรณีคานและน้ำหนักบรรทุก</th>
              <th style="width:30%;">โมเมนต์สูงสุด (M<span class="sub">max</span>)</th>
              <th style="width:30%;">การแอ่นตัวสูงสุด (&Delta;<span class="sub">max</span>)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">คานช่วงเดียว น้ำหนักแผ่ w</td>
              <td class="col-formula">wL<span class="sup">2</span> &divide; 8</td>
              <td class="col-formula">5wL<span class="sup">4</span> &divide; 384EI</td>
            </tr>
            <tr>
              <td class="col-key">คานช่วงเดียว แรง P กลางช่วง</td>
              <td class="col-formula">PL &divide; 4</td>
              <td class="col-formula">PL<span class="sup">3</span> &divide; 48EI</td>
            </tr>
            <tr>
              <td class="col-key">คานยื่น น้ำหนักแผ่ w</td>
              <td class="col-formula">wL<span class="sup">2</span> &divide; 2</td>
              <td class="col-formula">wL<span class="sup">4</span> &divide; 8EI</td>
            </tr>
            <tr>
              <td class="col-key">คานยื่น แรง P ที่ปลายอิสระ</td>
              <td class="col-formula">P &times; L</td>
              <td class="col-formula">PL<span class="sup">3</span> &divide; 3EI</td>
            </tr>
            <tr>
              <td class="col-key">คานยึดแน่นสองปลาย น้ำหนักแผ่ w</td>
              <td class="col-formula">wL<span class="sup">2</span> &divide; 12 <span style="font-weight:400;font-size:9pt;">(ที่ปลาย)</span></td>
              <td class="col-formula">wL<span class="sup">4</span> &divide; 384EI</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้ให้แม่น',
      html: '<strong>ตัวอย่าง:</strong> คานช่วงเดียวยาว 5 ม. รับน้ำหนักแผ่ 12 kN/ม. จะได้ <strong>M<span class="sub">max</span> = 12 &times; 25 &divide; 8 = 37.5 kN&middot;ม.</strong><br/>ข้อสังเกตจับจุดเร็ว: คานยึดแน่นสองปลายแอ่นตัวน้อยกว่าคานช่วงเดียวถึง <strong>5 เท่า</strong> (เทียบ 1/384 กับ 5/384)',
    },
  });
}
