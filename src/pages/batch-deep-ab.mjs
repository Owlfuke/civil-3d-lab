import { renderInteriorPage } from '../components/layout.mjs';

export function renderBatchDeepAB() {
  /* ========================================================================
     PAGE 51: เทคนิคการทำข้อสอบช้อยส์สภาวิศวกร
     ======================================================================== */
  const p51Svg = `
  <svg viewBox="0 0 600 218" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p51-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="210" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">กลยุทธ์ทำข้อสอบ 3 รอบ (3-Pass Strategy) · รวม 100 ข้อ / 180 นาที</text>

    <!-- Timeline Bar -->
    <rect x="24" y="37" width="110" height="20" rx="5" fill="#2563eb"/>
    <text x="79" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">0–30 นาที (รอบ 1)</text>
    <rect x="138" y="37" width="256" height="20" rx="5" fill="#ea580c"/>
    <text x="266" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">30–120 นาที (รอบ 2 · 90 นาที)</text>
    <rect x="398" y="37" width="178" height="20" rx="5" fill="#059669"/>
    <text x="487" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">120–180 นาที (รอบ 3 · 60 นาที)</text>

    <!-- Pass 1 Card -->
    <rect x="20" y="70" width="172" height="128" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
    <rect x="32" y="80" width="58" height="19" rx="9.5" fill="#2563eb"/>
    <text x="61" y="93" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">รอบที่ 1</text>
    <text x="100" y="93" font-size="9.5" font-weight="700" fill="#1e40af">เก็บข้อเร็ว 30 วิ</text>
    <text x="32" y="116" font-size="10.5" font-weight="700" fill="#0e2240">นิยาม · ทฤษฎี · กฎหมาย</text>
    <text x="32" y="134" font-size="9.2" fill="#334155">• อ่านปุ๊บตอบปั๊บ (≤ 30 วินาที)</text>
    <text x="32" y="150" font-size="9.2" fill="#334155">• ข้อคำนวณยาวกด Flag ข้ามเลย</text>
    <text x="32" y="166" font-size="9.2" fill="#334155">• เป้าหมาย: เก็บชัวร์ 30–35 ข้อ</text>
    <rect x="32" y="175" width="148" height="16" rx="4" fill="#dbeafe"/>
    <text x="106" y="186.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#1d4ed8">ตุนคะแนนตั้งต้น + ลดความตื่นเต้น</text>

    <!-- Arrow 1->2 -->
    <line x1="194" y1="134" x2="210" y2="134" stroke="#0e2240" stroke-width="2" marker-end="url(#p51-arr)"/>

    <!-- Pass 2 Card -->
    <rect x="214" y="70" width="172" height="128" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.4"/>
    <rect x="226" y="80" width="58" height="19" rx="9.5" fill="#ea580c"/>
    <text x="255" y="93" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">รอบที่ 2</text>
    <text x="292" y="93" font-size="9.5" font-weight="700" fill="#c2410c">คำนวณมาตรฐาน</text>
    <text x="226" y="116" font-size="10.5" font-weight="700" fill="#0e2240">แทนสูตรตรง · 1–2 ขั้นตอน</text>
    <text x="226" y="134" font-size="9.2" fill="#334155">• ใช้เวลาข้อละไม่เกิน 2–3 นาที</text>
    <text x="226" y="150" font-size="9.2" fill="#334155">• เช็กหน่วยก่อนกดเครื่องคิดเลข</text>
    <text x="226" y="166" font-size="9.2" fill="#334155">• เป้าหมาย: เก็บเพิ่มอีก 35–40 ข้อ</text>
    <rect x="226" y="175" width="148" height="16" rx="4" fill="#ffedd5"/>
    <text x="300" y="186.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">จบ 2 รอบ คะแนนทะลุเกณฑ์ 60%!</text>

    <!-- Arrow 2->3 -->
    <line x1="388" y1="134" x2="404" y2="134" stroke="#0e2240" stroke-width="2" marker-end="url(#p51-arr)"/>

    <!-- Pass 3 Card -->
    <rect x="408" y="70" width="172" height="128" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.4"/>
    <rect x="420" y="80" width="58" height="19" rx="9.5" fill="#059669"/>
    <text x="449" y="93" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">รอบที่ 3</text>
    <text x="486" y="93" font-size="9.5" font-weight="700" fill="#065f46">ข้อซับซ้อน &amp; ทวน</text>
    <text x="420" y="116" font-size="10.5" font-weight="700" fill="#0e2240">ตัดช้อยส์ · เก็บข้อ Flag</text>
    <text x="420" y="134" font-size="9.2" fill="#334155">• ลุยข้อหลายขั้นตอนที่ข้ามไว้</text>
    <text x="420" y="150" font-size="9.2" fill="#334155">• ตัดตัวเลือกผิดด้วยมิติหน่วย</text>
    <text x="420" y="166" font-size="9.2" fill="#334155">• 10 นาทีสุดท้ายเช็กว่าตอบครบ</text>
    <rect x="420" y="175" width="148" height="16" rx="4" fill="#d1fae5"/>
    <text x="494" y="186.5" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">เก็บแต้มชัวร์ 75–85% ปลอดภัย</text>
  </svg>
  `;

  const page51 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · การสอบและใบ กว.',
    badge: 'เจาะลึก',
    title: 'เทคนิคการทำข้อสอบช้อยส์สภาวิศวกร',
    subtitle: 'บริหารเวลา 180 นาทีให้ครบ 100 ข้อ พร้อมวิธีตัดตัวเลือกผิดแบบวิศวกร',
    pageNum: '51',
    bodyHtml: `
      <div class="diagram-box">${p51Svg}</div>

      <div class="highlight-banner">
        เฉลี่ยเวลาสอบ 1.8 นาที/ข้อ · เกณฑ์ผ่าน 60% · ไม่มีการหักคะแนนเมื่อตอบผิด (ห้ามปล่อยว่างแม้แต่ข้อเดียว!)
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:26%;">เทคนิคตัดช้อยส์</th>
              <th style="width:42%;">วิธีใช้งานจริงในห้องสอบ</th>
              <th style="width:32%;">ตัวอย่างการจับผิดตัวเลือก</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. เช็กมิติและหน่วย<br/>(Dimensional Check)</td>
              <td>ตรวจหน่วยของคำตอบที่โจทย์ถามเทียบกับสูตรก่อนเสมอ ตัวเลือกที่หน่วยไม่สอดคล้องตัดทิ้งได้ทันที</td>
              <td>ถามโมเมนต์ต้องเป็น <span class="math">kN&middot;m</span> ไม่ใช่ <span class="math">kN/m</span>; ความเค้นคือ <span class="math">MPa = N/mm²</span></td>
            </tr>
            <tr>
              <td class="col-key">2. เช็กขนาดสมเหตุสมผล<br/>(Order of Magnitude)</td>
              <td>ประมาณค่าคร่าวๆ ในใจว่าคำตอบควรอยู่ช่วงใด เพื่อตัดช้อยส์ที่ผิดไป 10 เท่าหรือติดลบผิดธรรมชาติ</td>
              <td>โมเมนต์คานช่วงเดียวไม่เกิน <span class="math">wL²/8</span>; ปริมาณเหล็กเสริมคานมักอยู่ช่วง <span class="math">0.4%–2.5%</span></td>
            </tr>
            <tr>
              <td class="col-key">3. ระวังคำปฏิเสธในโจทย์</td>
              <td>มองหาคำว่า <strong>"ยกเว้น" "ข้อใดผิด" "ไม่ถูกต้อง" "น้อยที่สุด"</strong> ทุกครั้งก่อนอ่านตัวเลือก</td>
              <td>ตัวเลือกถูก 3 ข้อ มักอยู่ในกลุ่มเดียวกัน ข้อที่แปลกแยกจากพวกมักเป็นคำตอบของโจทย์ "ยกเว้น"</td>
            </tr>
            <tr>
              <td class="col-key">4. ทดสอบค่าขอบเขต<br/>(Boundary Check)</td>
              <td>กรณีช้อยส์เป็นสูตรตัวแปร ให้ลองแทนค่าสุดโต่ง (เช่น <span class="math">a = 0</span> หรือ <span class="math">&theta; = 90&deg;</span>) เพื่อดูว่าสมการตรงความจริงหรือไม่</td>
              <td>คานยื่นถ้าแรงลงที่จุดยึด (<span class="math">a = 0</span>) โมเมนต์ต้องเท่ากับ 0 สูตรใดไม่เป็น 0 ตัดทิ้งทันที</td>
            </tr>
            <tr>
              <td class="col-key">5. จับคู่ช้อยส์ตรงข้าม<br/>(Opposite Pair)</td>
              <td>เมื่อเจอสองตัวเลือกที่มีค่าเท่ากันแต่เครื่องหมายต่างกัน (แรงดึง/แรงอัด, ตามเข็ม/ทวนเข็ม) มักมีคำตอบอยู่ในคู่นี้</td>
              <td>ช้อยส์มี "+24 kN (แรงดึง)" กับ "−24 kN (แรงอัด)" ให้โฟกัสเช็กทิศทางเฉพาะ 2 ข้อนี้</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'เป้าหมายหลักคือ <strong>สอบผ่าน ≥ 60% อย่างมั่นคง</strong> ไม่ใช่การเอาชนะข้อที่ยากที่สุดในโลก — หากคิดข้อใดเกิน <strong>3 นาที</strong> แล้วยังไม่เห็นทางออก ให้ปักธง (Flag) ข้ามไปเก็บข้อง่ายก่อนเสมอ แล้วค่อยกลับมาลุยในรอบที่ 3',
    },
  });

  /* ========================================================================
     PAGE 52: โครงสร้างเกณฑ์คะแนนผ่าน 60% แต่ละหมวด
     ======================================================================== */
  const p52Svg = `
  <svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="4" y="4" width="592" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="24" text-anchor="middle" font-size="12.2" font-weight="700" fill="#0e2240">โครงสร้าง 2 หมวด 8 วิชา · เกณฑ์ผ่านขั้นต่ำ 60% แยกอิสระทุกวิชา (ห้ามถัวเฉลี่ย)</text>

    <!-- Group Headers -->
    <rect x="52" y="34" width="256" height="20" rx="5" fill="#dbeafe" stroke="#93c5fd" stroke-width="1"/>
    <text x="180" y="47.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">หมวด 1: วิชาพื้นฐานทางวิศวกรรม (4 วิชา)</text>

    <rect x="318" y="34" width="262" height="20" rx="5" fill="#ffedd5" stroke="#fdba74" stroke-width="1"/>
    <text x="449" y="47.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">หมวด 2: วิชาเฉพาะทางวิศวกรรมโยธา (4 วิชา)</text>

    <!-- Chart Frame & Y-axis -->
    <line x1="48" y1="64" x2="48" y2="176" stroke="#64748b" stroke-width="1.2"/>
    <line x1="48" y1="176" x2="582" y2="176" stroke="#64748b" stroke-width="1.2"/>

    <!-- Gridlines: 100%=66, 80%=88, 60%=110, 40%=132, 20%=154, 0%=176 -->
    <g stroke="#e2e8f0" stroke-width="0.9">
      <line x1="48" y1="66" x2="582" y2="66"/>
      <line x1="48" y1="88" x2="582" y2="88"/>
      <line x1="48" y1="132" x2="582" y2="132"/>
      <line x1="48" y1="154" x2="582" y2="154"/>
    </g>
    <g font-size="8.5" fill="#64748b" text-anchor="end">
      <text x="43" y="69">100%</text>
      <text x="43" y="91">80%</text>
      <text x="43" y="113" fill="#dc2626" font-weight="700">60%</text>
      <text x="43" y="135">40%</text>
      <text x="43" y="157">20%</text>
      <text x="43" y="179">0%</text>
    </g>

    <!-- Divider between Group 1 & Group 2 -->
    <line x1="313" y1="58" x2="313" y2="176" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>

    <!-- Group 1 Bars (Blue: example passing scores) -->
    <!-- 1. Comp Prog: 74% -> y = 176 - 0.74*110 = 94.6 -->
    <rect x="64" y="95" width="40" height="81" rx="4" fill="#3b82f6"/>
    <text x="84" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">74% ✓</text>
    <text x="84" y="191" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0e2240">Computer</text>
    <text x="84" y="203" text-anchor="middle" font-size="8" fill="#475569">Prog.</text>

    <!-- 2. Eng Drawing: 68% -> y = 176 - 74.8 = 101 -->
    <rect x="128" y="101" width="40" height="75" rx="4" fill="#3b82f6"/>
    <text x="148" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">68% ✓</text>
    <text x="148" y="191" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0e2240">Eng.</text>
    <text x="148" y="203" text-anchor="middle" font-size="8" fill="#475569">Drawing</text>

    <!-- 3. Eng Materials: 70% -> y = 176 - 77 = 99 -->
    <rect x="192" y="99" width="40" height="77" rx="4" fill="#3b82f6"/>
    <text x="212" y="94" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">70% ✓</text>
    <text x="212" y="191" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0e2240">Eng.</text>
    <text x="212" y="203" text-anchor="middle" font-size="8" fill="#475569">Materials</text>

    <!-- 4. Statics: 82% -> y = 176 - 90.2 = 86 -->
    <rect x="256" y="86" width="40" height="90" rx="4" fill="#2563eb"/>
    <text x="276" y="81" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">82% ✓</text>
    <text x="276" y="191" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0e2240">Mechanics</text>
    <text x="276" y="203" text-anchor="middle" font-size="8" fill="#475569">/ Statics</text>

    <!-- Group 2 Bars (Orange/Red example) -->
    <!-- 5. Theory of Struct: 66% -> y = 103 -->
    <rect x="330" y="103" width="40" height="73" rx="4" fill="#f97316"/>
    <text x="350" y="98" text-anchor="middle" font-size="9" font-weight="700" fill="#c2410c">66% ✓</text>
    <text x="350" y="191" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0e2240">Theory of</text>
    <text x="350" y="203" text-anchor="middle" font-size="8" fill="#475569">Structures</text>

    <!-- 6. RC Design: 54% FAIL -> y = 176 - 59.4 = 117 -->
    <rect x="394" y="117" width="40" height="59" rx="4" fill="#ef4444"/>
    <text x="414" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">54%</text>
    <text x="414" y="145" text-anchor="middle" font-size="8" font-weight="700" fill="#fee2e2">สอบซ่อม</text>
    <text x="414" y="191" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">RC</text>
    <text x="414" y="203" text-anchor="middle" font-size="8" font-weight="600" fill="#dc2626">Design</text>

    <!-- 7. Soil Mech: 72% -> y = 97 -->
    <rect x="458" y="97" width="40" height="79" rx="4" fill="#f97316"/>
    <text x="478" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#c2410c">72% ✓</text>
    <text x="478" y="191" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0e2240">Soil</text>
    <text x="478" y="203" text-anchor="middle" font-size="8" fill="#475569">Mechanics</text>

    <!-- 8. Const/Survey/Hwy: 76% -> y = 92 -->
    <rect x="522" y="92" width="40" height="84" rx="4" fill="#f97316"/>
    <text x="542" y="87" text-anchor="middle" font-size="9" font-weight="700" fill="#c2410c">76% ✓</text>
    <text x="542" y="191" text-anchor="middle" font-size="8.3" font-weight="600" fill="#0e2240">Const./Survey</text>
    <text x="542" y="203" text-anchor="middle" font-size="8" fill="#475569">/ Highway</text>

    <!-- 60% Passing Threshold Line -->
    <line x1="48" y1="110" x2="582" y2="110" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>
    <rect x="472" y="113" width="106" height="17" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
    <text x="525" y="124.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">เส้นผ่าน 60% ทุกวิชา</text>
  </svg>
  `;

  const page52 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · การสอบและใบ กว.',
    badge: 'เจาะลึก',
    title: 'โครงสร้างเกณฑ์คะแนนผ่าน 60% แต่ละหมวด',
    subtitle: 'เข้าใจกติกาการสอบ 8 วิชา อายุผลสอบ และแผนการเก็บสะสมทีละหมวดอย่างเป็นระบบ',
    pageNum: '52',
    bodyHtml: `
      <div class="diagram-box">${p52Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อโครงสร้างสอบ</th>
              <th style="width:38%;">หมวดวิชาพื้นฐานวิศวกรรม (4 วิชา)</th>
              <th style="width:38%;">หมวดวิชาเฉพาะวิศวกรรมโยธา (4 วิชา)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">รายวิชาที่ต้องสอบ</td>
              <td>1. Computer Programming · 2. Engineering Drawing<br/>3. Engineering Materials · 4. Engineering Mechanics</td>
              <td>1. Theory of Structures · 2. Reinforced Concrete Design<br/>3. Soil Mechanics · 4. Construction / Survey / Highway</td>
            </tr>
            <tr>
              <td class="col-key">รูปแบบและเวลาสอบ</td>
              <td class="col-center">ปรนัย 4 ตัวเลือก (CBT) · วิชาละ 100 ข้อ / 3 ชั่วโมง</td>
              <td class="col-center">ปรนัย 4 ตัวเลือก (CBT) · วิชาละ 100 ข้อ / 3 ชั่วโมง</td>
            </tr>
            <tr>
              <td class="col-key">เกณฑ์ผ่านขั้นต่ำ</td>
              <td class="col-center"><strong>≥ 60% แยกอิสระทุกวิชา</strong></td>
              <td class="col-center"><strong>≥ 60% แยกอิสระทุกวิชา</strong></td>
            </tr>
            <tr>
              <td class="col-key">อายุผลสอบที่ผ่าน</td>
              <td colspan="2" class="col-center">ผลสอบผ่านแต่ละวิชา <strong>เก็บสะสมได้ 2 ปี</strong> นับแต่วันที่สอบผ่านวิชานั้น หากครบกำหนดแล้วยังไม่ผ่านครบ 8 วิชา ต้องสอบวิชาที่หมดอายุใหม่</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">กลยุทธ์การลงสมัครสอบแบบแบ่งรอบ</div>
          <p>ไม่จำเป็นต้องสอบอัดทีเดียว 8 วิชา! ผู้สอบนิยม <strong>เก็บหมวดพื้นฐาน 4 วิชาให้ครบก่อน</strong> แล้วค่อยลุยหมวดเฉพาะโยธา (Theory → RC Design → Soil → วิชาเลือกเฉพาะ) เพื่อให้โฟกัสสูตรได้เต็มที่</p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">กรณีสอบไม่ผ่านบางวิชา</div>
          <p>ลงสมัครสอบซ่อม <strong>เฉพาะวิชาที่ไม่ผ่าน</strong> ได้เลยโดยไม่ต้องสอบวิชาที่ผ่านแล้วใหม่ (ตราบใดที่ผลสอบเดิมยังไม่เกินอายุ 2 ปี) ช่วยประหยัดทั้งเวลาและค่าธรรมเนียมสอบ</p>
        </div>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ',
      html: 'คะแนน <strong>ไม่สามารถนำมาเฉลี่ยข้ามวิชาได้</strong> แม้สอบได้ 85% ถึง 7 วิชา แต่ได้ 58% เพียง 1 วิชา ก็ยังไม่ได้รับใบอนุญาต — ต้องวางแผนสอบซ่อมให้จบครบทั้ง 8 วิชาภายใน <strong>กรอบอายุ 2 ปี</strong> ของวิชาแรกที่สอบผ่าน',
    },
  });

  /* ========================================================================
     PAGE 53: ระบบสอบคอมพิวเตอร์ (CBT) ที่สภาวิศวกร
     ======================================================================== */
  const p53Svg = `
  <svg viewBox="0 0 600 226" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="4" y="4" width="592" height="218" rx="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>

    <!-- Monitor Top Bar -->
    <rect x="14" y="14" width="572" height="28" rx="6" fill="#0e2240"/>
    <circle cx="28" cy="28" r="4" fill="#ef4444"/>
    <circle cx="41" cy="28" r="4" fill="#facc15"/>
    <circle cx="54" cy="28" r="4" fill="#22c55e"/>
    <text x="72" y="31.5" font-size="9.5" font-weight="600" fill="#e2e8f0">COE CBT Exam System · วิชา: Reinforced Concrete Design (ข้อ 24 / 100)</text>
    <rect x="478" y="18.5" width="98" height="19" rx="4" fill="#dc2626"/>
    <text x="527" y="31" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff">⏱ 02:14:35</text>

    <!-- Left Question Area -->
    <rect x="14" y="48" width="384" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <rect x="24" y="57" width="84" height="18" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="0.9"/>
    <text x="66" y="69" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">ข้อที่ 24 / 100</text>
    <text x="118" y="69" font-size="9" fill="#64748b">เลือกคำตอบที่ถูกต้องที่สุดเพียงข้อเดียว</text>

    <text x="26" y="92" font-size="10" font-weight="600" fill="#0e2240">คาน ค.ส.ล. หน้าตัด 25×50 ซม. ใช้ f'c = 240 ksc, fy = 4,000 ksc</text>
    <text x="26" y="106" font-size="10" font-weight="600" fill="#0e2240">ค่าตัวคูณลดกำลังดัด (φ) ตามมาตรฐาน วสท. (วิธี SDM) มีค่าเท่าใด?</text>

    <!-- 4 Choices -->
    <g font-size="9.4">
      <rect x="26" y="115" width="174" height="21" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <circle cx="38" cy="125.5" r="4.5" fill="#fff" stroke="#64748b" stroke-width="1.2"/>
      <text x="48" y="129" fill="#334155">ก. 0.70</text>

      <rect x="210" y="115" width="174" height="21" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <circle cx="222" cy="125.5" r="4.5" fill="#fff" stroke="#64748b" stroke-width="1.2"/>
      <text x="232" y="129" fill="#334155">ข. 0.85</text>

      <rect x="26" y="141" width="174" height="21" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
      <circle cx="38" cy="151.5" r="4.5" fill="#2563eb" stroke="#2563eb" stroke-width="1.2"/>
      <circle cx="38" cy="151.5" r="2" fill="#ffffff"/>
      <text x="48" y="155" font-weight="700" fill="#1e40af">ค. 0.90 (เลือกแล้ว)</text>

      <rect x="210" y="141" width="174" height="21" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
      <circle cx="222" cy="151.5" r="4.5" fill="#fff" stroke="#64748b" stroke-width="1.2"/>
      <text x="232" y="155" fill="#334155">ง. 1.00</text>
    </g>

    <!-- Bottom Action Buttons inside screen -->
    <rect x="26" y="177" width="84" height="24" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="68" y="192.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#334155">◀ ข้อก่อนหน้า</text>

    <rect x="132" y="177" width="132" height="24" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.2"/>
    <text x="198" y="192.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#854d0e">⚑ ปักธงทบทวน (Flag)</text>

    <rect x="286" y="177" width="98" height="24" rx="5" fill="#2563eb"/>
    <text x="335" y="192.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#ffffff">ข้อถัดไป ▶</text>

    <!-- Right Sidebar: Navigator Grid -->
    <rect x="406" y="48" width="180" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="496" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">แถบนำทางข้อสอบ (Navigator)</text>

    <!-- 5x4 Mini Grid Tiles (1..20 sample + 21..25) -->
    <g font-size="8" font-weight="700" text-anchor="middle">
      <!-- Row 1 -->
      <rect x="418" y="72" width="26" height="16" rx="3" fill="#22c55e"/><text x="431" y="83" fill="#fff">1</text>
      <rect x="448" y="72" width="26" height="16" rx="3" fill="#22c55e"/><text x="461" y="83" fill="#fff">2</text>
      <rect x="478" y="72" width="26" height="16" rx="3" fill="#facc15"/><text x="491" y="83" fill="#713f12">3⚑</text>
      <rect x="508" y="72" width="26" height="16" rx="3" fill="#22c55e"/><text x="521" y="83" fill="#fff">4</text>
      <rect x="538" y="72" width="26" height="16" rx="3" fill="#22c55e"/><text x="551" y="83" fill="#fff">5</text>
      <!-- Row 2 -->
      <rect x="418" y="92" width="26" height="16" rx="3" fill="#22c55e"/><text x="431" y="103" fill="#fff">21</text>
      <rect x="448" y="92" width="26" height="16" rx="3" fill="#facc15"/><text x="461" y="103" fill="#713f12">22⚑</text>
      <rect x="478" y="92" width="26" height="16" rx="3" fill="#22c55e"/><text x="491" y="103" fill="#fff">23</text>
      <rect x="508" y="92" width="26" height="16" rx="3" fill="#2563eb" stroke="#0e2240" stroke-width="1.3"/><text x="521" y="103" fill="#fff">24</text>
      <rect x="538" y="92" width="26" height="16" rx="3" fill="#f1f5f9" stroke="#cbd5e1"/><text x="551" y="103" fill="#64748b">25</text>
      <!-- Row 3 -->
      <rect x="418" y="112" width="26" height="16" rx="3" fill="#f1f5f9" stroke="#cbd5e1"/><text x="431" y="123" fill="#64748b">26</text>
      <rect x="448" y="112" width="26" height="16" rx="3" fill="#f1f5f9" stroke="#cbd5e1"/><text x="461" y="123" fill="#64748b">27</text>
      <rect x="478" y="112" width="26" height="16" rx="3" fill="#f1f5f9" stroke="#cbd5e1"/><text x="491" y="123" fill="#64748b">28</text>
      <rect x="508" y="112" width="26" height="16" rx="3" fill="#f1f5f9" stroke="#cbd5e1"/><text x="521" y="123" fill="#64748b">29</text>
      <rect x="538" y="112" width="26" height="16" rx="3" fill="#f1f5f9" stroke="#cbd5e1"/><text x="551" y="123" fill="#64748b">30</text>
    </g>

    <!-- Legend -->
    <g font-size="8" fill="#475569">
      <rect x="418" y="136" width="9" height="9" rx="2" fill="#22c55e"/><text x="431" y="144">ตอบแล้ว</text>
      <rect x="472" y="136" width="9" height="9" rx="2" fill="#facc15"/><text x="485" y="144">ปักธง</text>
      <rect x="518" y="136" width="9" height="9" rx="2" fill="#f1f5f9" stroke="#94a3b8"/><text x="531" y="144">ยังไม่ตอบ</text>
    </g>

    <!-- Submit Confirmation Button -->
    <rect x="418" y="154" width="156" height="24" rx="5" fill="#dc2626"/>
    <text x="496" y="169.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ยืนยันส่งข้อสอบ (Submit)</text>
    <text x="496" y="191" text-anchor="middle" font-size="8.2" font-weight="600" fill="#059669">✓ แสดงผล "ผ่าน/ไม่ผ่าน" ทันที</text>
    <text x="496" y="203" text-anchor="middle" font-size="7.8" fill="#64748b">(มีหน้าต่างยืนยันซ้ำ 2 ขั้นตอน)</text>
  </svg>
  `;

  const page53 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · การสอบและใบ กว.',
    badge: 'เจาะลึก',
    title: 'ระบบสอบคอมพิวเตอร์ (CBT) ที่สภาวิศวกร',
    subtitle: 'รู้จักรูปร่างหน้าจอ ปุ่มฟังก์ชันสำคัญ และกฎเหล็กห้องสอบคอมพิวเตอร์ก่อนลงสนามจริง',
    pageNum: '53',
    bodyHtml: `
      <div class="diagram-box">${p53Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">หัวข้อระเบียบ CBT</th>
              <th style="width:44%;">สิ่งที่อนุญาต / ข้อปฏิบัติ</th>
              <th style="width:32%;">ข้อห้ามเด็ดขาด</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">เครื่องคิดเลข</td>
              <td>รุ่นวิทยาศาสตร์มาตรฐาน <strong>ไม่บันทึกสูตร/ไม่เขียนโปรแกรม</strong> เช่น Casio fx-991EX, fx-991CW, fx-991MS, fx-350 (และมีเครื่องคิดเลขบนจอ)</td>
              <td>ห้ามรุ่น Graphing / Programmable หรือรุ่นที่เก็บข้อความ/สูตรในหน่วยความจำได้</td>
            </tr>
            <tr>
              <td class="col-key">อุปกรณ์อิเล็กทรอนิกส์</td>
              <td>ต้องปิดเครื่องและฝากไว้ในล็อกเกอร์หรือจุดรับฝากหน้าห้องสอบทั้งหมดก่อนเข้าห้อง</td>
              <td>ห้ามนำโทรศัพท์มือถือ <strong>สมาร์ทวอทช์</strong> หูฟังไร้สาย หรืออุปกรณ์สื่อสารเข้าห้องสอบ</td>
            </tr>
            <tr>
              <td class="col-key">เอกสารยืนยันตัวตน</td>
              <td>แสดง<strong>บัตรประจำตัวประชาชนตัวจริง</strong> (หรือบัตรราชการที่มีรูปถ่ายยังไม่หมดอายุ) + ใบนัดสอบ</td>
              <td>ห้ามใช้ภาพถ่ายหน้าจอบัตรแทนตัวจริง และห้ามเข้าห้องสอบสายเกินกำหนด (ปกติ 15 นาที)</td>
            </tr>
            <tr>
              <td class="col-key">กระดาษทด &amp; สูตร</td>
              <td>ศูนย์สอบแจกกระดาษทดและเตรียมปากกา/ดินสอให้ตามระเบียบ (ยกมือขอเพิ่มได้ระหว่างสอบ)</td>
              <td>ห้ามนำโพยสูตรเข้าห้อง และ<strong>ห้ามนำกระดาษทดออกนอกห้องสอบ</strong> หลังสอบเสร็จ</td>
            </tr>
            <tr>
              <td class="col-key">การส่งข้อสอบ &amp; ผลสอบ</td>
              <td>เมื่อกดปุ่ม <strong>Submit</strong> และยืนยันซ้ำ ระบบจะประมวลผลและ <strong>แสดงผลผ่าน/ไม่ผ่านทันที</strong> บนหน้าจอ</td>
              <td>หากหมดเวลา 180 นาที ระบบจะปิดและส่งคำตอบอัตโนมัติ ไม่สามารถขอต่อเวลาได้</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'ก่อนคลิกปุ่ม <strong>"ยืนยันส่งข้อสอบ"</strong> ให้กวาดตาดูตาราง Navigator ด้านขวาทุกครั้งว่า <strong>ไม่มีช่องสีขาว (ยังไม่ตอบ)</strong> เหลืออยู่ และตรวจข้อสีเหลืองที่ปักธง (Flag) ให้ครบ เพราะเมื่อยืนยันส่งแล้วจะไม่สามารถย้อนกลับมาแก้ไขได้ทันที',
    },
  });

  /* ========================================================================
     PAGE 54: เอกสารและคุณสมบัติสมัครสอบภาคี
     ======================================================================== */
  const p54Svg = `
  <svg viewBox="0 0 600 212" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p54-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="204" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="25" text-anchor="middle" font-size="12.2" font-weight="700" fill="#0e2240">ขั้นตอนตรวจคุณสมบัติและยื่นเอกสารขอรับใบอนุญาตภาคีวิศวกรโยธา (ภย.)</text>

    <!-- Step 1 -->
    <rect x="16" y="40" width="128" height="152" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
    <circle cx="80" cy="60" r="13" fill="#2563eb"/>
    <text x="80" y="64.5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">1</text>
    <text x="80" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">เช็กวุฒิ วศ.บ.</text>
    <text x="80" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#1d4ed8">ที่สภาฯ รับรอง</text>
    <line x1="28" y1="112" x2="132" y2="112" stroke="#bfdbfe" stroke-width="1"/>
    <text x="26" y="128" font-size="8.7" fill="#334155">• ตรวจชื่อหลักสูตร</text>
    <text x="26" y="142" font-size="8.7" fill="#334155">• ตรงปี พ.ศ. ที่เข้าเรียน</text>
    <text x="26" y="156" font-size="8.7" fill="#334155">• สำเร็จการศึกษาจริง</text>
    <text x="26" y="170" font-size="8.7" fill="#334155">• อายุ ≥ 18 ปีบริบูรณ์</text>

    <line x1="146" y1="116" x2="160" y2="116" stroke="#0e2240" stroke-width="2" marker-end="url(#p54-arr)"/>

    <!-- Step 2 -->
    <rect x="164" y="40" width="128" height="152" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.4"/>
    <circle cx="228" cy="60" r="13" fill="#ea580c"/>
    <text x="228" y="64.5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">2</text>
    <text x="228" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">สมัครสมาชิก</text>
    <text x="228" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#c2410c">สมาชิกสามัญ สภาฯ</text>
    <line x1="176" y1="112" x2="280" y2="112" stroke="#fed7aa" stroke-width="1"/>
    <text x="174" y="128" font-size="8.7" fill="#334155">• ลงทะเบียนเว็บไซต์</text>
    <text x="174" y="142" font-size="8.7" fill="#334155">  coe.or.th ออนไลน์</text>
    <text x="174" y="156" font-size="8.7" fill="#334155">• กรอกประวัติส่วนตัว</text>
    <text x="174" y="170" font-size="8.7" fill="#334155">• ชำระค่าสมัครสมาชิก</text>

    <line x1="294" y1="116" x2="308" y2="116" stroke="#0e2240" stroke-width="2" marker-end="url(#p54-arr)"/>

    <!-- Step 3 -->
    <rect x="312" y="40" width="136" height="152" rx="10" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="1.4"/>
    <circle cx="380" cy="60" r="13" fill="#7c3aed"/>
    <text x="380" y="64.5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">3</text>
    <text x="380" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">อัปโหลดเอกสาร</text>
    <text x="380" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#6b21a8">ยืนยันตัวตนครบชุด</text>
    <line x1="324" y1="112" x2="436" y2="112" stroke="#e9d5ff" stroke-width="1"/>
    <text x="322" y="128" font-size="8.7" fill="#334155">✓ สำเนาบัตร ปชช.</text>
    <text x="322" y="142" font-size="8.7" fill="#334155">✓ ทรานสคริปต์ตัวจริง</text>
    <text x="322" y="156" font-size="8.7" fill="#334155">✓ รูปถ่ายหน้าตรง 1 นิ้ว</text>
    <text x="322" y="170" font-size="8.7" fill="#334155">✓ ใบรับรองแพทย์ ≤30วัน</text>

    <line x1="450" y1="116" x2="464" y2="116" stroke="#0e2240" stroke-width="2" marker-end="url(#p54-arr)"/>

    <!-- Step 4 -->
    <rect x="468" y="40" width="116" height="152" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.4"/>
    <circle cx="526" cy="60" r="13" fill="#059669"/>
    <text x="526" y="64.5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">4</text>
    <text x="526" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0e2240">จองรอบสอบ</text>
    <text x="526" y="102" text-anchor="middle" font-size="9" font-weight="600" fill="#065f46">ออนไลน์ (CBT)</text>
    <line x1="480" y1="112" x2="572" y2="112" stroke="#a7f3d0" stroke-width="1"/>
    <text x="478" y="128" font-size="8.7" fill="#334155">• รอตรวจอนุมัติสิทธิ์</text>
    <text x="478" y="142" font-size="8.7" fill="#334155">• เลือกรอบ/ศูนย์สอบ</text>
    <text x="478" y="156" font-size="8.7" fill="#334155">• ชำระค่าสมัครสอบ</text>
    <text x="478" y="170" font-size="8.7" fill="#334155">• พิมพ์ใบนัดเข้าสอบ</text>
  </svg>
  `;

  const page54 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · การสอบและใบ กว.',
    badge: 'เจาะลึก',
    title: 'เอกสารและคุณสมบัติสมัครสอบภาคี',
    subtitle: 'เช็กลิสต์หลักฐานครบชุดตั้งแต่จบ วศ.บ. จนถึงวันจองรอบสอบ ลดความเสี่ยงเอกสารตีกลับ',
    pageNum: '54',
    bodyHtml: `
      <div class="diagram-box">${p54Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">รายการเอกสาร</th>
              <th style="width:38%;">สาเหตุยอดฮิตที่ถูกตีกลับ (Reject)</th>
              <th style="width:38%;">วิธีเตรียมให้ผ่านรอบเดียว</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ใบแสดงผลการเรียน<br/>(Transcript)</td>
              <td>ส่งใบเกรดฉบับไม่สมบูรณ์ ไม่มีวันที่อนุมัติจบ หรือรายวิชาไม่ครบตามเกณฑ์สภาฯ</td>
              <td>ใช้ <strong>ฉบับสมบูรณ์ที่ระบุวันสำเร็จการศึกษา</strong> สแกนสีหน้า-หลังชัดเจน พร้อมสำเนาปริญญาบัตร</td>
            </tr>
            <tr>
              <td class="col-key">ใบรับรองแพทย์</td>
              <td>ออกไว้นานเกินกำหนด ไม่มีเลขใบประกอบวิชาชีพแพทย์ หรือไม่ระบุโรคต้องห้ามตามแบบฟอร์ม</td>
              <td>ออกโดยแพทย์แผนปัจจุบันชั้นหนึ่ง <strong>ไม่เกิน 30 วัน (1 เดือน)</strong> ก่อนวันยื่นคำขอ ตรวจตราประทับให้ครบ</td>
            </tr>
            <tr>
              <td class="col-key">รูปถ่ายหน้าตรง</td>
              <td>ถ่ายเซลฟี่ พื้นหลังลาย สวมแว่นตาดำ ใส่ชุดไม่สุภาพ หรือเป็นรูปเก่าเกิน 6 เดือน</td>
              <td>รูปถ่ายหน้าตรงไม่สวมหมวก/แว่นดำ ขนาด <strong>1 นิ้ว</strong> พื้นหลังสีขาวหรือฟ้า ชุดสุภาพ/ครุย ถ่ายไม่เกิน 6 เดือน</td>
            </tr>
            <tr>
              <td class="col-key">บัตรประชาชน &amp;<br/>การรับรองสำเนา</td>
              <td>บัตรหมดอายุ ถ่ายภาพเบลอมืด ลายเซ็นรับรองสำเนาไม่ตรงกัน หรือลืมใบเปลี่ยนชื่อ-สกุล</td>
              <td>สแกนสีคมชัด เซ็น <strong>"สำเนาถูกต้อง"</strong> ลงชื่อ-วันที่ตรงกันทุกแผ่น แนบหลักฐานเปลี่ยนชื่อ (ถ้ามี)</td>
            </tr>
            <tr>
              <td class="col-key">ความถูกต้องของหลักสูตร</td>
              <td>จบหลักสูตรที่ชื่อสาขาใกล้เคียงแต่ไม่ได้รับการรับรอง หรือโอนหน่วยกิตไม่ครบเงื่อนไข</td>
              <td>ตรวจสอบรายชื่อมหาวิทยาลัย-หลักสูตร-ปี พ.ศ. ในเว็บสภาวิศวกร (<strong>coe.or.th</strong>) ก่อนยื่นเสมอ</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'การตรวจเอกสารมักใช้เวลา 1–3 สัปดาห์ หากถูกตีกลับจะเสียสิทธิ์จองรอบสอบที่เล็งไว้ — ตรวจ <strong>อายุใบรับรองแพทย์ (≤ 30 วัน)</strong> และ <strong>วันสำเร็จการศึกษาใน Transcript</strong> ให้เรียบร้อยก่อนกดอัปโหลดทุกครั้ง',
    },
  });

  /* ========================================================================
     PAGE 55: การเตรียมตัวสอบสัมภาษณ์ขอใบ กว.
     ======================================================================== */
  const p55Svg = `
  <svg viewBox="0 0 600 218" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="4" y="4" width="592" height="210" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>

    <!-- Pediment / Roof -->
    <polygon points="300,14 48,54 552,54" fill="#0e2240"/>
    <text x="300" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">4 เสาหลักความพร้อม &amp; การสอบสัมภาษณ์ขอรับใบอนุญาต กว.</text>
    <rect x="44" y="54" width="512" height="8" rx="2" fill="#2563eb"/>

    <!-- Pillar 1 -->
    <rect x="52" y="68" width="114" height="106" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
    <rect x="52" y="68" width="114" height="24" rx="8" fill="#2563eb"/>
    <text x="109" y="83.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff">1. พื้นฐานวิชาชีพ</text>
    <text x="61" y="109" font-size="8.8" fill="#334155">• หลักกลศาสตร์/โครงสร้าง</text>
    <text x="61" y="124" font-size="8.8" fill="#334155">• กำลังวัสดุ คอนกรีต-เหล็ก</text>
    <text x="61" y="139" font-size="8.8" fill="#334155">• ฐานราก &amp; พฤติกรรมดิน</text>
    <text x="61" y="154" font-size="8.8" fill="#334155">• อ่านแบบ-ตรวจหน้างาน</text>

    <!-- Pillar 2 -->
    <rect x="178" y="68" width="114" height="106" rx="8" fill="#fff7ed" stroke="#fdba74" stroke-width="1.3"/>
    <rect x="178" y="68" width="114" height="24" rx="8" fill="#ea580c"/>
    <text x="235" y="83.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff">2. กฎหมาย/จรรยาบรรณ</text>
    <text x="187" y="109" font-size="8.8" fill="#334155">• พ.ร.บ.วิศวกร 2542</text>
    <text x="187" y="124" font-size="8.8" fill="#334155">• พ.ร.บ.ควบคุมอาคาร</text>
    <text x="187" y="139" font-size="8.8" fill="#334155">• ห้ามรับจ้างเซ็นเด็ดขาด</text>
    <text x="187" y="154" font-size="8.8" fill="#334155">• ซื่อสัตย์ต่อผู้ว่าจ้าง</text>

    <!-- Pillar 3 -->
    <rect x="304" y="68" width="114" height="106" rx="8" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="1.3"/>
    <rect x="304" y="68" width="114" height="24" rx="8" fill="#7c3aed"/>
    <text x="361" y="83.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff">3. ขอบเขตงานภาคี</text>
    <text x="313" y="109" font-size="8.8" fill="#334155">• ออกแบบ ≤4 ชั้น (L≤5ม.)</text>
    <text x="313" y="124" font-size="8.8" fill="#334155">• คุมงานอาคาร ≤ 8 ชั้น</text>
    <text x="313" y="139" font-size="8.8" fill="#334155">• สะพานช่วง ≤ 10 ม.</text>
    <text x="313" y="154" font-size="8.8" fill="#334155">• ไม่เซ็นเกินอำนาจ ภย.</text>

    <!-- Pillar 4 -->
    <rect x="430" y="68" width="118" height="106" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.3"/>
    <rect x="430" y="68" width="118" height="24" rx="8" fill="#059669"/>
    <text x="489" y="83.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff">4. ทัศนคติความปลอดภัย</text>
    <text x="439" y="109" font-size="8.8" fill="#334155">• ชีวิตสาธารณะมาก่อน</text>
    <text x="439" y="124" font-size="8.8" fill="#334155">• กล้าสั่งหยุดงานผิดแบบ</text>
    <text x="439" y="139" font-size="8.8" fill="#334155">• บันทึกหลักฐานเป็นระบบ</text>
    <text x="439" y="154" font-size="8.8" fill="#334155">• ยึดมาตรฐาน วสท./มยผ.</text>

    <!-- Foundation Base -->
    <rect x="34" y="180" width="532" height="24" rx="6" fill="#0e2240"/>
    <text x="300" y="195.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="#fde047">ฐานรากบังคับ: ผ่านการอบรมความพร้อมก่อนรับใบอนุญาต + ประเมินจรรยาบรรณสภาวิศวกร</text>
  </svg>
  `;

  const page55 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · การสอบและใบ กว.',
    badge: 'เจาะลึก',
    title: 'การเตรียมตัวสอบสัมภาษณ์ขอใบ กว.',
    subtitle: 'แนวคำถามยอดฮิตในการอบรมความพร้อม ประเมินจรรยาบรรณ และสอบสัมภาษณ์วิชาชีพ',
    pageNum: '55',
    bodyHtml: `
      <div class="diagram-box">${p55Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:36%;">คำถามยอดฮิต (สัมภาษณ์ / ประเมินความพร้อม)</th>
              <th style="width:64%;">แนวทางตอบแบบกระชับได้คะแนนเต็ม (Model Answer)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. เจ้าของงานขอให้ลดขนาดเหล็กเสริมหรือลดกำลังคอนกรีตเพื่อประหยัดงบ ทำอย่างไร?</td>
              <td><strong>ปฏิเสธการลดสเปกที่ต่ำกว่ามาตรฐาน</strong> ชี้แจงความเสี่ยงด้านความปลอดภัยเป็นลายลักษณ์อักษร และเสนอทางเลือกปรับแบบที่ยังปลอดภัยตามมาตรฐาน วสท.</td>
            </tr>
            <tr>
              <td class="col-key">2. ตรวจพบผู้รับเหมาเทคอนกรีตไม่ตรงแบบ หรือไม่บ่มคอนกรีตตามกำหนด?</td>
              <td>สั่งหยุดงานส่วนที่ผิดมาตรฐานเป็นลายลักษณ์อักษร บันทึกภาพถ่ายใน <strong>Site Log</strong> แจ้งเจ้าของงานและผู้ออกแบบเพื่อทดสอบกำลัง (Coring/Rebound) หรือรื้อทำใหม่</td>
            </tr>
            <tr>
              <td class="col-key">3. มีคนจ้างให้เซ็นรับรองแบบอาคาร 6 ชั้น หรือรับจ้างเซ็นคุมงานโดยไม่ได้ลงพื้นที่?</td>
              <td><strong>ปฏิเสธทันที</strong> เพราะอาคาร 6 ชั้นเกินขอบเขตออกแบบของ ภย. (≤4 ชั้น) และการเซ็นโดยไม่ปฏิบัติงานจริงผิดจรรยาบรรณร้ายแรง มีโทษถึงเพิกถอนใบอนุญาต</td>
            </tr>
            <tr>
              <td class="col-key">4. หลังสอบ CBT ผ่านครบ 8 วิชาแล้ว ต้องทำขั้นตอนใดต่อก่อนได้ใบ กว.?</td>
              <td>ต้องเข้า<strong>อบรมและทดสอบความพร้อมในการประกอบวิชาชีพวิศวกรรมควบคุม</strong> (กฎหมาย จรรยาบรรณ ความปลอดภัย) ให้ผ่านเกณฑ์จึงจะได้รับอนุมัติใบอนุญาต</td>
            </tr>
            <tr>
              <td class="col-key">5. หากเจ้าของงานดื้อแพ่งไม่ยอมแก้จุดวิกฤติ ควรรับมืออย่างไร?</td>
              <td>ทำหนังสือตักเตือนเป็นหลักฐาน หากยังฝ่าฝืนให้ทำ<strong>หนังสือขอถอนตัวจากการเป็นผู้ควบคุมงาน</strong> แจ้งทั้งเจ้าของอาคารและเจ้าพนักงานท้องถิ่นทันที</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ',
      html: 'กรรมการไม่ได้มองหาคนที่จำสูตรได้ทุกหน้า แต่ต้องการเห็นวิศวกรที่ <strong>รู้ขอบเขตอำนาจของตนเอง ไม่เซ็นงานเกินสิทธิ์ กล้าปฏิเสธสิ่งที่ผิดมาตรฐาน และยึดความปลอดภัยสาธารณะเป็นที่ตั้ง</strong>',
    },
  });

  /* ========================================================================
     PAGE 56: ข้อผิดพลาดยอดฮิตในวันสอบจริง
     ======================================================================== */
  const p56Svg = `
  <svg viewBox="0 0 600 224" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="4" y="4" width="592" height="216" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="300" y="24" text-anchor="middle" font-size="12.2" font-weight="700" fill="#991b1b">⚠ 6 หลุมพรางยอดฮิตในวันสอบจริง (Danger Board)</text>

    <!-- Row 1: Cards 1, 2, 3 -->
    <!-- Card 1 -->
    <rect x="16" y="34" width="182" height="84" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <circle cx="36" cy="54" r="12" fill="#dc2626"/>
    <text x="36" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">1</text>
    <text x="54" y="52" font-size="10" font-weight="700" fill="#0e2240">โหมดเครื่องคิดเลขผิด</text>
    <text x="54" y="65" font-size="8.6" font-weight="700" fill="#dc2626">RAD แทน DEG</text>
    <text x="26" y="84" font-size="8.6" fill="#475569">ค่า sin / cos / tan เพี้ยนทั้งข้อ</text>
    <text x="26" y="98" font-size="8.6" fill="#475569">พังหนักใน Statics &amp; Survey</text>
    <text x="26" y="111" font-size="8.3" font-weight="700" fill="#059669">✓ เช็กตัว "D" บนจอก่อนเริ่ม</text>

    <!-- Card 2 -->
    <rect x="209" y="34" width="182" height="84" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <circle cx="229" cy="54" r="12" fill="#dc2626"/>
    <text x="229" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">2</text>
    <text x="247" y="52" font-size="10" font-weight="700" fill="#0e2240">ผสมหน่วยแรงมั่ว</text>
    <text x="247" y="65" font-size="8.6" font-weight="700" fill="#dc2626">kN ↔ kgf ↔ ตัน ↔ MPa</text>
    <text x="219" y="84" font-size="8.6" fill="#475569">ลืมคูณ 9.81 หรือสลับ ksc/MPa</text>
    <text x="219" y="98" font-size="8.6" fill="#475569">คำตอบคลาด 10 เท่า (ตรงช้อยส์หลอก)</text>
    <text x="219" y="111" font-size="8.3" font-weight="700" fill="#059669">✓ แปลงเป็นหน่วยเดียวก่อนแทนสูตร</text>

    <!-- Card 3 -->
    <rect x="402" y="34" width="182" height="84" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <circle cx="422" cy="54" r="12" fill="#dc2626"/>
    <text x="422" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">3</text>
    <text x="440" y="52" font-size="10" font-weight="700" fill="#0e2240">ลืมคูณ Load Factor</text>
    <text x="440" y="65" font-size="8.6" font-weight="700" fill="#dc2626">1.4 DL + 1.7 LL (SDM)</text>
    <text x="412" y="84" font-size="8.6" fill="#475569">สับสนวิธี WSD กับ SDM</text>
    <text x="412" y="98" font-size="8.6" fill="#475569">หรือลืมคูณตัวคูณลดกำลัง φ</text>
    <text x="412" y="111" font-size="8.3" font-weight="700" fill="#059669">✓ ขีดเส้นคำว่า "กำลังประลัย/ใช้งาน"</text>

    <!-- Row 2: Cards 4, 5, 6 -->
    <!-- Card 4 -->
    <rect x="16" y="126" width="182" height="84" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <circle cx="36" cy="146" r="12" fill="#ea580c"/>
    <text x="36" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">4</text>
    <text x="54" y="144" font-size="10" font-weight="700" fill="#0e2240">อ่านโจทย์ข้ามคำปฏิเสธ</text>
    <text x="54" y="157" font-size="8.6" font-weight="700" fill="#c2410c">"ไม่ถูกต้อง" / "ยกเว้น"</text>
    <text x="26" y="176" font-size="8.6" fill="#475569">เห็นข้อ ก. ถูกแล้วรีบกดตอบทันที</text>
    <text x="26" y="190" font-size="8.6" fill="#475569">ทั้งที่โจทย์ถามหาข้อที่ "ผิด"</text>
    <text x="26" y="203" font-size="8.3" font-weight="700" fill="#059669">✓ อ่านประโยคท้ายโจทย์ 2 รอบ</text>

    <!-- Card 5 -->
    <rect x="209" y="126" width="182" height="84" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <circle cx="229" cy="146" r="12" fill="#ea580c"/>
    <text x="229" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">5</text>
    <text x="247" y="144" font-size="10" font-weight="700" fill="#0e2240">จมข้อยากเกิน 5 นาที</text>
    <text x="247" y="157" font-size="8.6" font-weight="700" fill="#c2410c">เสียดายไม่ยอมกดข้าม</text>
    <text x="219" y="176" font-size="8.6" fill="#475569">เสียเวลา 10 นาทีเพื่อ 1 คะแนน</text>
    <text x="219" y="190" font-size="8.6" fill="#475569">จนทำข้อง่ายช่วงท้าย 20 ข้อไม่ทัน</text>
    <text x="219" y="203" font-size="8.3" font-weight="700" fill="#059669">✓ เกิน 3 นาทีให้ Flag แล้วไปต่อ</text>

    <!-- Card 6 -->
    <rect x="402" y="126" width="182" height="84" rx="9" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
    <circle cx="422" cy="146" r="12" fill="#ea580c"/>
    <text x="422" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">6</text>
    <text x="440" y="144" font-size="10" font-weight="700" fill="#0e2240">ลืมบัตร / สายเกิน 15 นาที</text>
    <text x="440" y="157" font-size="8.6" font-weight="700" fill="#c2410c">หมดสิทธิ์เข้าห้องสอบทันที</text>
    <text x="412" y="176" font-size="8.6" fill="#475569">ลืมบัตร ปชช. ตัวจริง / รถติด</text>
    <text x="412" y="190" font-size="8.6" fill="#475569">นำเครื่องคิดเลขผิดรุ่นมาสอบ</text>
    <text x="412" y="203" font-size="8.3" font-weight="700" fill="#059669">✓ ถึงสนามสอบก่อนเวลา 45 นาที</text>
  </svg>
  `;

  const page56 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · การสอบและใบ กว.',
    badge: 'เจาะลึก',
    title: 'ข้อผิดพลาดยอดฮิตในวันสอบจริง',
    subtitle: 'เช็กลิสต์ป้องกัน 6 ความผิดพลาดที่ทำให้คนเก่งสอบไม่ผ่านทั้งที่ทำโจทย์เป็น',
    pageNum: '56',
    bodyHtml: `
      <div class="diagram-box">${p56Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:20%;">ช่วงเวลา</th>
              <th style="width:48%;">เช็กลิสต์ป้องกันความผิดพลาด (Pre-Flight Check)</th>
              <th style="width:32%;">ตัวเลข/เกณฑ์เตือนใจ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">คืนก่อนวันสอบ</td>
              <td>จัดกระเป๋าใส่บัตร ปชช. ตัวจริง, ใบนัดสอบ, เครื่องคิดเลขรุ่นอนุญาต (เช็กแบตฯ), นอนให้พออย่างน้อย 7 ชม.</td>
              <td>Casio fx-991 / fx-350<br/>(ไม่บันทึกสูตร)</td>
            </tr>
            <tr>
              <td class="col-key">เช้าวันสอบ</td>
              <td>เผื่อเวลาเดินทางและหาที่จอดรถ ถึงศูนย์สอบสภาวิศวกรล่วงหน้า ฝากมือถือและสมาร์ทวอทช์ให้เรียบร้อย</td>
              <td>ถึงก่อนเวลา <strong>30–45 นาที</strong><br/>(สายเกิน 15 นาที ห้ามเข้า)</td>
            </tr>
            <tr>
              <td class="col-key">นาทีแรกหน้าจอ</td>
              <td>รีเซ็ตเครื่องคิดเลขเป็นโหมด <strong>DEG (D)</strong> เขียนตารางเทียบหน่วยพื้นฐานไว้หัวกระดาษทดทันที</td>
              <td><span class="math">1 ton &approx; 9.81 kN</span><br/><span class="math">1 MPa &approx; 10.2 ksc</span></td>
            </tr>
            <tr>
              <td class="col-key">ระหว่างคำนวณ</td>
              <td>ตรวจวิธีออกแบบ (WSD vs SDM), เช็ก <span class="math">&phi;</span> (ดัด 0.90 / เฉือน 0.85 / เสาปลอกเดี่ยว 0.70), ตั้งงบเวลาต่อข้อ</td>
              <td>SDM: <span class="math">1.4D + 1.7L</span><br/>กฎข้าม: <strong>≤ 3 นาที/ข้อ</strong></td>
            </tr>
            <tr>
              <td class="col-key">10 นาทีสุดท้าย</td>
              <td>ไล่ตรวจ Navigator Grid ช่องสีขาว/เหลือง ตอบให้ครบ 100 ข้อ เช็กเครื่องหมายบวก-ลบก่อนกด Submit</td>
              <td>ตอบครบ <strong>100/100 ข้อ</strong><br/>(ไม่หักคะแนนตอบผิด)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'ก่อนกดปุ่มตรีโกณมิติทุกครั้ง ให้เหลือบดูสัญลักษณ์ <strong>"D" (DEG)</strong> บนมุมจอเครื่องคิดเลขเสมอ และอย่าลืมว่าข้อสอบช้อยส์มักใส่ <strong>คำตอบที่ลืมคูณ Load Factor หรือลืมแปลงหน่วย</strong> ไว้เป็นตัวลวงเสมอ!',
    },
  });

  /* ========================================================================
     PAGE 57: การสะสมหน่วย PDU และเลื่อนระดับ
     ======================================================================== */
  const p57Svg = `
  <svg viewBox="0 0 600 218" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p57-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="210" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="24" text-anchor="middle" font-size="12.2" font-weight="700" fill="#0e2240">เส้นทางความก้าวหน้าวิชาชีพวิศวกรโยธา (ภย. → สย. → วย.) &amp; การสะสมหน่วย PDU</text>

    <!-- Step 1: ภย. -->
    <rect x="18" y="100" width="154" height="72" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
    <rect x="18" y="100" width="154" height="22" rx="10" fill="#2563eb"/>
    <text x="95" y="114.5" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">ภาคีวิศวกร (ภย.)</text>
    <text x="95" y="137" text-anchor="middle" font-size="9" font-weight="600" fill="#0e2240">จบ วศ.บ. + สอบผ่าน 8 วิชา</text>
    <text x="95" y="151" text-anchor="middle" font-size="8.5" fill="#475569">ออกแบบ ≤4 ชั้น · คุมงาน ≤8 ชั้น</text>
    <text x="95" y="164" text-anchor="middle" font-size="8.3" font-weight="700" fill="#1d4ed8">เริ่มจดบัญชีผลงานตั้งแต่ปีที่ 1</text>

    <!-- Bridge 1->2 -->
    <path d="M 174 128 L 218 98" stroke="#0e2240" stroke-width="2" fill="none" marker-end="url(#p57-arr)"/>
    <rect x="148" y="42" width="122" height="44" rx="7" fill="#fff7ed" stroke="#fdba74" stroke-width="1.1"/>
    <text x="209" y="56" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c2410c">เงื่อนไขเลื่อนเป็น สย.</text>
    <text x="209" y="69" text-anchor="middle" font-size="8.3" fill="#334155">ทำงาน ≥ 3 ปี + บัญชีผลงาน</text>
    <text x="209" y="81" text-anchor="middle" font-size="8.3" fill="#334155">+ สอบสัมภาษณ์/ข้อเขียน</text>

    <!-- Step 2: สย. -->
    <rect x="222" y="92" width="156" height="80" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
    <rect x="222" y="92" width="156" height="22" rx="10" fill="#ea580c"/>
    <text x="300" y="106.5" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">สามัญวิศวกร (สย.)</text>
    <text x="300" y="129" text-anchor="middle" font-size="9" font-weight="600" fill="#0e2240">ออกแบบ-คุมงานขนาดใหญ่</text>
    <text x="300" y="143" text-anchor="middle" font-size="8.5" fill="#475569">วางโครงการ / พิจารณาตรวจสอบ</text>
    <text x="300" y="157" text-anchor="middle" font-size="8.5" fill="#475569">เซ็นรับรองผลงานให้รุ่นน้อง ภย.</text>
    <text x="300" y="168" text-anchor="middle" font-size="8.2" font-weight="700" fill="#c2410c">สะสมผลงานเด่นระดับสูงต่อเนื่อง</text>

    <!-- Bridge 2->3 -->
    <path d="M 380 116 L 424 86" stroke="#0e2240" stroke-width="2" fill="none" marker-end="url(#p57-arr)"/>
    <rect x="352" y="38" width="126" height="44" rx="7" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.1"/>
    <text x="415" y="52" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">เงื่อนไขเลื่อนเป็น วย.</text>
    <text x="415" y="65" text-anchor="middle" font-size="8.3" fill="#334155">เป็น สย. ≥ 5 ปี + ผลงานดีเด่น</text>
    <text x="415" y="77" text-anchor="middle" font-size="8.3" fill="#334155">+ สอบสัมภาษณ์/นำเสนอผลงาน</text>

    <!-- Step 3: วย. -->
    <rect x="428" y="62" width="154" height="110" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <rect x="428" y="62" width="154" height="24" rx="10" fill="#0e2240"/>
    <text x="505" y="77.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fde047">★ วุฒิวิศวกร (วย.)</text>
    <text x="505" y="102" text-anchor="middle" font-size="9.2" font-weight="700" fill="#065f46">ระดับสูงสุดของวิชาชีพ</text>
    <text x="505" y="118" text-anchor="middle" font-size="8.5" fill="#334155">• ให้คำปรึกษา (สงวนเฉพาะ วย.)</text>
    <text x="505" y="132" text-anchor="middle" font-size="8.5" fill="#334155">• ออกแบบ/คุมงานไม่จำกัดขนาด</text>
    <text x="505" y="146" text-anchor="middle" font-size="8.5" fill="#334155">• ผู้ทรงคุณวุฒิตรวจสอบโครงการ</text>
    <text x="505" y="160" text-anchor="middle" font-size="8.5" fill="#334155">• รับรองผลงานผู้ขอเลื่อนระดับ</text>

    <!-- Continuous PDU/CPD Ribbon -->
    <rect x="18" y="182" width="564" height="22" rx="6" fill="#0e2240"/>
    <text x="300" y="196.5" text-anchor="middle" font-size="9.4" font-weight="700" fill="#ffffff">ตลอดเส้นทางอาชีพ: สะสมหน่วยความรู้ CPD / PDU ต่อเนื่อง (ใบอนุญาตมีอายุ 5 ปี · ต้องต่ออายุก่อนหมด)</text>
  </svg>
  `;

  const page57 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · การสอบและใบ กว.',
    badge: 'เจาะลึก',
    title: 'การสะสมหน่วย PDU และเลื่อนระดับ',
    subtitle: 'ระบบพัฒนาวิชาชีพต่อเนื่อง (CPD) และวิธีเก็บสะสมบัญชีผลงานให้เลื่อนเป็น สย.–วย. ได้ทันเวลา',
    pageNum: '57',
    bodyHtml: `
      <div class="diagram-box">${p57Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">หมวดกิจกรรม PDU / CPD</th>
              <th style="width:44%;">ตัวอย่างกิจกรรมที่นับหน่วยความรู้ได้</th>
              <th style="width:28%;">ประโยชน์หลัก</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. อบรม / สัมมนาวิชาการ</td>
              <td>หลักสูตรที่จัดโดยสภาวิศวกร วสท. หรือองค์กรแม่ข่ายที่รับรอง (ทั้งแบบออนไลน์และ Onsite)</td>
              <td>เก็บ PDU ง่ายและต่อเนื่องสุด ใช้ประกอบการต่ออายุใบ กว.</td>
            </tr>
            <tr>
              <td class="col-key">2. การศึกษาต่อ / วิจัย</td>
              <td>เรียนต่อระดับ ป.โท–ป.เอก วิศวกรรม ตีพิมพ์บทความวิชาการ หรือจดสิทธิบัตรนวัตกรรม</td>
              <td>ได้หน่วย PDU สูงและเพิ่มน้ำหนักผลงานขอเลื่อนระดับ</td>
            </tr>
            <tr>
              <td class="col-key">3. วิทยากร / กรรมการ</td>
              <td>การบรรยายถ่ายทอดความรู้ทางวิศวกรรม หรือร่วมเป็นอนุกรรมการมาตรฐาน/วิชาการ</td>
              <td>ยืนยันความเชี่ยวชาญเฉพาะทางระดับ สย. และ วย.</td>
            </tr>
            <tr>
              <td class="col-key">4. บัญชีผลงาน (Portfolio)</td>
              <td>รวบรวมผลงานออกแบบ/คุมงาน/ทดสอบ ตั้งแต่วันแรกที่ทำงาน พร้อมรายละเอียดบทบาทหน้าที่ชัดเจน</td>
              <td><strong>หลักฐานสำคัญที่สุด</strong> ในการยื่นเลื่อนระดับ ภย.→สย.→วย.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">วิธีจดบันทึกผลงานตั้งแต่ปีที่ 1</div>
          <p>สร้างแฟ้มรายโครงการเก็บ <strong>รายการคำนวณ แบบก่อสร้าง ภาพถ่ายหน้างาน และเอกสารแสดงขอบเขตหน้าที่</strong> พร้อมขอให้ <strong>สย. หรือ วย.</strong> ที่ดูแลงานลงนามรับรองบัญชีผลงานไว้ทันทีที่จบโครงการ</p>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">ข้อควรระวังเรื่องอายุใบอนุญาต</div>
          <p>ใบอนุญาต กว. มีอายุคราวละ <strong>5 ปี</strong> ควรยื่นขอต่ออายุล่วงหน้าก่อนหมดอายุ (ยื่นได้ก่อนหมด 60 วัน) หากปล่อยขาดอายุจะไม่สามารถเซ็นรับรองงานใดๆ ได้จนกว่าจะต่อเสร็จ</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'อย่าปล่อยให้ครบ <strong>3 ปี</strong> แล้วค่อยมานั่งรื้อหาเอกสารย้อนหลัง! หากเจ้านายหรือพี่เลี้ยง สย./วย. ย้ายงานไปก่อนจะตามลายเซ็นรับรองผลงานได้ยากมาก — ให้บันทึก <strong>บัญชีผลงาน + ขอรับรองเป็นระยะทุกโครงการ</strong> ตั้งแต่วันแรก',
    },
  });

  /* ========================================================================
     PAGE 58: พ.ร.บ.ควบคุมอาคาร พ.ศ. 2522
     ======================================================================== */
  const p58Svg = `
  <svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p58-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0e2240"/>
      </marker>
      <marker id="p58-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">ภาพตัดขวางข้อกำหนด พ.ร.บ.ควบคุมอาคาร 2522 &amp; กฎกระทรวง ฉ.55 (ระยะร่น · ที่ว่าง · ความสูง)</text>

    <!-- Sky & Ground -->
    <rect x="18" y="170" width="564" height="10" fill="#cbd5e1"/>
    <line x1="18" y1="170" x2="582" y2="170" stroke="#334155" stroke-width="1.8"/>

    <!-- Public Road (Left) -->
    <rect x="18" y="168" width="136" height="14" fill="#475569"/>
    <line x1="86" y1="168" x2="86" y2="182" stroke="#facc15" stroke-width="1.8" stroke-dasharray="3 2"/>
    <text x="86" y="196" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">ถนนสาธารณะ (กว้าง W)</text>

    <!-- Road Centerline & 2:1 Height Limit Line -->
    <line x1="86" y1="38" x2="86" y2="168" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/>
    <text x="51" y="52" text-anchor="middle" font-size="8.2" fill="#475569">แนวกึ่งกลางถนน</text>
    <!-- 2:1 envelope line from opposite road edge (x=18, y=170) to (x=280, y=38) -->
    <line x1="18" y1="170" x2="318" y2="34" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>
    <rect x="108" y="42" width="166" height="28" rx="5" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
    <text x="191" y="54" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">เพดานความสูงอาคาร (H)</text>
    <text x="191" y="65.5" text-anchor="middle" font-size="8" fill="#7f1d1d">ไม่เกิน 2 เท่าของระยะแนวราบ (2:1)</text>

    <!-- Lot Boundary Lines -->
    <line x1="154" y1="125" x2="154" y2="184" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 2"/>
    <text x="154" y="196" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">แนวเขตที่ดินหน้า</text>

    <line x1="560" y1="70" x2="560" y2="184" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 2"/>
    <text x="546" y="196" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">แนวเขตที่ดินหลัง/ข้าง</text>

    <!-- Front Open Space (Green) -->
    <rect x="154" y="164" width="90" height="6" fill="#22c55e"/>
    <!-- Rear Open Space (Green) -->
    <rect x="440" y="164" width="120" height="6" fill="#22c55e"/>

    <!-- Building Mass -->
    <rect x="244" y="72" width="196" height="98" fill="#dbeafe" stroke="#0e2240" stroke-width="1.8"/>
    <!-- Floors -->
    <line x1="244" y1="104" x2="440" y2="104" stroke="#64748b" stroke-width="1"/>
    <line x1="244" y1="136" x2="440" y2="136" stroke="#64748b" stroke-width="1"/>
    <!-- Windows -->
    <g fill="#ffffff" stroke="#1e3a5f" stroke-width="1">
      <rect x="262" y="81" width="28" height="15"/><rect x="306" y="81" width="28" height="15"/><rect x="350" y="81" width="28" height="15"/><rect x="394" y="81" width="28" height="15"/>
      <rect x="262" y="113" width="28" height="15"/><rect x="306" y="113" width="28" height="15"/><rect x="350" y="113" width="28" height="15"/><rect x="394" y="113" width="28" height="15"/>
      <rect x="262" y="145" width="28" height="15"/><rect x="306" y="145" width="28" height="15"/><rect x="394" y="145" width="28" height="15"/>
    </g>
    <rect x="352" y="145" width="24" height="25" fill="#1e3a5f"/>

    <!-- Dimension Arrows -->
    <!-- Front Setback -->
    <line x1="158" y1="148" x2="240" y2="148" stroke="#0e2240" stroke-width="1.3" marker-start="url(#p58-arr)" marker-end="url(#p58-arr)"/>
    <text x="199" y="139" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">ระยะร่นหน้า</text>
    <text x="199" y="159" text-anchor="middle" font-size="8" fill="#475569">(ตามความกว้างถนน)</text>

    <!-- Side/Rear Setback -->
    <line x1="444" y1="112" x2="556" y2="112" stroke="#dc2626" stroke-width="1.3" marker-start="url(#p58-red)" marker-end="url(#p58-red)"/>
    <rect x="448" y="84" width="104" height="24" rx="4" fill="#fff7ed" stroke="#fdba74" stroke-width="0.9"/>
    <text x="500" y="95" text-anchor="middle" font-size="8.2" font-weight="700" fill="#c2410c">ระยะร่นมีช่องเปิด</text>
    <text x="500" y="105" text-anchor="middle" font-size="7.8" fill="#7c2d12">≥2 ม.(H≤9ม.) / ≥3 ม.</text>

    <!-- Open Space Badge -->
    <rect x="446" y="128" width="108" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.1"/>
    <text x="500" y="141" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">ที่ว่างไร้สิ่งปกคลุม</text>
    <text x="500" y="154" text-anchor="middle" font-size="8.2" font-weight="700" fill="#15803d">≥30% พัก / ≥10% พาณิชย์</text>

    <!-- Bottom Legend -->
    <text x="300" y="213" text-anchor="middle" font-size="8.6" font-weight="600" fill="#475569">ผนังทึบ (ไม่มีช่องเปิด) ร่นจากแนวเขตที่ดิน ≥ 0.50 ม. (หรือชิดเขตได้เมื่อได้รับหนังสือยินยอมจากเจ้าของที่ดินข้างเคียง)</text>
  </svg>
  `;

  const page58 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กฎหมายและจรรยาบรรณ',
    badge: 'เจาะลึก',
    title: 'พ.ร.บ.ควบคุมอาคาร พ.ศ. 2522',
    subtitle: 'หลักเกณฑ์ระยะร่น ที่ว่างอันปราศจากสิ่งปกคลุม และใบอนุญาตสำคัญที่วิศวกรโยธาต้องรู้',
    pageNum: '58',
    bodyHtml: `
      <div class="diagram-box">${p58Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">หัวข้อตามกฎหมาย</th>
              <th style="width:44%;">สาระสำคัญ / ข้อกำหนดตัวเลข</th>
              <th style="width:28%;">ประเด็นออกสอบ กว.</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ใบอนุญาตก่อสร้าง (อ.1)</td>
              <td>ต้องขออนุญาตจากเจ้าพนักงานท้องถิ่นก่อนก่อสร้าง ดัดแปลง รื้อถอน หรือเคลื่อนย้ายอาคาร (หรือยื่นแจ้งตาม ม.39 ทวิ)</td>
              <td>สร้างโดยไม่ได้รับอนุญาต ผิดอาญา + สั่งระงับ/รื้อถอนได้</td>
            </tr>
            <tr>
              <td class="col-key">ที่ว่างอันปราศจากสิ่งปกคลุม</td>
              <td><strong>อาคารพักอาศัย ≥ 30%</strong> ของพื้นที่ดิน · <strong>อาคารพาณิชย์/โรงงาน/คลังสินค้า ≥ 10%</strong> ของพื้นที่ดิน</td>
              <td>ตัวเลข 30% vs 10% ออกสอบบ่อยมาก</td>
            </tr>
            <tr>
              <td class="col-key">ระยะร่นแนวเขตที่ดิน &amp; ถนน</td>
              <td>ผนังมีช่องเปิด: สูง ≤9 ม. ร่น <strong>≥2 ม.</strong> / สูง >9–23 ม. ร่น <strong>≥3 ม.</strong> · ถนนกว้าง &lt;6 ม. ร่นจากกึ่งกลางถนน <strong>≥3 ม.</strong></td>
              <td>ความสูงอาคารต้องไม่เกิน 2 เท่าของระยะแนวราบ (2:1)</td>
            </tr>
            <tr>
              <td class="col-key">การแต่งตั้งผู้ควบคุมงาน</td>
              <td>เจ้าของอาคารต้องแจ้งชื่อผู้ควบคุมงานพร้อม<strong>หนังสือยินยอม</strong>ต่อเจ้าพนักงานท้องถิ่นก่อนเริ่มก่อสร้าง</td>
              <td>ผู้ควบคุมงานจะเป็นเจ้าของอาคารเองก็ได้หากมีใบอนุญาต</td>
            </tr>
            <tr>
              <td class="col-key">ใบรับรองการก่อสร้าง (อ.6)</td>
              <td>สำหรับ<strong>อาคารควบคุมการใช้</strong> (เช่น โรงแรม โรงพยาบาล ห้างสรรพสินค้า โรงมหรสพ) ต้องตรวจรับรองก่อนเปิดใช้</td>
              <td>ห้ามใช้อาคารก่อนได้ อ.6 · ต่างจาก อ.1 (ขอสร้าง)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ',
      html: 'จำคู่ใบอนุญาตและเลขที่ว่างให้ขึ้นใจ: <strong>แบบ อ.1</strong> = ใบอนุญาตก่อสร้าง/ดัดแปลง/รื้อถอน · <strong>แบบ อ.6</strong> = ใบรับรองการก่อสร้าง (อาคารควบคุมการใช้) · ที่ว่างไร้สิ่งปกคลุม <strong>≥ 30% พักอาศัย</strong> และ <strong>≥ 10% พาณิชย์</strong>',
    },
  });

  /* ========================================================================
     PAGE 59: กฎกระทรวงสิ่งอำนวยความสะดวก
     ======================================================================== */
  const p59Svg = `
  <svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p59-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1d4ed8"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">แบบขยายขนาดมาตรฐานสิ่งอำนวยความสะดวกผู้พิการและผู้สูงอายุ (Universal Design)</text>

    <!-- LEFT PANEL: RAMP ELEVATION -->
    <rect x="16" y="34" width="318" height="176" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.3"/>
    <text x="175" y="51" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e40af">1. ทางลาดและราวจับ (Ramp &amp; Handrail)</text>

    <!-- Ramp structure -->
    <polygon points="34,174 228,174 228,136 318,136 318,174" fill="#e2e8f0" stroke="#0e2240" stroke-width="1.6"/>
    <!-- Slope top surface highlight -->
    <line x1="34" y1="174" x2="228" y2="136" stroke="#2563eb" stroke-width="2.5"/>
    <!-- Handrail (parallel above ramp) -->
    <line x1="26" y1="142" x2="228" y2="102" stroke="#ea580c" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="228" y1="102" x2="314" y2="102" stroke="#ea580c" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Handrail posts -->
    <line x1="56" y1="169" x2="56" y2="136" stroke="#ea580c" stroke-width="1.6"/>
    <line x1="142" y1="153" x2="142" y2="119" stroke="#ea580c" stroke-width="1.6"/>
    <line x1="228" y1="136" x2="228" y2="102" stroke="#ea580c" stroke-width="1.6"/>
    <line x1="306" y1="136" x2="306" y2="102" stroke="#ea580c" stroke-width="1.6"/>

    <!-- Slope callout -->
    <rect x="64" y="64" width="118" height="30" rx="5" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
    <text x="123" y="76.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">ความลาดชัน ≤ 1 : 12</text>
    <text x="123" y="88.5" text-anchor="middle" font-size="8.2" fill="#334155">(กว้างสุทธิ ≥ 0.90 ม.)</text>

    <!-- Handrail height arrow -->
    <line x1="276" y1="104" x2="276" y2="134" stroke="#1d4ed8" stroke-width="1.2" marker-start="url(#p59-arr)" marker-end="url(#p59-arr)"/>
    <text x="276" y="96" text-anchor="middle" font-size="8.3" font-weight="700" fill="#c2410c">ราวจับสูง 0.80–0.90 ม.</text>

    <!-- Landing width arrow -->
    <line x1="232" y1="185" x2="314" y2="185" stroke="#1d4ed8" stroke-width="1.2" marker-start="url(#p59-arr)" marker-end="url(#p59-arr)"/>
    <text x="273" y="198" text-anchor="middle" font-size="8.4" font-weight="700" fill="#0e2240">ชานพัก ≥ 1.50 ม.</text>
    <text x="126" y="198" text-anchor="middle" font-size="8.2" fill="#475569">ผิวกันลื่น + ขอบกันตก ≥ 5 ซม.</text>

    <!-- RIGHT PANEL: ACCESSIBLE TOILET PLAN -->
    <rect x="346" y="34" width="238" height="176" rx="10" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.3"/>
    <text x="465" y="51" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065f46">2. ห้องส้วม &amp; ประตู (Floor Plan)</text>

    <!-- Toilet Room Walls -->
    <rect x="366" y="64" width="136" height="122" fill="#f8fafc" stroke="#0e2240" stroke-width="3.2"/>
    <!-- Door opening on right wall -->
    <rect x="500" y="128" width="5" height="44" fill="#ffffff"/>
    <!-- Outward swinging door -->
    <line x1="503" y1="128" x2="544" y2="128" stroke="#0e2240" stroke-width="2.4"/>
    <path d="M 544 128 A 41 41 0 0 1 503 169" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 2"/>

    <!-- Toilet fixture (top-left) -->
    <rect x="372" y="72" width="14" height="24" rx="2" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
    <ellipse cx="399" cy="84" rx="13" ry="10" fill="#ffffff" stroke="#334155" stroke-width="1.2"/>
    <!-- Grab bar -->
    <line x1="370" y1="68" x2="416" y2="68" stroke="#ea580c" stroke-width="2.2"/>
    <!-- Sink (top-right) -->
    <rect x="464" y="68" width="32" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>

    <!-- Turning Circle Ø 1.50m -->
    <circle cx="436" cy="132" r="39" fill="#d1fae5" fill-opacity="0.55" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/>
    <line x1="400" y1="132" x2="472" y2="132" stroke="#1d4ed8" stroke-width="1.2" marker-start="url(#p59-arr)" marker-end="url(#p59-arr)"/>
    <text x="436" y="126" text-anchor="middle" font-size="8.8" font-weight="700" fill="#065f46">วงหมุนรถเข็น</text>
    <text x="436" y="145" text-anchor="middle" font-size="9.2" font-weight="700" fill="#1d4ed8">Ø ≥ 1.50 ม.</text>

    <!-- Door Clear Width Callout -->
    <text x="546" y="114" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0e2240">ประตูเปิดออก</text>
    <text x="546" y="124" text-anchor="middle" font-size="8.3" font-weight="700" fill="#dc2626">กว้าง ≥ 0.80 ม.</text>
    <text x="546" y="182" text-anchor="middle" font-size="7.8" fill="#475569">มือจับก้านโยก</text>
    <text x="546" y="193" text-anchor="middle" font-size="7.8" fill="#475569">ไม่มีธรณีประตู</text>

    <text x="434" y="201" text-anchor="middle" font-size="8" font-weight="600" fill="#065f46">โถส้วมสูง 0.45–0.50 ม. + ราวจับ</text>
  </svg>
  `;

  const page59 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กฎหมายและจรรยาบรรณ',
    badge: 'เจาะลึก',
    title: 'กฎกระทรวงสิ่งอำนวยความสะดวก',
    subtitle: 'มิติตัวเลขมาตรฐานสำหรับผู้พิการและผู้สูงอายุในอาคารสาธารณะ (พ.ศ. 2548 & แก้ไข 2564)',
    pageNum: '59',
    bodyHtml: `
      <div class="diagram-box">${p59Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">องค์ประกอบอาคาร</th>
              <th style="width:36%;">มิติตัวเลขมาตรฐานตามกฎหมาย</th>
              <th style="width:40%;">รายละเอียดสำคัญที่ออกสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ทางลาด (Ramp)</td>
              <td>ความลาดชัน <strong>≤ 1 : 12</strong> · กว้างสุทธิ <strong>≥ 0.90 ม.</strong></td>
              <td>ชานพักหัว-ท้าย ≥ 1.50 ม. · ทางลาดยาว ≥ 6 ม. ต้องมีชานพักคั่น (ฉบับ 2564 กว้าง ≥ 1.50 ม. กรณียาว ≥ 6 ม.)</td>
            </tr>
            <tr>
              <td class="col-key">ราวจับ (Handrail)</td>
              <td>สูงจากพื้น <strong>0.80 – 0.90 ม.</strong> · ขนาด Ø 3–4 ซม.</td>
              <td>ต้องยื่นปลายราวจับเลยจุดเริ่ม/สิ้นสุด ≥ 30 ซม. และโค้งงอเก็บปลายเข้าผนังป้องกันเกี่ยวเสื้อ</td>
            </tr>
            <tr>
              <td class="col-key">ประตู (Door)</td>
              <td>ความกว้างเปิดโล่งสุทธิ <strong>≥ 0.80 ม.</strong> (ทางเข้าหลัก ≥ 0.90 ม.)</td>
              <td>ใช้มือจับชนิดก้านโยก/ผลัก (<strong>ห้ามใช้ลูกบิดกลม</strong>) · ไม่มีธรณีประตู หรือขอบสูงไม่เกิน 2 ซม. ปาดลาด</td>
            </tr>
            <tr>
              <td class="col-key">ห้องส้วมผู้พิการ</td>
              <td>พื้นที่ว่างหมุนรถเข็น <strong>Ø ≥ 1.50 ม.</strong></td>
              <td>ประตูต้องเป็น<strong>บานเปิดออกหรือบานเลื่อน</strong> (ปลดล็อกจากด้านนอกได้ยามฉุกเฉิน) · โถสูง 0.45–0.50 ม.</td>
            </tr>
            <tr>
              <td class="col-key">ลิฟต์ &amp; ที่จอดรถ</td>
              <td>ลิฟต์ ≥ <strong>1.10×1.40 ม.</strong> (ประตู ≥ 0.90 ม.)<br/>ที่จอดรถ ≥ <strong>2.40 + 1.00 ม. × 6.00 ม.</strong></td>
              <td>ปุ่มกดลิฟต์สูง 0.90–1.20 ม. มีอักษรเบรลล์และเสียงบอกชั้น · ที่จอดรถอยู่ใกล้ทางเข้าและมีสัญลักษณ์ชัดเจน</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'ชุดตัวเลขทอง Universal Design ที่ต้องท่องขึ้นใจ: ทางลาด <strong>1 : 12</strong> · กว้าง <strong>≥ 0.90 ม.</strong> · ราวจับ <strong>0.80–0.90 ม.</strong> · ประตูเปิดโล่ง <strong>≥ 0.80 ม.</strong> (ห้ามลูกบิดกลม) · วงหมุนรถเข็นในห้องน้ำ <strong>Ø 1.50 ม.</strong>',
    },
  });

  /* ========================================================================
     PAGE 60: บทลงโทษทางวินัยเมื่อละเมิดจรรยาบรรณ
     ======================================================================== */
  const p60Svg = `
  <svg viewBox="0 0 600 218" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p60-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#991b1b"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="210" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="24" text-anchor="middle" font-size="12.2" font-weight="700" fill="#0e2240">บันไดบทลงโทษทางวินัย 4 ระดับ (พ.ร.บ.วิศวกร พ.ศ. 2542 มาตรา 61)</text>

    <!-- Escalation diagonal arrow behind/above steps -->
    <line x1="40" y1="118" x2="430" y2="38" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#p60-arr)"/>
    <text x="176" y="64" transform="rotate(-11.5 176 64)" font-size="9" font-weight="700" fill="#dc2626">ระดับความรุนแรงของความผิดเพิ่มขึ้น ↗</text>

    <!-- Tier 1: ตักเตือน -->
    <rect x="20" y="138" width="128" height="62" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.6"/>
    <rect x="20" y="138" width="128" height="20" rx="8" fill="#eab308"/>
    <text x="84" y="151.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ระดับ 1 · ตักเตือน</text>
    <text x="84" y="172" text-anchor="middle" font-size="8.6" font-weight="600" fill="#713f12">ความผิดเล็กน้อย</text>
    <text x="84" y="186" text-anchor="middle" font-size="8.1" fill="#475569">ว่ากล่าวเป็นลายลักษณ์อักษร</text>

    <!-- Tier 2: ภาคทัณฑ์ -->
    <rect x="162" y="110" width="132" height="90" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.6"/>
    <rect x="162" y="110" width="132" height="20" rx="8" fill="#f97316"/>
    <text x="228" y="123.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ระดับ 2 · ภาคทัณฑ์</text>
    <text x="228" y="146" text-anchor="middle" font-size="8.8" font-weight="600" fill="#c2410c">ทำทัณฑ์บนห้ามทำผิดซ้ำ</text>
    <text x="228" y="162" text-anchor="middle" font-size="8.2" fill="#475569">บันทึกประวัติทางวินัย</text>
    <text x="228" y="176" text-anchor="middle" font-size="8.2" fill="#475569">ยังประกอบวิชาชีพได้ปกติ</text>
    <text x="228" y="190" text-anchor="middle" font-size="8" fill="#9a3412">แต่หากซ้ำโทษจะหนักขึ้น</text>

    <!-- Tier 3: พักใช้ใบอนุญาต -->
    <rect x="308" y="80" width="134" height="120" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.6"/>
    <rect x="308" y="80" width="134" height="22" rx="8" fill="#ef4444"/>
    <text x="375" y="94.5" text-anchor="middle" font-size="9.4" font-weight="700" fill="#ffffff">ระดับ 3 · พักใช้ใบอนุญาต</text>
    <text x="375" y="119" text-anchor="middle" font-size="9.2" font-weight="700" fill="#dc2626">ไม่เกิน 5 ปี</text>
    <text x="375" y="136" text-anchor="middle" font-size="8.2" fill="#334155">ห้ามประกอบวิชาชีพควบคุม</text>
    <text x="375" y="150" text-anchor="middle" font-size="8.2" fill="#334155">ตลอดระยะเวลาที่ถูกพักใช้</text>
    <text x="375" y="168" text-anchor="middle" font-size="8.1" font-weight="600" fill="#991b1b">ฝ่าฝืนทำงาน = โทษอาญา</text>
    <text x="375" y="182" text-anchor="middle" font-size="8" fill="#7f1d1d">(จำคุก ≤3 ปี / ปรับ ≤60,000)</text>

    <!-- Tier 4: เพิกถอนใบอนุญาต -->
    <rect x="456" y="46" width="128" height="154" rx="8" fill="#450a0a" stroke="#991b1b" stroke-width="1.8"/>
    <rect x="456" y="46" width="128" height="24" rx="8" fill="#991b1b"/>
    <text x="520" y="61.5" text-anchor="middle" font-size="9.4" font-weight="700" fill="#ffffff">ระดับ 4 · เพิกถอน</text>
    <text x="520" y="88" text-anchor="middle" font-size="9.2" font-weight="700" fill="#fde047">โทษสูงสุดทางวินัย</text>
    <text x="520" y="106" text-anchor="middle" font-size="8.3" fill="#fee2e2">สิ้นสุดสิทธิ์ใบอนุญาต กว.</text>
    <text x="520" y="121" text-anchor="middle" font-size="8.3" fill="#fee2e2">เช่น รับจ้างเซ็น/ทุจริต</text>
    <text x="520" y="136" text-anchor="middle" font-size="8.3" fill="#fee2e2">ประมาทร้ายแรงถึงชีวิต</text>
    <rect x="466" y="150" width="108" height="38" rx="5" fill="#7f1d1d"/>
    <text x="520" y="165" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fef08a">ขอรับใบอนุญาตใหม่ได้</text>
    <text x="520" y="179" text-anchor="middle" font-size="8.4" font-weight="700" fill="#ffffff">หลังพ้นกำหนด 5 ปี</text>
  </svg>
  `;

  const page60 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กฎหมายและจรรยาบรรณ',
    badge: 'เจาะลึก',
    title: 'บทลงโทษทางวินัยเมื่อละเมิดจรรยาบรรณ',
    subtitle: 'ขั้นตอนการสอบสวน สิทธิการชี้แจง-อุทธรณ์ และผลกระทบของโทษทั้ง 4 ระดับตาม พ.ร.บ.วิศวกร 2542',
    pageNum: '60',
    bodyHtml: `
      <div class="diagram-box">${p60Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">ขั้นตอนกระบวนการ</th>
              <th style="width:46%;">รายละเอียดการดำเนินการ</th>
              <th style="width:30%;">กำหนดเวลา / ผลทางกฎหมาย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. การกล่าวหา / กล่าวโทษ</td>
              <td>ผู้เสียหาย (กล่าวหา) หรือกรรมการ/บุคคลอื่น (กล่าวโทษ) ยื่นเรื่องต่อสภาวิศวกรเมื่อพบการผิดจรรยาบรรณ</td>
              <td>อายุความ <strong>1 ปี</strong> นับแต่รู้เรื่องและรู้ตัว (แต่ไม่เกิน <strong>3 ปี</strong> นับแต่วันทำผิด)</td>
            </tr>
            <tr>
              <td class="col-key">2. การสอบสวนข้อเท็จจริง</td>
              <td><strong>คณะกรรมการจรรยาบรรณ</strong> ตั้งคณะอนุกรรมการสอบสวน รวบรวมพยานเอกสารและพยานบุคคล</td>
              <td>ต้องแจ้งข้อกล่าวหาให้วิศวกรผู้ถูกกล่าวหาทราบเป็นหนังสือ</td>
            </tr>
            <tr>
              <td class="col-key">3. สิทธิชี้แจงแก้ข้อกล่าวหา</td>
              <td>ผู้ถูกกล่าวหามีสิทธิทำคำชี้แจงและยื่นหลักฐาน (รายการคำนวณ, Site Log, หนังสือสั่งหยุดงาน) ต่อคณะกรรมการฯ</td>
              <td>ยื่นคำชี้แจงภายใน <strong>15 วัน</strong> นับแต่วันได้รับแจ้งข้อกล่าวหา</td>
            </tr>
            <tr>
              <td class="col-key">4. คำวินิจฉัย &amp; สิทธิอุทธรณ์</td>
              <td>คณะกรรมการจรรยาบรรณชี้ขาด (ยกคำร้อง หรือลงโทษ 1 ใน 4 ระดับ) หากไม่เห็นด้วยยื่นอุทธรณ์ต่อ <strong>คณะกรรมการสภาวิศวกร</strong></td>
              <td>ยื่นอุทธรณ์ภายใน <strong>30 วัน</strong> นับแต่วันได้รับแจ้งคำวินิจฉัย</td>
            </tr>
            <tr>
              <td class="col-key">5. ผลเมื่อถูกพักใช้/เพิกถอน</td>
              <td>ห้ามลงนามหรือประกอบวิชาชีพควบคุมโดยเด็ดขาด หากถูกเพิกถอนจะยื่นขอใบอนุญาตใหม่ได้เมื่อพ้น 5 ปี</td>
              <td>ฝ่าฝืนทำงานผิด <strong>ม.71</strong> จำคุก ≤3 ปี หรือปรับ ≤60,000 บาท</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ',
      html: 'จำชุดตัวเลขกระบวนการวินัยให้แม่น: โทษมี <strong>4 ระดับ</strong> (ตักเตือน · ภาคทัณฑ์ · พักใช้ <strong>≤ 5 ปี</strong> · เพิกถอน) · สิทธิชี้แจงภายใน <strong>15 วัน</strong> · อุทธรณ์ภายใน <strong>30 วัน</strong> · ถูกเพิกถอนขอใหม่ได้เมื่อพ้น <strong>5 ปี</strong>',
    },
  });

  /* ========================================================================
     PAGE 61: การรับรองรายการคำนวณและเซ็นคุมงาน
     ======================================================================== */
  const p61Svg = `
  <svg viewBox="0 0 600 220" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p61-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="212" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">เปรียบเทียบหน้าที่และความรับผิด: ผู้ออกแบบและคำนวณ vs ผู้ควบคุมงาน</text>

    <!-- LEFT: DESIGNER -->
    <rect x="16" y="34" width="248" height="172" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
    <rect x="16" y="34" width="248" height="26" rx="10" fill="#2563eb"/>
    <text x="140" y="51" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">วิศวกรผู้ออกแบบและคำนวณ</text>
    <text x="28" y="77" font-size="9.2" font-weight="700" fill="#1e40af">ขอบเขตความรับผิดชอบหลัก:</text>
    <text x="28" y="93" font-size="8.7" fill="#334155">• คำนวณความมั่นคงแข็งแรงตามมาตรฐาน วสท.</text>
    <text x="28" y="108" font-size="8.7" fill="#334155">• ระบุสเปกวัสดุ (f'c, fy, กำลังรับน้ำหนักดิน)</text>
    <text x="28" y="123" font-size="8.7" fill="#334155">• ลงนามรับรองในแบบ + รายการคำนวณ</text>
    <text x="28" y="138" font-size="8.7" fill="#334155">• แนบสำเนาใบ กว. ที่ยังไม่หมดอายุ</text>
    <rect x="26" y="150" width="228" height="46" rx="6" fill="#dbeafe" stroke="#93c5fd" stroke-width="1"/>
    <text x="140" y="164" text-anchor="middle" font-size="8.7" font-weight="700" fill="#1e3a5f">จุดเสี่ยงต้องระวัง:</text>
    <text x="140" y="177" text-anchor="middle" font-size="8.2" fill="#1e40af">หากหน้างานเปลี่ยนแบบโดยไม่แจ้งผู้ออกแบบ</text>
    <text x="140" y="189" text-anchor="middle" font-size="8.2" fill="#1e40af">ต้องออกแบบ/คำนวณทบทวนใหม่เป็นลายลักษณ์อักษร</text>

    <!-- CENTER CONNECTOR -->
    <rect x="272" y="72" width="56" height="92" rx="8" fill="#0e2240"/>
    <text x="300" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fde047">ยื่น อ.1</text>
    <text x="300" y="111" text-anchor="middle" font-size="7.8" fill="#e2e8f0">เจ้าพนักงาน</text>
    <text x="300" y="123" text-anchor="middle" font-size="7.8" fill="#e2e8f0">ท้องถิ่น</text>
    <line x1="280" y1="133" x2="320" y2="133" stroke="#64748b" stroke-width="1"/>
    <text x="300" y="146" text-anchor="middle" font-size="7.8" font-weight="600" fill="#93c5fd">ตรวจตรง</text>
    <text x="300" y="157" text-anchor="middle" font-size="7.8" font-weight="600" fill="#93c5fd">ขอบเขต กว.</text>
    <line x1="264" y1="118" x2="270" y2="118" stroke="#0e2240" stroke-width="1.8"/>
    <line x1="328" y1="118" x2="334" y2="118" stroke="#0e2240" stroke-width="1.8"/>

    <!-- RIGHT: SITE SUPERVISOR -->
    <rect x="336" y="34" width="248" height="172" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
    <rect x="336" y="34" width="248" height="26" rx="10" fill="#ea580c"/>
    <text x="460" y="51" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">วิศวกรผู้ควบคุมงานก่อสร้าง</text>
    <text x="348" y="77" font-size="9.2" font-weight="700" fill="#c2410c">ขอบเขตความรับผิดชอบหลัก:</text>
    <text x="348" y="93" font-size="8.7" fill="#334155">• ยื่น "หนังสือยินยอมเป็นผู้ควบคุมงาน"</text>
    <text x="348" y="108" font-size="8.7" fill="#334155">• คุมการก่อสร้างและวัสดุให้ถูกต้องตามแบบ</text>
    <text x="348" y="123" font-size="8.7" fill="#334155">• ตรวจเหล็ก/แบบหล่อ/ลูกปูน + จด Site Log</text>
    <text x="348" y="138" font-size="8.7" fill="#334155">• ดูแลความปลอดภัยขั้นตอนการก่อสร้าง</text>
    <rect x="346" y="150" width="228" height="46" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.1"/>
    <text x="460" y="164" text-anchor="middle" font-size="8.7" font-weight="700" fill="#dc2626">⚠ กฎเหล็กการถอนตัว:</text>
    <text x="460" y="177" text-anchor="middle" font-size="8.2" fill="#991b1b">ต้องทำ "หนังสือแจ้งบอกเลิกการคุมงาน"</text>
    <text x="460" y="189" text-anchor="middle" font-size="8.2" fill="#991b1b">ส่งเจ้าพนักงานท้องถิ่น (แจ้งปากเปล่าไม่พ้นผิด!)</text>
  </svg>
  `;

  const page61 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กฎหมายและจรรยาบรรณ',
    badge: 'เจาะลึก',
    title: 'การรับรองรายการคำนวณและเซ็นคุมงาน',
    subtitle: 'องค์ประกอบบังคับของรายการคำนวณโครงสร้าง สมุดคุมงาน และขั้นตอนถอนตัวที่ถูกกฎหมาย',
    pageNum: '61',
    bodyHtml: `
      <div class="diagram-box">${p61Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:26%;">เอกสารสำคัญ</th>
              <th style="width:46%;">รายการบังคับที่ต้องระบุให้ครบถ้วน</th>
              <th style="width:28%;">ข้อควรปฏิบัติทางกฎหมาย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">รายการคำนวณโครงสร้าง<br/>(ส่วนข้อมูลทั่วไป)</td>
              <td>ชื่อโครงการ สถานที่ ประเภทอาคาร มาตรฐานออกแบบอ้างอิง (วสท./ACI/มยผ.) คุณสมบัติวัสดุ (<span class="math">f'<sub>c</sub>, f<sub>y</sub></span>) และกำลังรับน้ำหนักดิน</td>
              <td>ต้องสอดคล้องกับแบบก่อสร้าง 100% ทุกจุด</td>
            </tr>
            <tr>
              <td class="col-key">รายการคำนวณโครงสร้าง<br/>(ส่วนวิเคราะห์-ออกแบบ)</td>
              <td>น้ำหนักบรรทุก (DL, LL, ลม, แผ่นดินไหว) Load Combinations แบบจำลองโครงสร้าง รายการคำนวณพื้น คาน เสา บันได และฐานราก</td>
              <td>ลงนามผู้ออกแบบ + เลขใบ กว. + วัน/เดือน/ปี ครบถ้วน</td>
            </tr>
            <tr>
              <td class="col-key">หนังสือยินยอมควบคุมงาน</td>
              <td>แบบฟอร์มแจ้งชื่อผู้ควบคุมงานพร้อมลายเซ็นยินยอม เลขทะเบียนใบอนุญาต กว. และสำเนาใบอนุญาตที่ไม่หมดอายุ</td>
              <td>เช็กว่าขนาดอาคารไม่เกินขอบเขต ภย. (คุมงาน ≤ 8 ชั้น)</td>
            </tr>
            <tr>
              <td class="col-key">สมุดบันทึกคุมงาน<br/>(Site Supervision Log)</td>
              <td>ความก้าวหน้ารายวัน ผลทดสอบคอนกรีต/เหล็ก การตรวจอนุมัติก่อนเทปูน บันทึกคำสั่งแก้ไข/สั่งหยุดงาน พร้อมภาพถ่ายลงวันที่</td>
              <td><strong>เกราะป้องกันคดีความ</strong> ชั้นดีหากเกิดข้อพิพาทภายหลัง</td>
            </tr>
            <tr>
              <td class="col-key">หนังสือแจ้งถอนตัว</td>
              <td>หนังสือบอกเลิกการเป็นผู้ควบคุมงาน ระบุวันที่มีผลชัดเจน แนบภาพถ่ายความก้าวหน้า ณ วันที่ถอนตัว</td>
              <td>ยื่นต่อ<strong>เจ้าพนักงานท้องถิ่น</strong>และเจ้าของงาน เก็บเลขรับไว้</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ',
      html: 'หากผู้รับเหมาหรือเจ้าของงานฝ่าฝืนไม่สร้างตามแบบ <strong>ห้ามแค่เดินออกจากหน้างานเฉยๆ</strong> — ตาม พ.ร.บ.ควบคุมอาคาร คุณต้องทำ <strong>หนังสือแจ้งบอกเลิกการเป็นผู้ควบคุมงานส่งต่อเจ้าพนักงานท้องถิ่น</strong> พร้อมเก็บใบลงรับไว้ มิฉะนั้นความรับผิดทางกฎหมายยังผูกติดตัวคุณอยู่!',
    },
  });

  /* ========================================================================
     PAGE 62: กฎหมายความปลอดภัยงานก่อสร้าง
     ======================================================================== */
  const p62Svg = `
  <svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p62-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
      </marker>
    </defs>
    <rect x="4" y="4" width="592" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">ภาพตัดมาตรฐานความปลอดภัยหน้างานก่อสร้าง (กฎกระทรวงงานก่อสร้าง พ.ศ. 2564)</text>

    <!-- LEFT: BUILDING + SCAFFOLDING + WORK AT HEIGHT -->
    <!-- Ground line left -->
    <line x1="16" y1="164" x2="364" y2="164" stroke="#334155" stroke-width="2"/>
    <rect x="16" y="164" width="348" height="44" fill="#e2e8f0"/>

    <!-- Building Edge -->
    <rect x="24" y="54" width="110" height="110" fill="#dbeafe" stroke="#0e2240" stroke-width="1.6"/>
    <line x1="24" y1="98" x2="134" y2="98" stroke="#64748b" stroke-width="1.2"/>
    <text x="79" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a5f">ตัวอาคาร</text>

    <!-- Scaffolding Steel Frame -->
    <g stroke="#475569" stroke-width="1.8">
      <line x1="142" y1="68" x2="142" y2="164"/>
      <line x1="216" y1="68" x2="216" y2="164"/>
      <!-- Cross braces -->
      <line x1="142" y1="100" x2="216" y2="164" stroke-width="1.2"/>
      <line x1="216" y1="100" x2="142" y2="164" stroke-width="1.2"/>
    </g>
    <!-- Working Deck -->
    <rect x="138" y="96" width="84" height="7" fill="#b45309" stroke="#78350f" stroke-width="1"/>
    <!-- Toe-board (15 cm) -->
    <rect x="213" y="89" width="5" height="8" fill="#facc15" stroke="#854d0e" stroke-width="0.9"/>
    <!-- Mid-rail & Top Guardrail (0.90-1.10m) -->
    <line x1="142" y1="82" x2="216" y2="82" stroke="#ea580c" stroke-width="1.8"/>
    <line x1="142" y1="68" x2="216" y2="68" stroke="#ea580c" stroke-width="2.4"/>

    <!-- Worker with Helmet & Harness -->
    <circle cx="176" cy="59" r="6" fill="#facc15" stroke="#0e2240" stroke-width="1.2"/>
    <line x1="176" y1="65" x2="176" y2="83" stroke="#0e2240" stroke-width="2.2"/>
    <line x1="176" y1="83" x2="170" y2="96" stroke="#0e2240" stroke-width="2"/>
    <line x1="176" y1="83" x2="182" y2="96" stroke="#0e2240" stroke-width="2"/>
    <!-- Lifeline anchored to building -->
    <path d="M 134 58 Q 155 72 176 72" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
    <circle cx="134" cy="58" r="2.8" fill="#dc2626"/>

    <!-- Height >= 2m dimension -->
    <line x1="234" y1="100" x2="234" y2="161" stroke="#dc2626" stroke-width="1.3" marker-start="url(#p62-arr)" marker-end="url(#p62-arr)"/>
    <rect x="242" y="114" width="114" height="36" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
    <text x="299" y="128" text-anchor="middle" font-size="8.8" font-weight="700" fill="#dc2626">งานบนที่สูง ≥ 2.0 ม.</text>
    <text x="299" y="141" text-anchor="middle" font-size="8" fill="#7f1d1d">ต้องมีเข็มขัด/สายช่วยชีวิต</text>

    <!-- Guardrail callout -->
    <rect x="200" y="36" width="154" height="28" rx="5" fill="#fff7ed" stroke="#fdba74" stroke-width="1"/>
    <text x="277" y="48" text-anchor="middle" font-size="8.6" font-weight="700" fill="#c2410c">ราวกันตกสูง 0.90–1.10 ม.</text>
    <text x="277" y="59.5" text-anchor="middle" font-size="7.9" fill="#7c2d12">+ ราวกลาง + ขอบกันของตก ≥ 15 ซม.</text>

    <text x="178" y="184" text-anchor="middle" font-size="9" font-weight="700" fill="#0e2240">นั่งร้าน (Scaffolding)</text>
    <text x="178" y="198" text-anchor="middle" font-size="8" fill="#475569">ฐานรองมั่นคง · พื้นเต็มไม่กระดก</text>

    <!-- RIGHT: EXCAVATION SHORING -->
    <path d="M 364 164 L 402 164 L 402 208 L 542 208 L 542 164 L 584 164" fill="none" stroke="#334155" stroke-width="2"/>
    <rect x="364" y="164" width="38" height="44" fill="#d6d3d1"/>
    <rect x="542" y="164" width="42" height="44" fill="#d6d3d1"/>

    <!-- Sheet Pile / Shoring Walls -->
    <rect x="400" y="156" width="6" height="52" fill="#475569"/>
    <rect x="538" y="156" width="6" height="52" fill="#475569"/>
    <!-- Struts (ค้ำยัน) -->
    <rect x="406" y="172" width="132" height="6" fill="#f97316" stroke="#9a3412" stroke-width="0.9"/>
    <rect x="406" y="192" width="132" height="6" fill="#f97316" stroke="#9a3412" stroke-width="0.9"/>

    <!-- Depth >= 1.5m dimension -->
    <line x1="472" y1="166" x2="472" y2="205" stroke="#dc2626" stroke-width="1.3" marker-start="url(#p62-arr)" marker-end="url(#p62-arr)"/>

    <!-- Excavation Callout -->
    <rect x="378" y="88" width="198" height="56" rx="8" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.2"/>
    <text x="477" y="104" text-anchor="middle" font-size="9.4" font-weight="700" fill="#065f46">งานขุดดินลึก ≥ 1.50 ม.</text>
    <text x="477" y="119" text-anchor="middle" font-size="8.4" fill="#334155">ต้องทำค้ำยัน (Shoring) หรือปาดลาด</text>
    <text x="477" y="133" text-anchor="middle" font-size="8.4" fill="#334155">+ กั้นเขตกันตก + บันไดขึ้น-ลงปลอดภัย</text>

    <!-- PPE Reminder Badge -->
    <rect x="378" y="36" width="198" height="40" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.1"/>
    <text x="477" y="52" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">เขตอันตราย &amp; PPE บังคับ</text>
    <text x="477" y="66" text-anchor="middle" font-size="8.2" fill="#334155">หมวกนิรภัย · รองเท้าหัวเหล็ก · เสื้อสะท้อนแสง</text>
  </svg>
  `;

  const page62 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กฎหมายและจรรยาบรรณ',
    badge: 'เจาะลึก',
    title: 'กฎหมายความปลอดภัยงานก่อสร้าง',
    subtitle: 'ข้อกำหนดตัวเลขสำคัญภายใต้กฎกระทรวงความปลอดภัยงานก่อสร้าง พ.ศ. 2564 และ พ.ร.บ.ความปลอดภัยฯ 2554',
    pageNum: '62',
    bodyHtml: `
      <div class="diagram-box">${p62Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">ลักษณะงานก่อสร้าง</th>
              <th style="width:30%;">เกณฑ์ตัวเลขบังคับ</th>
              <th style="width:46%;">มาตรการตามกฎหมายความปลอดภัยฯ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">งานบนที่สูง<br/>(Work at Height)</td>
              <td class="col-center">สูงจากพื้น <strong>≥ 2.00 ม.</strong></td>
              <td>จัดทำนั่งร้าน/ราวกันตก หรือให้ผู้ปฏิบัติงานสวม<strong>เข็มขัดนิรภัยแบบเต็มตัว (Full Body Harness)</strong> ยึดสายช่วยชีวิต</td>
            </tr>
            <tr>
              <td class="col-key">ราวกันตก &amp; ช่องเปิด</td>
              <td class="col-center">ราวสูง <strong>0.90–1.10 ม.</strong><br/>ขอบกันตก <strong>≥ 15 ซม.</strong></td>
              <td>ติดตั้งราวบน ราวกลาง และแผงกันของตก (Toe-board) ปิดช่องเปิดพื้น/ปล่องลิฟต์ให้แข็งแรงและติดป้ายเตือน</td>
            </tr>
            <tr>
              <td class="col-key">งานขุดดิน / บ่อลึก<br/>(Excavation)</td>
              <td class="col-center">ขุดลึก <strong>≥ 1.50 ม.</strong></td>
              <td>ต้องออกแบบ<strong>ระบบค้ำยัน (Shoring)</strong> หรือปาดลาดปลอดภัย ห้ามกองดิน/เครื่องจักรหนักชิดปากบ่อ และจัดบันไดขึ้น-ลง</td>
            </tr>
            <tr>
              <td class="col-key">นั่งร้าน &amp; ค้ำยันหล่อปูน</td>
              <td class="col-center">สูง/รับโหลดเกินเกณฑ์<br/>(ต้องมีวิศวกรรับรอง)</td>
              <td>นั่งร้านโลหะ/นั่งร้านแขวน/ค้ำยันขนาดใหญ่ต้องมี<strong>วิศวกรคำนวณออกแบบและตรวจสอบ</strong>ก่อนใช้งานจริงทุกครั้ง</td>
            </tr>
            <tr>
              <td class="col-key">ปั้นจั่น (Crane) &amp; เขตก่อสร้าง</td>
              <td class="col-center">ตรวจรับรองตามรอบ<br/>(แบบ ปจ.1 / ปจ.2)</td>
              <td>ต้องมีวิศวกรเครื่องกลตรวจรับรองปั้นจั่น กั้นรั้วเขตก่อสร้าง ติดตั้งตาข่ายกันวัสดุตกหล่น และจัดเจ้าหน้าที่ จป. ตามเกณฑ์</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'เลขความปลอดภัยหน้างานที่ข้อสอบชอบออกคู่กัน: ทำงานที่สูง <strong>≥ 2.0 ม.</strong> ต้องใช้กันตก/Harness · ราวกันตกสูง <strong>0.90–1.10 ม.</strong> · ขอบกันของตก <strong>≥ 15 ซม.</strong> · งานขุดลึก <strong>≥ 1.50 ม.</strong> ต้องทำค้ำยันหรือปาดลาดป้องกันดินพัง!',
    },
  });

  /* ========================================================================
     PAGE 63: ความรับผิดทางแพ่งและอาญาของวิศวกร
     ======================================================================== */
  const p63Svg = `
  <svg viewBox="0 0 600 218" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="4" y="4" width="592" height="210" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">ความรับผิด 3 ทางของวิศวกรเมื่อเกิดความบกพร่อง/วิบัติ (ดำเนินคดีพร้อมกันได้ทั้ง 3 ทาง!)</text>

    <!-- Left Venn Circle Graphic -->
    <g transform="translate(10, 6)">
      <circle cx="116" cy="84" r="50" fill="#3b82f6" fill-opacity="0.22" stroke="#2563eb" stroke-width="1.6"/>
      <circle cx="80" cy="144" r="50" fill="#7c3aed" fill-opacity="0.22" stroke="#7c3aed" stroke-width="1.6"/>
      <circle cx="152" cy="144" r="50" fill="#ef4444" fill-opacity="0.22" stroke="#dc2626" stroke-width="1.6"/>

      <text x="116" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">ทางวินัย</text>
      <text x="116" y="77" text-anchor="middle" font-size="7.8" fill="#1e3a5f">สภาวิศวกร</text>

      <text x="64" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#581c87">ทางแพ่ง</text>
      <text x="64" y="165" text-anchor="middle" font-size="7.8" fill="#581c87">ชดใช้เงิน</text>

      <text x="168" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">ทางอาญา</text>
      <text x="168" y="165" text-anchor="middle" font-size="7.8" fill="#991b1b">จำคุก/ปรับ</text>

      <circle cx="116" cy="123" r="19" fill="#0e2240"/>
      <text x="116" y="121" text-anchor="middle" font-size="8" font-weight="700" fill="#fde047">โดนพร้อมกัน</text>
      <text x="116" y="132" text-anchor="middle" font-size="8" font-weight="700" fill="#ffffff">ทั้ง 3 ทาง</text>
    </g>

    <!-- Right 3 Stacked Impact Cards -->
    <!-- Card 1: Disciplinary -->
    <rect x="236" y="34" width="348" height="50" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
    <rect x="236" y="34" width="96" height="50" rx="8" fill="#2563eb"/>
    <text x="284" y="56" text-anchor="middle" font-size="9.6" font-weight="700" fill="#ffffff">1. ทางวินัย</text>
    <text x="284" y="71" text-anchor="middle" font-size="8" fill="#dbeafe">พ.ร.บ.วิศวกร 2542</text>
    <text x="342" y="53" font-size="8.8" font-weight="700" fill="#0e2240">กระทบใบอนุญาตประกอบวิชาชีพ (กว.)</text>
    <text x="342" y="69" font-size="8.4" fill="#334155">ตักเตือน → ภาคทัณฑ์ → พักใช้ ≤ 5 ปี → เพิกถอน</text>

    <!-- Card 2: Civil -->
    <rect x="236" y="92" width="348" height="50" rx="8" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="1.3"/>
    <rect x="236" y="92" width="96" height="50" rx="8" fill="#7c3aed"/>
    <text x="284" y="114" text-anchor="middle" font-size="9.6" font-weight="700" fill="#ffffff">2. ทางแพ่ง</text>
    <text x="284" y="129" text-anchor="middle" font-size="8" fill="#f3e8ff">ป.พ.พ. ม.420</text>
    <text x="342" y="111" font-size="8.8" font-weight="700" fill="#581c87">ละเมิด / ผิดสัญญา → ชดใช้ค่าสินไหมทดแทน</text>
    <text x="342" y="127" font-size="8.4" fill="#334155">ชดใช้ค่าซ่อมแซม ค่าเสียหายทรัพย์สิน ค่ารักษาพยาบาล</text>

    <!-- Card 3: Criminal -->
    <rect x="236" y="150" width="348" height="54" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
    <rect x="236" y="150" width="96" height="54" rx="8" fill="#dc2626"/>
    <text x="284" y="173" text-anchor="middle" font-size="9.6" font-weight="700" fill="#ffffff">3. ทางอาญา</text>
    <text x="284" y="188" text-anchor="middle" font-size="8" fill="#fee2e2">ป.อ. ม.227/291/300</text>
    <text x="342" y="168" font-size="8.8" font-weight="700" fill="#991b1b">ม.227 ก่อสร้างผิดหลัก (น่าจะอันตราย): คุก ≤ 5 ปี</text>
    <text x="342" y="182" font-size="8.4" fill="#7f1d1d">ม.300 ประมาทบาดเจ็บสาหัส: คุก ≤ 3 ปี / ปรับ ≤ 60,000</text>
    <text x="342" y="196" font-size="8.4" font-weight="700" fill="#dc2626">ม.291 ประมาทถึงแก่ความตาย: คุก ≤ 10 ปี + ปรับ ≤ 200,000</text>
  </svg>
  `;

  const page63 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กฎหมายและจรรยาบรรณ',
    badge: 'เจาะลึก',
    title: 'ความรับผิดทางแพ่งและอาญาของวิศวกร',
    subtitle: 'แยกแยะโทษทางวินัย แพ่ง และอาญา พร้อมหลักฐานสำคัญที่ใช้ปกป้องตนเองเมื่อเกิดเหตุไม่คาดฝัน',
    pageNum: '63',
    bodyHtml: `
      <div class="diagram-box">${p63Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:20%;">ประเภทความรับผิด</th>
              <th style="width:26%;">ฐานกฎหมายสำคัญ</th>
              <th style="width:27%;">บทลงโทษ / ผลผูกพัน</th>
              <th style="width:27%;">แนวทางป้องกัน &amp; หลักฐานสู้คดี</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ทางวินัย</td>
              <td>พ.ร.บ.วิศวกร พ.ศ. 2542<br/>(ม.46, ม.61)</td>
              <td>ตักเตือน, ภาคทัณฑ์, พักใช้ ≤ 5 ปี, หรือเพิกถอนใบอนุญาต</td>
              <td>ไม่เซ็นเกินขอบเขต ภย., ไม่รับจ้างเซ็น, แจ้งถอนตัวเป็นหนังสือ</td>
            </tr>
            <tr>
              <td class="col-key">ทางแพ่ง</td>
              <td>ป.พ.พ. <strong>มาตรา 420</strong> (ละเมิด) และผิดสัญญาจ้างทำของ</td>
              <td>ชดใช้ค่าเสียหายตามมูลค่าจริง (ยอมความ/ไกล่เกลี่ยได้)</td>
              <td>ทำสัญญาขอบเขตงานชัดเจน เก็บผลทดสอบวัสดุและใบส่งมอบงาน</td>
            </tr>
            <tr>
              <td class="col-key">ทางอาญา<br/>(ก่อสร้างผิดหลัก)</td>
              <td>ป.อ. <strong>มาตรา 227</strong><br/>(ผิดหลักวิชาชีพ น่าจะเกิดอันตราย)</td>
              <td><strong>จำคุก ≤ 5 ปี</strong> หรือปรับ ≤ 100,000 บาท หรือทั้งจำทั้งปรับ</td>
              <td>คำนวณตามมาตรฐาน วสท. และเก็บรายการคำนวณไว้อ้างอิง</td>
            </tr>
            <tr>
              <td class="col-key">ทางอาญา<br/>(บาดเจ็บ / เสียชีวิต)</td>
              <td>ป.อ. <strong>ม.300</strong> (สาหัส)<br/>ป.อ. <strong>ม.291</strong> (ถึงแก่ความตาย)</td>
              <td>ม.300: คุก ≤ 3 ปี / ปรับ ≤ 60,000<br/>ม.291: <strong>คุก ≤ 10 ปี</strong> + ปรับ ≤ 200,000</td>
              <td><strong>Site Log + หนังสือสั่งหยุดงาน</strong> + ภาพถ่ายยืนยันว่าได้ทักท้วงแล้ว</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ',
      html: 'ระวัง <strong>ประมวลกฎหมายอาญา มาตรา 227</strong> เป็นพิเศษ! แค่ออกแบบหรือคุมงานผิดหลักเกณฑ์วิชาชีพ <strong>"จนน่าจะเป็นเหตุให้เกิดอันตรายแก่บุคคลอื่น"</strong> แม้ตึกยังไม่พังและยังไม่มีใครบาดเจ็บ ก็มีความผิดอาญาโทษจำคุกไม่เกิน <strong>5 ปี</strong> ทันที (และคดีอาญาไม่สามารถชดใช้เงินเพื่อให้พ้นโทษได้)',
    },
  });

  /* ========================================================================
     PAGE 64: ข้อบังคับการประกอบวิชาชีพควบคุม
     ======================================================================== */
  const p64Svg = `
  <svg viewBox="0 0 600 225" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="4" y="4" width="592" height="217" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">ตารางภาพเปรียบเทียบสิทธิ์ ภาคีวิศวกรโยธา (ภย.): เซ็นได้ (✓) vs ห้ามเซ็น ต้อง สย./วย. (✗)</text>

    <!-- Header Strip -->
    <rect x="16" y="34" width="160" height="22" rx="5" fill="#0e2240"/>
    <text x="96" y="48.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ลักษณะงานควบคุม (6 หมวด)</text>

    <rect x="182" y="34" width="204" height="22" rx="5" fill="#059669"/>
    <text x="284" y="48.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">✓ ภย. เซ็นรับรองได้ (CAN)</text>

    <rect x="392" y="34" width="192" height="22" rx="5" fill="#dc2626"/>
    <text x="488" y="48.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">✗ เกินสิทธิ์ ภย. (ต้อง สย. / วย.)</text>

    <!-- Row 1: ออกแบบอาคาร -->
    <rect x="16" y="60" width="160" height="24" rx="4" fill="#e2e8f0"/>
    <text x="24" y="75.5" font-size="9" font-weight="700" fill="#0e2240">1. ออกแบบและคำนวณอาคาร</text>
    <rect x="182" y="60" width="204" height="24" rx="4" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="190" y="75.5" font-size="8.6" font-weight="600" fill="#065f46">✓ สูง ≤ 4 ชั้น · ช่วงคาน/เสา ≤ 5 ม.</text>
    <rect x="392" y="60" width="192" height="24" rx="4" fill="#fef2f2" stroke="#fecaca"/>
    <text x="400" y="75.5" font-size="8.6" fill="#991b1b">✗ อาคาร ≥ 5 ชั้น หรือช่วงคาน &gt; 5 ม.</text>

    <!-- Row 2: ควบคุมงานอาคาร -->
    <rect x="16" y="87" width="160" height="24" rx="4" fill="#e2e8f0"/>
    <text x="24" y="102.5" font-size="9" font-weight="700" fill="#0e2240">2. ควบคุมงานก่อสร้างอาคาร</text>
    <rect x="182" y="87" width="204" height="24" rx="4" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="190" y="102.5" font-size="8.6" font-weight="600" fill="#065f46">✓ อาคารสูงไม่เกิน 8 ชั้น (ทุกประเภท)</text>
    <rect x="392" y="87" width="192" height="24" rx="4" fill="#fef2f2" stroke="#fecaca"/>
    <text x="400" y="102.5" font-size="8.6" fill="#991b1b">✗ อาคารสูงเกิน 8 ชั้น / อาคารสูงพิเศษ</text>

    <!-- Row 3: สะพาน -->
    <rect x="16" y="114" width="160" height="24" rx="4" fill="#e2e8f0"/>
    <text x="24" y="129.5" font-size="9" font-weight="700" fill="#0e2240">3. งานสะพาน / ทางยกระดับ</text>
    <rect x="182" y="114" width="204" height="24" rx="4" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="190" y="129.5" font-size="8.6" font-weight="600" fill="#065f46">✓ ช่วงระหว่างตอม่อ ≤ 10 เมตร</text>
    <rect x="392" y="114" width="192" height="24" rx="4" fill="#fef2f2" stroke="#fecaca"/>
    <text x="400" y="129.5" font-size="8.6" fill="#991b1b">✗ สะพานช่วงยาว &gt; 10 ม. / สะพานขึง</text>

    <!-- Row 4: โครงสร้างใต้ดิน/กันดิน/ฐานราก -->
    <rect x="16" y="141" width="160" height="24" rx="4" fill="#e2e8f0"/>
    <text x="24" y="156.5" font-size="9" font-weight="700" fill="#0e2240">4. โครงสร้างใต้ดิน/กันดิน/เขื่อน</text>
    <rect x="182" y="141" width="204" height="24" rx="4" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="190" y="156.5" font-size="8.6" font-weight="600" fill="#065f46">✓ กำแพงกันดิน/ขุดลึก ≤ 2.50 ม.</text>
    <rect x="392" y="141" width="192" height="24" rx="4" fill="#fef2f2" stroke="#fecaca"/>
    <text x="400" y="156.5" font-size="8.6" fill="#991b1b">✗ อุโมงค์ / ฐานรากลึกพิเศษ / กันดิน &gt;2.5ม.</text>

    <!-- Row 5: พิจารณาตรวจสอบ / อำนวยการใช้ -->
    <rect x="16" y="168" width="160" height="22" rx="4" fill="#e2e8f0"/>
    <text x="24" y="182.5" font-size="8.8" font-weight="700" fill="#0e2240">5. ตรวจสอบ &amp; อำนวยการใช้</text>
    <rect x="182" y="168" width="204" height="22" rx="4" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="190" y="182.5" font-size="8.5" font-weight="600" fill="#065f46">✓ เฉพาะขนาดที่อยู่ในขอบเขต ภย.</text>
    <rect x="392" y="168" width="192" height="22" rx="4" fill="#fef2f2" stroke="#fecaca"/>
    <text x="400" y="182.5" font-size="8.5" fill="#991b1b">✗ ตรวจโครงสร้างขนาดใหญ่เกินเกณฑ์</text>

    <!-- Row 6: ให้คำปรึกษา / วางโครงการ -->
    <rect x="16" y="193" width="160" height="22" rx="4" fill="#e2e8f0"/>
    <text x="24" y="207.5" font-size="8.8" font-weight="700" fill="#0e2240">6. ให้คำปรึกษา &amp; วางโครงการ</text>
    <rect x="182" y="193" width="204" height="22" rx="4" fill="#fff7ed" stroke="#fed7aa"/>
    <text x="190" y="207.5" font-size="8.5" font-weight="600" fill="#c2410c">⚠ ภย. ไม่มีอำนาจลงนามให้คำปรึกษา</text>
    <rect x="392" y="193" width="192" height="22" rx="4" fill="#450a0a"/>
    <text x="400" y="207.5" font-size="8.5" font-weight="700" fill="#fde047">★ ให้คำปรึกษา = เฉพาะ วย. เท่านั้น</text>
  </svg>
  `;

  const page64 = renderInteriorPage({
    sectionRoman: 'เจาะลึก',
    sectionName: 'บทเจาะลึก · กฎหมายและจรรยาบรรณ',
    badge: 'เจาะลึก',
    title: 'ข้อบังคับการประกอบวิชาชีพควบคุม',
    subtitle: 'สรุปขอบเขตอำนาจ 6 ลักษณะงานของภาคีวิศวกร (ภย.) สามัญ (สย.) และวุฒิวิศวกร (วย.) สาขาโยธา',
    pageNum: '64',
    bodyHtml: `
      <div class="diagram-box">${p64Svg}</div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:24%;">ระดับใบอนุญาต</th>
              <th style="width:30%;">งานออกแบบ &amp; คำนวณ</th>
              <th style="width:24%;">งานควบคุมการสร้าง</th>
              <th style="width:22%;">งานให้คำปรึกษา</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ภาคีวิศวกร (ภย.)</td>
              <td>อาคารสูง <strong>≤ 4 ชั้น</strong> (ช่วงคาน ≤ 5 ม.) · สะพานช่วง <strong>≤ 10 ม.</strong> · กันดิน/ฝายสูง ≤ 2.50 ม.</td>
              <td>อาคารสูง <strong>≤ 8 ชั้น</strong> · สะพานช่วง ≤ 10 ม. · ขุดลึก/กันดิน ≤ 2.50 ม.</td>
              <td class="col-center" style="color:#dc2626;font-weight:700;">ทำไม่ได้</td>
            </tr>
            <tr>
              <td class="col-key">สามัญวิศวกร (สย.)</td>
              <td>อาคารและโครงสร้างทุกขนาด (รวมวางโครงการและพิจารณาตรวจสอบขนาดใหญ่)</td>
              <td>ทุกขนาดและทุกประเภท (ยกเว้นงานที่ต้องใช้ วย. ตามเกณฑ์พิเศษ)</td>
              <td class="col-center" style="color:#dc2626;font-weight:700;">ทำไม่ได้</td>
            </tr>
            <tr>
              <td class="col-key">วุฒิวิศวกร (วย.)</td>
              <td>ไม่จำกัดขนาดและประเภท</td>
              <td>ไม่จำกัดขนาดและประเภท</td>
              <td class="col-center" style="color:#059669;font-weight:700;">ทำได้ทุกขนาด ✓</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        ลักษณะงานวิชาชีพวิศวกรรมควบคุมทั้ง 6 งาน: 1. ให้คำปรึกษา · 2. วางโครงการ · 3. ออกแบบและคำนวณ · 4. ควบคุมการสร้าง · 5. พิจารณาตรวจสอบ · 6. อำนวยการใช้
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎ',
      html: 'เลขขอบเขต <strong>ภย.</strong> ที่ออกสอบทุกปี: <strong>ออกแบบอาคาร ≤ 4 ชั้น (ช่วงคาน ≤ 5 ม.)</strong> · <strong>คุมงานอาคาร ≤ 8 ชั้น</strong> · <strong>สะพานช่วง ≤ 10 ม.</strong> · <strong>กันดิน/ขุดลึก ≤ 2.50 ม.</strong> · และ <strong>งานให้คำปรึกษาสงวนเฉพาะ วุฒิวิศวกร (วย.) เท่านั้น!</strong>',
    },
  });

  return {
    51: page51,
    52: page52,
    53: page53,
    54: page54,
    55: page55,
    56: page56,
    57: page57,
    58: page58,
    59: page59,
    60: page60,
    61: page61,
    62: page62,
    63: page63,
    64: page64,
  };
}
