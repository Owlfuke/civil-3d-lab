import { renderInteriorPage } from '../components/layout.mjs';

export function renderBatchP1_2(_opts = {}) {
  // ============================================================
  // PAGE 2: วิธีใช้หนังสือเล่มนี้
  // ============================================================
  const p02Svg = `
  <svg viewBox="0 0 600 232" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p02-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0e2240"/>
      </marker>
    </defs>

    <!-- Outer frame -->
    <rect x="4" y="4" width="592" height="224" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">กายวิภาคของ "หนึ่งหน้าหนึ่งเรื่อง" ในหนังสือเล่มนี้</text>

    <!-- Left Miniature A4 Page Mockup -->
    <g transform="translate(26, 36)">
      <rect x="0" y="0" width="152" height="178" rx="8" fill="#ffffff" stroke="#0e2240" stroke-width="1.8"/>

      <!-- Zone 1: Header -->
      <rect x="8" y="8" width="136" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
      <text x="14" y="19" font-size="7.2" font-weight="700" fill="#1e3a8a">I • หมวดวิชา</text>
      <rect x="108" y="12" width="30" height="10" rx="5" fill="#0e2240"/>
      <text x="123" y="19.5" text-anchor="middle" font-size="6.2" font-weight="700" fill="#ffffff">ป้ายหมวด</text>
      <text x="76" y="29" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0e2240">ชื่อเรื่องหลักชัดเจน</text>

      <!-- Zone 2: Diagram -->
      <rect x="8" y="37" width="136" height="58" rx="5" fill="#ecfdf5" stroke="#10b981" stroke-width="1.1"/>
      <rect x="18" y="47" width="44" height="26" rx="3" fill="#ffffff" stroke="#059669" stroke-width="1"/>
      <line x1="65" y1="60" x2="85" y2="60" stroke="#059669" stroke-width="1.4"/>
      <polygon points="84,57 90,60 84,63" fill="#059669"/>
      <rect x="92" y="47" width="42" height="26" rx="3" fill="#ffffff" stroke="#059669" stroke-width="1"/>
      <text x="76" y="87" text-anchor="middle" font-size="7.8" font-weight="700" fill="#065f46">แผนภาพ / โครงสร้างเข้าใจง่าย</text>

      <!-- Zone 3: Formula Table -->
      <rect x="8" y="100" width="136" height="42" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.1"/>
      <rect x="8" y="100" width="136" height="12" rx="3" fill="#0e2240"/>
      <text x="76" y="108.5" text-anchor="middle" font-size="6.8" font-weight="700" fill="#ffffff">ตารางสูตร / ขอบเขต / เทียบเกณฑ์</text>
      <line x1="8" y1="122" x2="144" y2="122" stroke="#bfdbfe" stroke-width="0.9"/>
      <line x1="8" y1="132" x2="144" y2="132" stroke="#bfdbfe" stroke-width="0.9"/>
      <line x1="60" y1="112" x2="60" y2="142" stroke="#bfdbfe" stroke-width="0.9"/>

      <!-- Zone 4: Callout Box -->
      <rect x="8" y="147" width="136" height="23" rx="5" fill="#fefce8" stroke="#eab308" stroke-width="1.2"/>
      <circle cx="20" cy="158.5" r="7" fill="#facc15"/>
      <text x="20" y="161" text-anchor="middle" font-size="7.5" font-weight="700" fill="#854d0e">!</text>
      <text x="32" y="156.5" font-size="7.2" font-weight="700" fill="#854d0e">กล่องจำไว้ / กฎสำคัญ</text>
      <text x="32" y="165.5" font-size="6.4" fill="#475569">จุดดักหลอกและสูตรห้ามพลาด</text>
    </g>

    <!-- Leader Lines & Right-Side Annotations -->
    <!-- 1. Header -->
    <line x1="184" y1="56" x2="216" y2="56" stroke="#0e2240" stroke-width="1.4" marker-end="url(#p02-arr)"/>
    <rect x="222" y="38" width="356" height="36" rx="7" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.2"/>
    <circle cx="240" cy="56" r="10.5" fill="#2563eb"/>
    <text x="240" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">1</text>
    <text x="258" y="53" font-size="10.5" font-weight="700" fill="#0e2240">แถบหัวเรื่องและป้ายหมวดวิชา (Header)</text>
    <text x="258" y="67" font-size="9" fill="#475569">บอกเลขส่วนและกลุ่มวิชาทันที เปิดทบทวนย้อนหลังได้ภายใน 3 วินาที</text>

    <!-- 2. Diagram -->
    <line x1="184" y1="102" x2="216" y2="102" stroke="#0e2240" stroke-width="1.4" marker-end="url(#p02-arr)"/>
    <rect x="222" y="81" width="356" height="41" rx="7" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.2"/>
    <circle cx="240" cy="101.5" r="10.5" fill="#059669"/>
    <text x="240" y="105.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2</text>
    <text x="258" y="98" font-size="10.5" font-weight="700" fill="#0e2240">แผนภาพอธิบายหลักการ (Visual Diagram)</text>
    <text x="258" y="113" font-size="9" fill="#475569">แปลงทฤษฎียาวๆ ให้เป็นภาพจำ แยกสีแรง ทิศทาง และขั้นตอนชัดเจน</text>

    <!-- 3. Table -->
    <line x1="184" y1="149" x2="216" y2="149" stroke="#0e2240" stroke-width="1.4" marker-end="url(#p02-arr)"/>
    <rect x="222" y="129" width="356" height="41" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
    <circle cx="240" cy="149.5" r="10.5" fill="#0e2240"/>
    <text x="240" y="153.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3</text>
    <text x="258" y="146" font-size="10.5" font-weight="700" fill="#0e2240">ตารางสรุปสูตรและเกณฑ์กฎหมาย (Summary Table)</text>
    <text x="258" y="161" font-size="9" fill="#475569">คัดเฉพาะตัวเลข สูตร และเงื่อนไขที่ออกข้อสอบ กว. บ่อยที่สุดไว้จุดเดียว</text>

    <!-- 4. Callout -->
    <line x1="184" y1="195" x2="216" y2="195" stroke="#0e2240" stroke-width="1.4" marker-end="url(#p02-arr)"/>
    <rect x="222" y="177" width="356" height="38" rx="7" fill="#fefce8" stroke="#fde047" stroke-width="1.2"/>
    <circle cx="240" cy="196" r="10.5" fill="#eab308"/>
    <text x="240" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">4</text>
    <text x="258" y="193" font-size="10.5" font-weight="700" fill="#854d0e">กล่องเน้นจำท้ายหน้า (Callout Box)</text>
    <text x="258" y="207" font-size="9" fill="#475569">เตือนจุดผิดพลาดยอดฮิตในห้องสอบ — แบ่งเป็น "จำไว้", "กฎ" และ "รู้หรือไม่?"</text>
  </svg>
  `;

  const p02 = renderInteriorPage({
    sectionRoman: 'I',
    sectionName: 'รู้จักใบ กว. และการสอบ',
    badge: 'ใบอนุญาต',
    title: 'วิธีใช้หนังสือเล่มนี้',
    subtitle: 'ออกแบบทุกหน้าให้จบในภาพเดียว อ่านทบทวนไว เข้าใจแก่นก่อนท่องสูตร',
    pageNum: '2',
    bodyHtml: `
      <div class="diagram-box">
        ${p02Svg}
      </div>

      <div class="step-flow">
        <div class="step-card blue">
          <div class="step-num">1</div>
          <div class="step-text">ดูแผนภาพให้เข้าใจหลัก<br/>ก่อนเปิดท่องสูตรคำนวณ</div>
        </div>
        <div class="step-arrow">&rarr;</div>
        <div class="step-card orange">
          <div class="step-num">2</div>
          <div class="step-text">ไล่เช็กตารางเทียบหน่วย<br/>และกล่องคำเตือนท้ายหน้า</div>
        </div>
        <div class="step-arrow">&rarr;</div>
        <div class="step-card green">
          <div class="step-num">3</div>
          <div class="step-text">ฝึกทำโจทย์หน้า 46–48<br/>แล้วอุดจุดอ่อนในบทเจาะลึก</div>
        </div>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">สำหรับคนใกล้สอบ (โค้งสุดท้าย 2–4 สัปดาห์)</div>
          <ul>
            <li>เริ่มวางแผนที่ <strong>หน้า 6</strong> แล้วไล่อ่านส่วนที่ II–VIII วันละ 1 หมวด</li>
            <li>ใช้ตารางรวมทั้งเล่ม <strong>หน้า 49</strong> ทบทวนสูตรก่อนเข้าห้องสอบ 1 วัน</li>
            <li>เน้นกล่องสีเหลืองท้ายหน้าเพื่อหลีกเลี่ยงจุดดักหลอกในข้อสอบช้อยส์</li>
          </ul>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">สำหรับนักศึกษาและผู้ปูพื้นฐานใหม่</div>
          <ul>
            <li>เปิดอ่านคู่กับวิชาเรียนในมหาวิทยาลัยเพื่อให้เห็นภาพรวมโครงสร้าง</li>
            <li>ศึกษาโจทย์คำนวณละเอียดเพิ่มเติมใน <strong>บทเจาะลึก (หน้า 51–106)</strong></li>
            <li>จดบันทึกหน่วยวัดและข้อควรระวังลงขอบหน้าหนังสือเพื่อทวนซ้ำ</li>
          </ul>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'วิธีอ่านที่ได้ผลเร็วที่สุดคือ <strong>ปิดหนังสือแล้วลองวาดภาพซ้ำ</strong> — เมื่ออ่านจบ 1 หน้า ให้หยิบกระดาษเปล่ามาสเก็ตช์แผนภาพและสูตรหลักจากความจำเพียง 1 นาที จะช่วยให้ดึงสูตรมาใช้ในห้องสอบ CBT ได้ไวกว่าการอ่านผ่านตาหลายเท่า',
    },
  });

  // ============================================================
  // PAGE 4: ระดับใบอนุญาตวิศวกร
  // ============================================================
  const p04Svg = `
  <svg viewBox="0 0 600 212" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p04-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="204" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="25" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0e2240">บันได 4 ระดับใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุม</text>

    <!-- Stair 1: ภาคีวิศวกร -->
    <rect x="22" y="132" width="136" height="62" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
    <rect x="22" y="132" width="136" height="21" rx="8" fill="#2563eb"/>
    <text x="90" y="146" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">ระดับ 1 : ภาคีวิศวกร (ภย.)</text>
    <text x="90" y="167" text-anchor="middle" font-size="9.2" font-weight="600" fill="#1e3a8a">เริ่มต้นหลังจบ ป.ตรี</text>
    <text x="90" y="182" text-anchor="middle" font-size="8.6" fill="#475569">งานขนาดเล็ก–กลางตามเกณฑ์</text>

    <!-- Arrow 1 -> 2 -->
    <path d="M135 128 Q 145 96 172 96" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#p04-arr)"/>
    <rect x="116" y="88" width="52" height="17" rx="8" fill="#dbeafe" stroke="#93c5fd" stroke-width="1"/>
    <text x="142" y="100" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1d4ed8">≥ 3 ปี</text>

    <!-- Stair 2: สามัญวิศวกร -->
    <rect x="178" y="84" width="138" height="110" rx="9" fill="#eef2ff" stroke="#4338ca" stroke-width="1.8"/>
    <rect x="178" y="84" width="138" height="22" rx="8" fill="#4338ca"/>
    <text x="247" y="98.5" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">ระดับ 2 : สามัญวิศวกร (สย.)</text>
    <text x="247" y="122" text-anchor="middle" font-size="9.2" font-weight="600" fill="#312e81">ประสบการณ์ควบคุม ≥ 3 ปี</text>
    <text x="247" y="138" text-anchor="middle" font-size="8.6" fill="#475569">ออกแบบ–คุมงานโครงสร้างใหญ่</text>
    <text x="247" y="152" text-anchor="middle" font-size="8.6" fill="#475569">อาคารสูง สะพาน และฐานรากลึก</text>
    <rect x="194" y="164" width="106" height="20" rx="5" fill="#e0e7ff"/>
    <text x="247" y="177.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#3730a3">ยื่นผลงาน + สอบสัมภาษณ์</text>

    <!-- Arrow 2 -> 3 -->
    <path d="M294 80 Q 304 52 330 52" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#p04-arr)"/>
    <rect x="276" y="42" width="52" height="17" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
    <text x="302" y="54" text-anchor="middle" font-size="8.2" font-weight="700" fill="#b45309">≥ 5 ปี</text>

    <!-- Stair 3: วุฒิวิศวกร -->
    <rect x="336" y="38" width="138" height="156" rx="9" fill="#fffbeb" stroke="#0e2240" stroke-width="2"/>
    <rect x="336" y="38" width="138" height="23" rx="8" fill="#0e2240"/>
    <text x="405" y="53" text-anchor="middle" font-size="10.2" font-weight="700" fill="#facc15">ระดับ 3 : วุฒิวิศวกร (วย.)</text>
    <text x="405" y="79" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0e2240">เป็น สย. ≥ 5 ปี + ผลงานเด่น</text>
    <text x="405" y="96" text-anchor="middle" font-size="8.6" fill="#334155">ทำงานวิศวกรรมควบคุมได้</text>
    <text x="405" y="110" text-anchor="middle" font-size="8.6" font-weight="700" fill="#b45309">ทุกประเภทและทุกขนาด</text>
    <text x="405" y="128" text-anchor="middle" font-size="8.6" fill="#334155">ระดับเดียวที่ทำหน้าที่</text>
    <text x="405" y="142" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0e2240">"งานให้คำปรึกษา" ได้</text>
    <rect x="352" y="158" width="106" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1"/>
    <text x="405" y="172.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#854d0e">สูงสุดของวิชาชีพ</text>

    <!-- Side Track: ภาคีวิศวกรพิเศษ -->
    <rect x="486" y="58" width="98" height="136" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 2"/>
    <rect x="486" y="58" width="98" height="26" rx="8" fill="#059669"/>
    <text x="535" y="70" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">ระดับ 4 (สายเฉพาะ)</text>
    <text x="535" y="80" text-anchor="middle" font-size="8.2" font-weight="700" fill="#d1fae5">ภาคีวิศวกรพิเศษ</text>
    <text x="535" y="102" text-anchor="middle" font-size="8.4" font-weight="600" fill="#065f46">เฉพาะงานที่ระบุ</text>
    <text x="535" y="116" text-anchor="middle" font-size="8.1" fill="#334155">สำหรับผู้ชำนาญ</text>
    <text x="535" y="128" text-anchor="middle" font-size="8.1" fill="#334155">เฉพาะด้านที่ไม่ได้</text>
    <text x="535" y="140" text-anchor="middle" font-size="8.1" fill="#334155">จบวุฒิหลักโดยตรง</text>
    <rect x="494" y="156" width="82" height="26" rx="5" fill="#ffffff" stroke="#6ee7b7" stroke-width="1"/>
    <text x="535" y="167" text-anchor="middle" font-size="7.6" font-weight="700" fill="#b91c1c">ไม่เลื่อนระดับ</text>
    <text x="535" y="178" text-anchor="middle" font-size="7.4" fill="#475569">เป็น สย. โดยตรง</text>
  </svg>
  `;

  const p04 = renderInteriorPage({
    sectionRoman: 'I',
    sectionName: 'รู้จักใบ กว. และการสอบ',
    badge: 'ใบอนุญาต',
    title: 'ระดับใบอนุญาตวิศวกร',
    subtitle: 'เปรียบเทียบขอบเขตอำนาจ ประสบการณ์ และเส้นทางการเลื่อนระดับทั้ง 4 ประเภท',
    pageNum: '4',
    bodyHtml: `
      <div class="diagram-box">
        ${p04Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:21%;">ระดับใบอนุญาต</th>
              <th style="width:31%;">ขอบเขตงานวิศวกรรมควบคุม</th>
              <th style="width:21%;">เกณฑ์ประสบการณ์</th>
              <th style="width:27%;">เส้นทางสอบ / ยื่นผลงาน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ภาคีวิศวกร (ภย.)</td>
              <td>ออกแบบและคุมงานขนาดเล็ก–กลางตามเกณฑ์ข้อบังคับฯ (ไม่รวมงานให้คำปรึกษา)</td>
              <td class="col-center">จบวุฒิที่รับรอง<br/>(ไม่ต้องมีประสบการณ์)</td>
              <td>สอบข้อเขียนระบบ CBT ผ่าน ≥ 60% ทุกหมวดวิชา + อบรมความพร้อม</td>
            </tr>
            <tr>
              <td class="col-key">สามัญวิศวกร (สย.)</td>
              <td>ขยายขอบเขตงานได้กว้างขึ้นมาก ทำอาคารสูง โครงสร้างขนาดใหญ่และซับซ้อนได้</td>
              <td class="col-center">ถือใบ ภย. และทำงานควบคุม <strong>≥ 3 ปี</strong></td>
              <td>ยื่นบัญชีแสดงผลงานพร้อมผู้รับรอง + สอบสัมภาษณ์ (และข้อเขียนหากกำหนด)</td>
            </tr>
            <tr>
              <td class="col-key">วุฒิวิศวกร (วย.)</td>
              <td>ทำได้ <strong>ทุกประเภทและทุกขนาด</strong> รวมทั้งเป็นระดับเดียวที่ทำ "งานให้คำปรึกษา" ได้</td>
              <td class="col-center">ถือใบ สย. และทำงานระดับ สย. <strong>≥ 5 ปี</strong></td>
              <td>ยื่นผลงานระดับสูง/วิชาการ + สอบสัมภาษณ์คณะอนุกรรมการเฉพาะสาขา</td>
            </tr>
            <tr>
              <td class="col-key">ภาคีวิศวกรพิเศษ</td>
              <td>ทำได้เฉพาะลักษณะงาน ขอบเขต และขนาดที่ระบุไว้ในใบอนุญาตเท่านั้น</td>
              <td class="col-center">มีประสบการณ์ตรงในงานนั้นตามเกณฑ์สภาฯ</td>
              <td>ยื่นหลักฐานประสบการณ์และผลงานเฉพาะทาง + ทดสอบความรู้/สัมภาษณ์</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        สายปกติไต่ระดับ: ภาคี (ภย.) &nbsp;&rarr;&nbsp; 3 ปี &rarr; สามัญ (สย.) &nbsp;&rarr;&nbsp; 5 ปี &rarr; วุฒิ (วย.) &nbsp;|&nbsp; สายเฉพาะทาง: ภาคีวิศวกรพิเศษ
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎสำคัญที่ข้อสอบชอบถาม',
      html: 'การนับประสบการณ์ <strong>3 ปี (ภย. &rarr; สย.)</strong> และ <strong>5 ปี (สย. &rarr; วย.)</strong> ต้องเป็นงานในสายวิศวกรรมควบคุมที่เกิดขึ้น <em>หลังจาก</em> ได้รับใบอนุญาตระดับก่อนหน้าแล้วเท่านั้น และผลงานต้องมีวิศวกรระดับสูงกว่าหรือผู้มีอำนาจลงนามรับรองตามแบบฟอร์มของสภาวิศวกร',
    },
  });

  // ============================================================
  // PAGE 5: เส้นทางสู่ใบอนุญาต
  // ============================================================
  const p05Svg = `
  <svg viewBox="0 0 600 132" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p05-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="124" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">โรดแมป 5 ขั้นตอนจากบัณฑิตวิศวกรรมโยธาสู่การรับใบ กว.</text>

    <!-- Connecting baseline -->
    <line x1="65" y1="54" x2="535" y2="54" stroke="#cbd5e1" stroke-width="3"/>

    <!-- Step 1 -->
    <g transform="translate(16, 36)">
      <rect x="0" y="18" width="98" height="62" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.4"/>
      <circle cx="49" cy="18" r="13" fill="#2563eb"/>
      <text x="49" y="22.5" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1</text>
      <text x="49" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">จบปริญญาตรี</text>
      <text x="49" y="59" text-anchor="middle" font-size="8" fill="#475569">หลักสูตรโยธาที่</text>
      <text x="49" y="70" text-anchor="middle" font-size="8" fill="#475569">สภาวิศวกรรับรอง</text>
    </g>
    <line x1="115" y1="68" x2="128" y2="68" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p05-arr)"/>

    <!-- Step 2 -->
    <g transform="translate(132, 36)">
      <rect x="0" y="18" width="98" height="62" rx="8" fill="#ffffff" stroke="#a5b4fc" stroke-width="1.4"/>
      <circle cx="49" cy="18" r="13" fill="#4f46e5"/>
      <text x="49" y="22.5" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2</text>
      <text x="49" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">สมัครสมาชิก</text>
      <text x="49" y="59" text-anchor="middle" font-size="8" fill="#475569">ขึ้นทะเบียนสมาชิก</text>
      <text x="49" y="70" text-anchor="middle" font-size="8" fill="#475569">สามัญสภาวิศวกร</text>
    </g>
    <line x1="231" y1="68" x2="244" y2="68" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p05-arr)"/>

    <!-- Step 3 -->
    <g transform="translate(248, 36)">
      <rect x="0" y="18" width="104" height="62" rx="8" fill="#fff7ed" stroke="#fb923c" stroke-width="1.5"/>
      <circle cx="52" cy="18" r="13" fill="#ea580c"/>
      <text x="52" y="22.5" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3</text>
      <text x="52" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">ยื่นสอบ CBT</text>
      <text x="52" y="59" text-anchor="middle" font-size="8" fill="#475569">พื้นฐาน 4 วิชา +</text>
      <text x="52" y="70" text-anchor="middle" font-size="8" fill="#475569">เฉพาะโยธา 4 วิชา</text>
    </g>
    <line x1="353" y1="68" x2="366" y2="68" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p05-arr)"/>

    <!-- Step 4 -->
    <g transform="translate(370, 36)">
      <rect x="0" y="18" width="98" height="62" rx="8" fill="#ecfdf5" stroke="#34d399" stroke-width="1.5"/>
      <circle cx="49" cy="18" r="13" fill="#059669"/>
      <text x="49" y="22.5" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">4</text>
      <text x="49" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">ผ่าน ≥ 60%</text>
      <text x="49" y="59" text-anchor="middle" font-size="8" fill="#475569">ผ่านเกณฑ์รายวิชา</text>
      <text x="49" y="70" text-anchor="middle" font-size="8" fill="#475569">ทราบผลทันที</text>
    </g>
    <line x1="469" y1="68" x2="482" y2="68" stroke="#0e2240" stroke-width="1.6" marker-end="url(#p05-arr)"/>

    <!-- Step 5 -->
    <g transform="translate(486, 36)">
      <rect x="0" y="18" width="98" height="62" rx="8" fill="#fefce8" stroke="#0e2240" stroke-width="1.6"/>
      <circle cx="49" cy="18" r="13" fill="#0e2240"/>
      <text x="49" y="22.5" text-anchor="middle" font-size="11" font-weight="700" fill="#facc15">5</text>
      <text x="49" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">อบรม &amp; รับใบ</text>
      <text x="49" y="59" text-anchor="middle" font-size="8" fill="#475569">อบรมความพร้อม</text>
      <text x="49" y="70" text-anchor="middle" font-size="8" fill="#475569">รับใบอนุญาต ภย.</text>
    </g>
  </svg>
  `;

  const p05 = renderInteriorPage({
    sectionRoman: 'I',
    sectionName: 'รู้จักใบ กว. และการสอบ',
    badge: 'ใบอนุญาต',
    title: 'เส้นทางสู่ใบอนุญาต',
    subtitle: 'ขั้นตอนสมัครสอบระบบคอมพิวเตอร์ (CBT) และโครงสร้างรายวิชาสอบทั้ง 8 วิชา',
    pageNum: '5',
    bodyHtml: `
      <div class="diagram-box">
        ${p05Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:18%;">หมวดวิชา</th>
              <th style="width:36%;">รายวิชาสอบ (สาขาวิศวกรรมโยธา)</th>
              <th style="width:15%;">เกณฑ์ผ่าน</th>
              <th style="width:31%;">ขอบเขตเนื้อหาหลักที่ออกสอบ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key" rowspan="4" style="background:#eff6ff; text-align:center;">วิชาพื้นฐาน<br/>(4 วิชา)</td>
              <td><strong>1. การเขียนโปรแกรมคอมพิวเตอร์</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>ผังงาน ตรรกะ เงื่อนไข ลูป และอัลกอริทึมพื้นฐาน</td>
            </tr>
            <tr>
              <td><strong>2. การเขียนแบบวิศวกรรม</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>ภาพฉายออร์โธกราฟิก ไอโซเมตริก ภาพตัด และสัญลักษณ์</td>
            </tr>
            <tr>
              <td><strong>3. กลศาสตร์วิศวกรรม</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>สมดุลแรง โครงข้อหมุน จุดศูนย์ถ่วง โมเมนต์ความเฉื่อย แรงเสียดทาน</td>
            </tr>
            <tr>
              <td><strong>4. วัสดุวิศวกรรม</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>โครงสร้างผลึก สมบัติเชิงกล เหล็ก คอนกรีต พอลิเมอร์</td>
            </tr>
            <tr>
              <td class="col-key" rowspan="4" style="background:#fff7ed; text-align:center;">วิชาเฉพาะโยธา<br/>(4 วิชา)</td>
              <td><strong>5. การวิเคราะห์โครงสร้าง</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>แรงเฉือน–โมเมนต์ดัด เส้นอิทธิพล โครงสร้างอินดีเทอร์มิเนต</td>
            </tr>
            <tr>
              <td><strong>6. ออกแบบโครงสร้าง คสล.</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>คาน เสา พื้น ฐานราก เหล็กปลอกรับแรงเฉือน (WSD / SDM)</td>
            </tr>
            <tr>
              <td><strong>7. ออกแบบโครงสร้างเหล็กและไม้</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>แรงดึง แรงอัด การโก่งเดาะ คานเหล็ก จุดต่อสลักเกลียว/เชื่อม</td>
            </tr>
            <tr>
              <td><strong>8. ปฐพีกลศาสตร์และฐานราก</strong></td>
              <td class="col-center"><strong>&ge; 60%</strong></td>
              <td>มวลดิน บดอัด การไหลซึม การทรุดตัว กำลังรับน้ำหนักดิน/เสาเข็ม</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        หลังสอบผ่านครบ 8 วิชา ต้องเข้าอบรมทดสอบความพร้อมด้านกฎหมายและจรรยาบรรณก่อนรับใบ กว.
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'การสอบระบบ <strong>CBT (Computer-Based Testing)</strong> ทราบผลคะแนนทันทีหลังกดส่ง — หากสอบตกบางวิชา <strong>ไม่ต้องสอบใหม่ทั้งหมด</strong> สามารถเก็บผลวิชาที่ผ่าน (&ge; 60%) ไว้ตามกรอบเวลาของสภาวิศวกร แล้วลงสอบซ่อมเฉพาะวิชาที่ยังไม่ผ่านได้',
    },
  });

  // ============================================================
  // PAGE 6: ตารางวางแผนอ่านก่อนสอบ
  // ============================================================
  const p06DeskSvg = `
  <svg viewBox="0 0 600 152" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <!-- Soft sky/studio wall backdrop + desk -->
    <rect x="2" y="2" width="596" height="148" rx="12" fill="#f0f7ff" stroke="#cbd5e1" stroke-width="1.4"/>
    <!-- Subtle blueprint grid on wall -->
    <g stroke="#dbeafe" stroke-width="0.8">
      <line x1="2" y1="30" x2="598" y2="30"/>
      <line x1="2" y1="60" x2="598" y2="60"/>
      <line x1="2" y1="90" x2="598" y2="90"/>
      <line x1="120" y1="2" x2="120" y2="112"/>
      <line x1="240" y1="2" x2="240" y2="112"/>
      <line x1="360" y1="2" x2="360" y2="112"/>
      <line x1="480" y1="2" x2="480" y2="112"/>
    </g>
    <!-- Wooden desk surface -->
    <rect x="2" y="110" width="596" height="40" rx="10" fill="#fde6c4" stroke="#e2b982" stroke-width="1.2"/>
    <rect x="2" y="110" width="596" height="8" fill="#f5cfa0"/>

    <!-- 1. Desk Calendar (Left) -->
    <g transform="translate(26, 26)">
      <rect x="0" y="10" width="96" height="82" rx="8" fill="#ffffff" stroke="#0e2240" stroke-width="1.6"/>
      <rect x="0" y="10" width="96" height="22" rx="7" fill="#dc2626"/>
      <rect x="0" y="24" width="96" height="8" fill="#dc2626"/>
      <!-- Rings -->
      <rect x="18" y="4" width="6" height="13" rx="3" fill="#334155"/>
      <rect x="45" y="4" width="6" height="13" rx="3" fill="#334155"/>
      <rect x="72" y="4" width="6" height="13" rx="3" fill="#334155"/>
      <text x="48" y="25.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ปฏิทินสอบ กว.</text>
      <!-- Mini calendar grid -->
      <g fill="#e2e8f0">
        <rect x="10" y="40" width="12" height="9" rx="2"/>
        <rect x="26" y="40" width="12" height="9" rx="2"/>
        <rect x="42" y="40" width="12" height="9" rx="2"/>
        <rect x="58" y="40" width="12" height="9" rx="2"/>
        <rect x="74" y="40" width="12" height="9" rx="2"/>
        <rect x="10" y="54" width="12" height="9" rx="2"/>
        <rect x="26" y="54" width="12" height="9" rx="2"/>
        <rect x="42" y="54" width="12" height="9" rx="2"/>
        <rect x="58" y="54" width="12" height="9" rx="2"/>
        <rect x="74" y="54" width="12" height="9" rx="2"/>
        <rect x="10" y="68" width="12" height="9" rx="2"/>
        <rect x="26" y="68" width="12" height="9" rx="2"/>
        <rect x="42" y="68" width="12" height="9" rx="2"/>
      </g>
      <!-- Highlighted exam day -->
      <rect x="58" y="68" width="28" height="14" rx="4" fill="#facc15" stroke="#b45309" stroke-width="1"/>
      <text x="72" y="78" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0e2240">EXAM!</text>
    </g>

    <!-- 2. Clipboard Checklist -->
    <g transform="translate(142, 18)">
      <rect x="0" y="8" width="94" height="104" rx="8" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
      <rect x="7" y="16" width="80" height="88" rx="4" fill="#ffffff"/>
      <!-- Metal clip -->
      <rect x="28" y="2" width="38" height="14" rx="4" fill="#64748b" stroke="#0e2240" stroke-width="1.2"/>
      <circle cx="47" cy="9" r="2.5" fill="#e2e8f0"/>
      <text x="47" y="30" text-anchor="middle" font-size="8.2" font-weight="700" fill="#0e2240">CHECKLIST</text>
      <!-- Check rows -->
      <g transform="translate(14, 38)">
        <rect x="0" y="0" width="9" height="9" rx="2" fill="#dcfce7" stroke="#16a34a" stroke-width="1.1"/>
        <path d="M2 4.5 L4 7 L7.5 2" fill="none" stroke="#15803d" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="14" y="2" width="48" height="5" rx="2.5" fill="#93c5fd"/>
      </g>
      <g transform="translate(14, 53)">
        <rect x="0" y="0" width="9" height="9" rx="2" fill="#dcfce7" stroke="#16a34a" stroke-width="1.1"/>
        <path d="M2 4.5 L4 7 L7.5 2" fill="none" stroke="#15803d" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="14" y="2" width="42" height="5" rx="2.5" fill="#93c5fd"/>
      </g>
      <g transform="translate(14, 68)">
        <rect x="0" y="0" width="9" height="9" rx="2" fill="#dcfce7" stroke="#16a34a" stroke-width="1.1"/>
        <path d="M2 4.5 L4 7 L7.5 2" fill="none" stroke="#15803d" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="14" y="2" width="50" height="5" rx="2.5" fill="#fdba74"/>
      </g>
      <g transform="translate(14, 83)">
        <rect x="0" y="0" width="9" height="9" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.1"/>
        <rect x="14" y="2" width="38" height="5" rx="2.5" fill="#cbd5e1"/>
      </g>
    </g>

    <!-- 3. Scientific Calculator -->
    <g transform="translate(256, 36)">
      <rect x="0" y="0" width="76" height="92" rx="9" fill="#1e293b" stroke="#0e2240" stroke-width="1.6"/>
      <rect x="8" y="8" width="60" height="22" rx="4" fill="#d9f99d" stroke="#4d7c0f" stroke-width="1"/>
      <text x="63" y="23" text-anchor="end" font-size="10.5" font-weight="700" fill="#1a2e05">≥ 60% ✓</text>
      <!-- Function keys -->
      <g fill="#475569">
        <rect x="8" y="36" width="12" height="9" rx="2"/>
        <rect x="24" y="36" width="12" height="9" rx="2"/>
        <rect x="40" y="36" width="12" height="9" rx="2"/>
        <rect x="56" y="36" width="12" height="9" rx="2" fill="#ea580c"/>
      </g>
      <!-- Number pad -->
      <g fill="#94a3b8">
        <rect x="8" y="50" width="12" height="9" rx="2"/>
        <rect x="24" y="50" width="12" height="9" rx="2"/>
        <rect x="40" y="50" width="12" height="9" rx="2"/>
        <rect x="56" y="50" width="12" height="9" rx="2" fill="#3b82f6"/>
        <rect x="8" y="63" width="12" height="9" rx="2"/>
        <rect x="24" y="63" width="12" height="9" rx="2"/>
        <rect x="40" y="63" width="12" height="9" rx="2"/>
        <rect x="56" y="63" width="12" height="9" rx="2" fill="#3b82f6"/>
        <rect x="8" y="76" width="28" height="9" rx="2"/>
        <rect x="40" y="76" width="28" height="9" rx="2" fill="#16a34a"/>
      </g>
    </g>

    <!-- 4. Stack of 4 Engineering Books -->
    <g transform="translate(352, 42)">
      <!-- Bottom book 4: บริหารงาน -->
      <rect x="0" y="62" width="118" height="20" rx="4" fill="#059669" stroke="#064e3b" stroke-width="1.3"/>
      <rect x="100" y="65" width="14" height="14" rx="2" fill="#ecfdf5"/>
      <text x="52" y="75.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">บริหารงานก่อสร้าง</text>
      <!-- Book 3: ปฐพี -->
      <rect x="6" y="42" width="110" height="20" rx="4" fill="#d97706" stroke="#78350f" stroke-width="1.3"/>
      <rect x="98" y="45" width="14" height="14" rx="2" fill="#fef3c7"/>
      <text x="54" y="55.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">ปฐพีและฐานราก</text>
      <!-- Book 2: โครงสร้าง -->
      <rect x="2" y="22" width="114" height="20" rx="4" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.3"/>
      <rect x="98" y="25" width="14" height="14" rx="2" fill="#dbeafe"/>
      <text x="52" y="35.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#ffffff">โครงสร้าง คสล. &amp; เหล็ก</text>
      <!-- Top book 1: กลศาสตร์ -->
      <rect x="10" y="2" width="102" height="20" rx="4" fill="#0e2240" stroke="#091830" stroke-width="1.3"/>
      <rect x="94" y="5" width="14" height="14" rx="2" fill="#facc15"/>
      <text x="54" y="15.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#facc15">กลศาสตร์ &amp; กำลังวัสดุ</text>
    </g>

    <!-- 5. Civil Engineer Yellow Hard Hat (Right) -->
    <g transform="translate(482, 54)">
      <!-- Shadow -->
      <ellipse cx="48" cy="70" rx="44" ry="7" fill="rgba(14,34,64,0.14)"/>
      <!-- Dome -->
      <path d="M12 58 C12 24, 84 24, 84 58 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.8"/>
      <!-- Center Ridge -->
      <path d="M40 28 C44 22, 52 22, 56 28 L58 56 L38 56 Z" fill="#fde047" stroke="#a16207" stroke-width="1.3"/>
      <!-- Side highlight -->
      <path d="M22 48 C24 36, 32 32, 36 31" fill="none" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Brim -->
      <path d="M4 58 Q48 66 92 58 Q96 63 90 66 Q48 73 6 66 Q0 63 4 58 Z" fill="#eab308" stroke="#854d0e" stroke-width="1.6"/>
      <!-- Mini pencil beside hat -->
      <g transform="translate(8, 72) rotate(-5)">
        <rect x="0" y="0" width="66" height="6" rx="1.5" fill="#f97316" stroke="#9a3412" stroke-width="1"/>
        <polygon points="66,0 74,3 66,6" fill="#fed7aa" stroke="#9a3412" stroke-width="1"/>
        <polygon points="71,1.8 74,3 71,4.2" fill="#0e2240"/>
      </g>
    </g>
  </svg>
  `;

  const p06 = renderInteriorPage({
    sectionRoman: 'I',
    sectionName: 'รู้จักใบ กว. และการสอบ',
    badge: 'ใบอนุญาต',
    title: 'ตารางวางแผนอ่านก่อนสอบ',
    subtitle: 'เช็กลิสต์ติ๊กติดตามความคืบหน้าครบทั้ง 8 หมวดสำคัญ พิมพ์วางบนโต๊ะอ่านหนังสือได้ทันที',
    pageNum: '6',
    bodyHtml: `
      <div class="diagram-box">
        ${p06DeskSvg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:28%;">วิชา</th>
              <th style="width:27%;">หน้าในเล่ม</th>
              <th style="width:19%;">วันที่อ่าน</th>
              <th style="width:13%;">ทำโจทย์ [ ]</th>
              <th style="width:13%;">ทบทวน [ ]</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">1. กฎหมายและจรรยาบรรณ</td>
              <td class="col-center">หน้า 7–11 (เจาะลึก 58–64)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
            <tr>
              <td class="col-key">2. กลศาสตร์วิศวกรรม</td>
              <td class="col-center">หน้า 12–16 (เจาะลึก 65–71)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
            <tr>
              <td class="col-key">3. กำลังวัสดุ</td>
              <td class="col-center">หน้า 17–21 (เจาะลึก 72–78)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
            <tr>
              <td class="col-key">4. วิเคราะห์โครงสร้าง</td>
              <td class="col-center">หน้า 22–26 (เจาะลึก 79–85)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
            <tr>
              <td class="col-key">5. ออกแบบ คสล.</td>
              <td class="col-center">หน้า 27–32 (เจาะลึก 86–91)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
            <tr>
              <td class="col-key">6. ออกแบบเหล็ก</td>
              <td class="col-center">หน้า 33 (เจาะลึก 89–92)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
            <tr>
              <td class="col-key">7. ปฐพีและฐานราก</td>
              <td class="col-center">หน้า 34–40 (เจาะลึก 93–99)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
            <tr>
              <td class="col-key">8. บริหารงานก่อสร้าง</td>
              <td class="col-center">หน้า 41–45 (เจาะลึก 100–106)</td>
              <td class="col-center" style="color:#94a3b8;">____ / ____</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
              <td class="col-center" style="font-size:12pt;">&#9744;</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="three-cards">
        <div class="mini-card blue">
          <div class="mini-card-title">สัปดาห์ที่ 1 : ปูพื้น</div>
          <p>อ่านเรียงหมวด 1–4 วันละ 1 บท วาด FBD และจำสูตรคานพื้นฐานให้คล่อง</p>
        </div>
        <div class="mini-card peach">
          <div class="mini-card-title">สัปดาห์ที่ 2 : วิชาเฉพาะ</div>
          <p>เก็บหมวด 5–8 (คสล. เหล็ก ปฐพี CPM) พร้อมฝึกกดเครื่องคิดเลขให้ไว</p>
        </div>
        <div class="mini-card mint">
          <div class="mini-card-title">3 วันสุดท้าย : ซ้อมจริง</div>
          <p>ทำข้อสอบจำลองหน้า 46–48 จับเวลาจริง แล้วทวนตารางสรุปหน้า 49</p>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'รู้หรือไม่? แปลงหน่วยแม่นช่วยเก็บคะแนนฟรี',
      html: 'ข้อสอบโยธามักสลับใช้หน่วย SI และระบบเมตริกหน้างาน จำค่าแปลงหลักนี้ให้ขึ้นใจ: <strong>1 kgf &approx; 9.81 N</strong> &bull; <strong>1 MPa (N/mm²) &approx; 10.2 ksc (kgf/cm²)</strong> &bull; <strong>1 ตัน &approx; 9.81 kN</strong> (&approx; 10 kN สำหรับเช็กคำตอบเร็ว) &bull; <strong>1 kN/m² = 1 kPa</strong>',
    },
  });

  // ============================================================
  // PAGE 7: พ.ร.บ.วิศวกร พ.ศ. 2542 ที่ต้องรู้
  // ============================================================
  const p07Svg = `
  <svg viewBox="0 0 600 182" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p07-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="174" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">ลำดับศักดิ์กฎหมายควบคุมวิชาชีพวิศวกรรมในประเทศไทย</text>

    <!-- Level 1: พ.ร.บ.วิศวกร 2542 -->
    <rect x="130" y="33" width="340" height="36" rx="8" fill="#0e2240"/>
    <text x="300" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#facc15">1. พ.ร.บ.วิศวกร พ.ศ. 2542 (กฎหมายแม่บท)</text>
    <text x="300" y="63" text-anchor="middle" font-size="8.6" fill="#e2e8f0">จัดตั้งสภาวิศวกร · กำหนดระบบใบอนุญาต · บทกำหนดโทษอาญาและวินัย</text>

    <line x1="300" y1="69" x2="300" y2="83" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p07-arr)"/>
    <text x="310" y="79" font-size="8" font-weight="600" fill="#475569">ให้อำนาจออกกฎหมายลำดับรอง</text>

    <!-- Level 2: กฎกระทรวง 2550 -->
    <rect x="85" y="86" width="430" height="36" rx="8" fill="#1d4ed8"/>
    <text x="300" y="102" text-anchor="middle" font-size="10.8" font-weight="700" fill="#ffffff">2. กฎกระทรวง พ.ศ. 2550 (กำหนดสาขาและงานวิศวกรรมควบคุม)</text>
    <text x="300" y="116" text-anchor="middle" font-size="8.6" fill="#dbeafe">ระบุ 7 สาขาวิศวกรรมควบคุม และกำหนดประเภท–ขนาดโครงสร้างที่ต้องมีใบ กว.</text>

    <line x1="300" y1="122" x2="300" y2="136" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p07-arr)"/>
    <text x="310" y="132" font-size="8" font-weight="600" fill="#475569">กำหนดรายละเอียดวิธีปฏิบัติ</text>

    <!-- Level 3: ข้อบังคับสภาวิศวกร -->
    <rect x="38" y="139" width="524" height="32" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
    <text x="300" y="153" text-anchor="middle" font-size="10.4" font-weight="700" fill="#065f46">3. ข้อบังคับและระเบียบสภาวิศวกร</text>
    <text x="300" y="165" text-anchor="middle" font-size="8.5" fill="#334155">ขอบเขตงานแต่ละระดับ (ภย./สย./วย.) · เกณฑ์สอบ CBT · จรรยาบรรณ · การต่ออายุและ PDU</text>
  </svg>
  `;

  const p07 = renderInteriorPage({
    sectionRoman: 'II',
    sectionName: 'กฎหมายและจรรยาบรรณ',
    badge: 'กฎหมาย',
    title: 'พ.ร.บ.วิศวกร พ.ศ. 2542 ที่ต้องรู้',
    subtitle: 'กฎหมายแม่บทของวิศวกรไทย 7 สาขาควบคุม โครงสร้างสภาวิศวกร และบทกำหนดโทษสำคัญ',
    pageNum: '7',
    bodyHtml: `
      <div class="diagram-box">
        ${p07Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:31%;">หัวข้อตามกฎหมาย</th>
              <th style="width:69%;">สาระสำคัญที่ออกข้อสอบบ่อย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">7 สาขาวิศวกรรมควบคุม</td>
              <td><strong>โยธา</strong>, <strong>เหมืองแร่</strong>, <strong>เครื่องกล</strong>, <strong>ไฟฟ้า</strong>, <strong>อุตสาหการ</strong>, <strong>สิ่งแวดล้อม</strong> และ <strong>เคมี</strong> (รวม 7 สาขาตามกฎกระทรวงฯ พ.ศ. 2550)</td>
            </tr>
            <tr>
              <td class="col-key">คณะกรรมการสภาวิศวกร</td>
              <td>มีจำนวน <strong>20 คน</strong> วาระละ 3 ปี ประกอบด้วย กรรมการเลือกตั้งจากสมาชิกสามัญ <strong>10 คน</strong> + จากสถาบันอุดมศึกษา <strong>5 คน</strong> + คณะรัฐมนตรีแต่งตั้ง <strong>5 คน</strong> (ไม่เกิน 2 วาระติดต่อกัน)</td>
            </tr>
            <tr>
              <td class="col-key">ทำงานโดยไม่มีใบอนุญาต<br/>(มาตรา 45 / โทษ มาตรา 71)</td>
              <td>ผู้ใดประกอบวิชาชีพวิศวกรรมควบคุมโดยไม่ได้รับใบอนุญาต หรือทำงานระหว่างถูกสั่งพักใช้ใบอนุญาต ต้องระวางโทษ <strong>จำคุกไม่เกิน 3 ปี</strong> หรือ <strong>ปรับไม่เกิน 60,000 บาท</strong> หรือทั้งจำทั้งปรับ</td>
            </tr>
            <tr>
              <td class="col-key">แอบอ้างใช้คำว่าวิศวกร<br/>(มาตรา 47 / โทษ มาตรา 72)</td>
              <td>ผู้ใดแสดงด้วยวิธีใดๆ ให้ผู้อื่นเข้าใจว่าตนมีสิทธิประกอบวิชาชีพควบคุมโดยไม่มีใบอนุญาต ต้องระวางโทษ <strong>จำคุกไม่เกิน 1 ปี</strong> หรือ <strong>ปรับไม่เกิน 20,000 บาท</strong> หรือทั้งจำทั้งปรับ</td>
            </tr>
            <tr>
              <td class="col-key">สภานายกพิเศษ</td>
              <td><strong>รัฐมนตรีว่าการกระทรวงมหาดไทย</strong> ดำรงตำแหน่งสภานายกพิเศษแห่งสภาวิศวกร มีอำนาจกำกับดูแลและยับยั้งมติข้อบังคับของสภาวิศวกรได้ตามกฎหมาย</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="highlight-banner">
        สูตรจำโทษอาญา: &nbsp; เถื่อนลงมือทำ (ม.45 &rarr; ม.71) = 3 ปี / 60,000 บาท &nbsp;|&nbsp; แอบอ้างโชว์ตัว (ม.47 &rarr; ม.72) = 1 ปี / 20,000 บาท
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎเหล็กเรื่องบทลงโทษ',
      html: 'ข้อสอบมักสลับตัวเลขระหว่าง <strong>มาตรา 71 (ทำงานไม่มีใบ กว.: จำคุก &le; 3 ปี ปรับ &le; 60,000 บาท)</strong> กับ <strong>มาตรา 72 (แอบอ้างแสดงตน: จำคุก &le; 1 ปี ปรับ &le; 20,000 บาท)</strong> — จำหลักง่ายๆ ว่า <em>“ลงมือทำจริงเสี่ยงอันตรายกว่า โทษจึงหนักเป็น 3 เท่า”</em>',
    },
  });

  // ============================================================
  // PAGE 8: งานวิศวกรรมควบคุม
  // ============================================================
  const p08Svg = `
  <svg viewBox="0 0 600 162" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="4" y="4" width="592" height="154" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">6 ลักษณะงานวิศวกรรมควบคุมตาม พ.ร.บ.วิศวกร พ.ศ. 2542</text>

    <!-- Row 1: Cards 1-3 -->
    <!-- 1 -->
    <rect x="18" y="34" width="180" height="54" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.4"/>
    <circle cx="38" cy="54" r="11" fill="#0e2240"/>
    <text x="38" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#facc15">1</text>
    <text x="56" y="51" font-size="10.2" font-weight="700" fill="#0e2240">งานให้คำปรึกษา</text>
    <text x="56" y="65" font-size="8.3" fill="#475569">ให้ข้อแนะนำ ตรวจวินิจฉัย</text>
    <text x="56" y="77" font-size="8.2" font-weight="700" fill="#b45309">★ สงวนเฉพาะระดับ วย.</text>

    <!-- 2 -->
    <rect x="210" y="34" width="180" height="54" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.4"/>
    <circle cx="230" cy="54" r="11" fill="#2563eb"/>
    <text x="230" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2</text>
    <text x="248" y="51" font-size="10.2" font-weight="700" fill="#0e2240">งานวางโครงการ</text>
    <text x="248" y="65" font-size="8.3" fill="#475569">ศึกษาความเป็นไปได้ วางผัง</text>
    <text x="248" y="77" font-size="8.3" fill="#475569">และวางแผนระบบโครงสร้าง</text>

    <!-- 3 -->
    <rect x="402" y="34" width="180" height="54" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.4"/>
    <circle cx="422" cy="54" r="11" fill="#2563eb"/>
    <text x="422" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3</text>
    <text x="440" y="51" font-size="10.2" font-weight="700" fill="#0e2240">ออกแบบและคำนวณ</text>
    <text x="440" y="65" font-size="8.3" fill="#475569">วิเคราะห์ คำนวณรายการ</text>
    <text x="440" y="77" font-size="8.3" fill="#475569">จัดทำแบบและข้อกำหนด</text>

    <!-- Row 2: Cards 4-6 -->
    <!-- 4 -->
    <rect x="18" y="96" width="180" height="52" rx="8" fill="#ffffff" stroke="#fdba74" stroke-width="1.4"/>
    <circle cx="38" cy="116" r="11" fill="#ea580c"/>
    <text x="38" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">4</text>
    <text x="56" y="113" font-size="10" font-weight="700" fill="#0e2240">ควบคุมการสร้าง/ผลิต</text>
    <text x="56" y="127" font-size="8.3" fill="#475569">อำนวยการก่อสร้างหน้างาน</text>
    <text x="56" y="139" font-size="8.3" fill="#475569">ให้ถูกต้องตามแบบและปลอดภัย</text>

    <!-- 5 -->
    <rect x="210" y="96" width="180" height="52" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.4"/>
    <circle cx="230" cy="116" r="11" fill="#059669"/>
    <text x="230" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">5</text>
    <text x="248" y="113" font-size="10.2" font-weight="700" fill="#0e2240">พิจารณาตรวจสอบ</text>
    <text x="248" y="127" font-size="8.3" fill="#475569">ค้นคว้า ทดสอบ วิเคราะห์</text>
    <text x="248" y="139" font-size="8.3" fill="#475569">ประเมินความมั่นคงแข็งแรง</text>

    <!-- 6 -->
    <rect x="402" y="96" width="180" height="52" rx="8" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.4"/>
    <circle cx="422" cy="116" r="11" fill="#7c3aed"/>
    <text x="422" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">6</text>
    <text x="440" y="113" font-size="10.2" font-weight="700" fill="#0e2240">งานอำนวยการใช้</text>
    <text x="440" y="127" font-size="8.3" fill="#475569">ดูแลการใช้ การบำรุงรักษา</text>
    <text x="440" y="139" font-size="8.3" fill="#475569">และซ่อมแซมระบบให้ปลอดภัย</text>
  </svg>
  `;

  const p08 = renderInteriorPage({
    sectionRoman: 'II',
    sectionName: 'กฎหมายและจรรยาบรรณ',
    badge: 'กฎหมาย',
    title: 'งานวิศวกรรมควบคุม',
    subtitle: 'เกณฑ์ขนาดโครงสร้างโยธาตามกฎกระทรวง พ.ศ. 2550 และขีดจำกัดของภาคีวิศวกร (ภย.)',
    pageNum: '8',
    bodyHtml: `
      <div class="diagram-box">
        ${p08Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:20%;">ประเภทงานโยธา</th>
              <th style="width:42%;">เกณฑ์เข้าข่ายวิศวกรรมควบคุม (กฎกระทรวง 2550)</th>
              <th style="width:38%;">ขอบเขตงานระดับภาคีวิศวกร (ภย.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">อาคารทั่วไป</td>
              <td>สูง <strong>&ge; 3 ชั้น</strong> (หรือสูง &ge; 15 ม. ตามเกณฑ์อาคารใหญ่) หรือชั้นใดสูง &ge; 4 ม. หรือช่วงคาน <strong>&ge; 5 ม.</strong></td>
              <td>ออกแบบได้สูง <strong>&le; 4 ชั้น</strong> (ช่วงคาน &le; 5 ม.)<br/>คุมงานก่อสร้างได้สูง <strong>&le; 8 ชั้น</strong></td>
            </tr>
            <tr>
              <td class="col-key">อาคารสาธารณะ</td>
              <td><strong>ทุกขนาด</strong> (เช่น โรงเรียน โรงพยาบาล ห้างสรรพสินค้า โรงมหรสพ)</td>
              <td><strong>ห้ามออกแบบเอง</strong> ทำได้เฉพาะคุมงาน/ตรวจสอบตามขนาดที่ข้อบังคับกำหนด</td>
            </tr>
            <tr>
              <td class="col-key">สะพาน / ทางยกระดับ</td>
              <td>สะพานที่มีความยาวช่วงคานระหว่างศูนย์กลางตอม่อ <strong>&ge; 10 ม.</strong></td>
              <td>ออกแบบช่วงคานขนาดเล็กตามเกณฑ์ (<strong>&le; 12 ม.</strong>) ส่วนสะพานขนาดใหญ่ต้องระดับ สย./วย.</td>
            </tr>
            <tr>
              <td class="col-key">เขื่อน / ฝาย / คันกั้นน้ำ</td>
              <td>เขื่อนสูง <strong>&ge; 2.5 ม.</strong> หรือเก็บกักน้ำ <strong>&ge; 100,000 ลบ.ม.</strong></td>
              <td>ทำได้เฉพาะงานขนาดเล็กและคุมงานภายใต้ขอบเขต (เขื่อนขนาดใหญ่ต้อง สย./วย.)</td>
            </tr>
            <tr>
              <td class="col-key">ถังเก็บน้ำ / ไซโล</td>
              <td>ถังเก็บน้ำหรือของเหลวที่มีความจุ <strong>&ge; 100 ลบ.ม.</strong> หรือโครงสร้างหอถังสูงตามเกณฑ์</td>
              <td>ออกแบบ/คุมงานได้เฉพาะขนาดไม่เกินเกณฑ์ที่ข้อบังคับฯ กำหนดไว้สำหรับระดับ ภย.</td>
            </tr>
            <tr>
              <td class="col-key">งานขุดดิน / ฐานราก</td>
              <td>โครงสร้างป้องกันดินพังหรืองานขุดลึก <strong>&ge; 2.5 ม.</strong> และโครงสร้างใต้ดินสาธารณะ</td>
              <td>คุมงานและออกแบบเบื้องต้นตามความลึกและกำลังรับน้ำหนักที่กำหนดไว้</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎจำแม่นสำหรับภาคีวิศวกรโยธา',
      html: 'จำตัวเลขยอดฮิต 3 ชุด: <strong>อาคารควบคุมเริ่มที่ 3 ชั้น / ช่วงคาน 5 ม.</strong> &bull; <strong>อาคารสาธารณะควบคุมทุกขนาด (ภย. ห้ามออกแบบ)</strong> &bull; <strong>งานให้คำปรึกษาทำได้เฉพาะวุฒิวิศวกร (วย.) เท่านั้น</strong> — ก่อนเซ็นงานทุกครั้งต้องเช็กข้อบังคับสภาวิศวกรเรื่องขอบเขตงานฉบับล่าสุดเสมอ',
    },
  });

  // ============================================================
  // PAGE 9: จรรยาบรรณวิชาชีพ
  // ============================================================
  const p09EthicsSvg = `
  <svg viewBox="0 0 240 236" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <rect x="2" y="2" width="236" height="232" rx="12" fill="#f0f7ff" stroke="#cbd5e1" stroke-width="1.4"/>
    <!-- Decorative subtle circle behind shield -->
    <circle cx="120" cy="82" r="56" fill="#dbeafe" opacity="0.65"/>

    <!-- Top Safety Shield Emblem -->
    <g transform="translate(88, 16)">
      <path d="M32 2 L60 12 L60 36 C60 54 46 66 32 72 C18 66 4 54 4 36 L4 12 Z" fill="#0e2240" stroke="#facc15" stroke-width="2.2"/>
      <path d="M32 9 L53 17 L53 35 C53 49 42 59 32 64 C22 59 11 49 11 35 L11 17 Z" fill="#1e3a8a"/>
      <path d="M21 37 L29 45 L44 26" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <text x="120" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0e2240">ความปลอดภัยสาธารณะสูงสุด</text>

    <!-- Golden Balance Scales -->
    <g transform="translate(22, 108)">
      <line x1="98" y1="8" x2="98" y2="56" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
      <rect x="76" y="54" width="44" height="6" rx="3" fill="#0e2240"/>
      <!-- Beam -->
      <line x1="36" y1="18" x2="160" y2="18" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
      <circle cx="98" cy="18" r="4.5" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>
      <!-- Left pan: จรรยาบรรณ -->
      <line x1="36" y1="18" x2="22" y2="44" stroke="#92400e" stroke-width="1.4"/>
      <line x1="36" y1="18" x2="50" y2="44" stroke="#92400e" stroke-width="1.4"/>
      <path d="M18 44 Q36 55 54 44 Z" fill="#facc15" stroke="#92400e" stroke-width="1.4"/>
      <text x="36" y="13" text-anchor="middle" font-size="8" font-weight="700" fill="#1e40af">ซื่อสัตย์</text>
      <!-- Right pan: มาตรฐาน -->
      <line x1="160" y1="18" x2="146" y2="44" stroke="#92400e" stroke-width="1.4"/>
      <line x1="160" y1="18" x2="174" y2="44" stroke="#92400e" stroke-width="1.4"/>
      <path d="M142 44 Q160 55 178 44 Z" fill="#facc15" stroke="#92400e" stroke-width="1.4"/>
      <text x="160" y="13" text-anchor="middle" font-size="8" font-weight="700" fill="#065f46">มาตรฐาน</text>
    </g>

    <!-- Bottom: Blueprint Signing & Verification -->
    <g transform="translate(18, 174)">
      <!-- Blueprint Sheet -->
      <rect x="0" y="4" width="144" height="46" rx="6" fill="#2563eb" stroke="#0e2240" stroke-width="1.5"/>
      <rect x="6" y="10" width="132" height="34" rx="3" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
      <!-- Mini structural elevation on blueprint -->
      <rect x="16" y="17" width="38" height="20" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
      <line x1="16" y1="27" x2="54" y2="27" stroke="#1d4ed8" stroke-width="1"/>
      <line x1="35" y1="17" x2="35" y2="37" stroke="#1d4ed8" stroke-width="1"/>
      <!-- Signature line & verified stamp -->
      <line x1="66" y1="32" x2="126" y2="32" stroke="#64748b" stroke-width="1" stroke-dasharray="2 1.5"/>
      <path d="M72 28 Q82 18 90 27 T108 26" fill="none" stroke="#0e2240" stroke-width="1.8" stroke-linecap="round"/>
      <text x="96" y="41" text-anchor="middle" font-size="7" font-weight="700" fill="#1e3a8a">ตรวจจริง &amp; ลงนามรับรอง</text>

      <!-- Fountain Pen Signing -->
      <g transform="translate(154, 4) rotate(22)">
        <rect x="8" y="0" width="10" height="34" rx="3" fill="#0e2240"/>
        <rect x="8" y="24" width="10" height="4" fill="#facc15"/>
        <polygon points="8,34 18,34 13,44" fill="#cbd5e1" stroke="#0e2240" stroke-width="1"/>
      </g>
      <!-- Green Verified Badge -->
      <circle cx="188" cy="36" r="14" fill="#10b981" stroke="#065f46" stroke-width="1.4"/>
      <path d="M182 36 L186.5 40.5 L194.5 31" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </svg>
  `;

  const p09 = renderInteriorPage({
    sectionRoman: 'II',
    sectionName: 'กฎหมายและจรรยาบรรณ',
    badge: 'กฎหมาย',
    title: 'จรรยาบรรณวิชาชีพ',
    subtitle: 'หลักความซื่อสัตย์และความรับผิดชอบ 8 ประการตามข้อบังคับสภาวิศวกรว่าด้วยจรรยาบรรณ',
    pageNum: '9',
    bodyHtml: `
      <div style="display:grid; grid-template-columns:1.22fr 0.78fr; gap:3.8mm; align-items:stretch;">
        <div style="background:#f8fafc; border:1.2px solid #cbd5e1; border-radius:11px; padding:8px 10px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="font-family:var(--font-display); font-size:10.5pt; font-weight:700; color:#0e2240; border-bottom:1px solid #dbe7f4; padding-bottom:3.5px; margin-bottom:4px;">
            8 หน้าที่หลักที่วิศวกรต้องยึดถือ
          </div>
          <div style="display:flex; flex-direction:column; gap:3.8px; font-size:8.6pt; line-height:1.32; color:#334155;">
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#0e2240; color:#facc15; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">1</span><div><strong style="color:#0e2240;">ความปลอดภัยสาธารณะมาก่อน:</strong> ไม่ทำสิ่งใดที่เสี่ยงต่อชีวิตและทรัพย์สิน</div></div>
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#2563eb; color:#ffffff; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">2</span><div><strong style="color:#0e2240;">ไม่เซ็นงานที่ไม่ได้ตรวจจริง:</strong> ห้ามรับจ้างเซ็นแบบหรือคุมงานแทนผู้อื่น</div></div>
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#ea580c; color:#ffffff; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">3</span><div><strong style="color:#0e2240;">ไม่รับงานเกินความสามารถ:</strong> ยึดขอบเขตระดับใบอนุญาตและความเชี่ยวชาญ</div></div>
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#059669; color:#ffffff; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">4</span><div><strong style="color:#0e2240;">รักษาความลับผู้ว่าจ้าง:</strong> ไม่เปิดเผยแบบหรือข้อมูลประมูลโดยไร้ความยินยอม</div></div>
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#7c3aed; color:#ffffff; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">5</span><div><strong style="color:#0e2240;">ปลอดผลประโยชน์ทับซ้อน:</strong> ไม่รับค่านายหน้าหรือสินบนจากผู้รับเหมา</div></div>
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#0284c7; color:#ffffff; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">6</span><div><strong style="color:#0e2240;">ซื่อสัตย์ ไม่โฆษณาเกินจริง:</strong> ไม่โอ้อวดคุณวุฒิและไม่ทับถมเพื่อนร่วมวิชาชีพ</div></div>
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#d97706; color:#ffffff; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">7</span><div><strong style="color:#0e2240;">ไม่แย่งงานและไม่คัดลอกแบบ:</strong> เคารพสิทธิ์และผลงานของวิศวกรผู้อื่น</div></div>
            <div style="display:flex; align-items:flex-start; gap:6px;"><span style="background:#dc2626; color:#ffffff; font-weight:700; font-size:7.6pt; width:16px; height:16px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;">8</span><div><strong style="color:#0e2240;">ไม่ละทิ้งงานโดยไร้เหตุผล:</strong> ปฏิบัติหน้าที่ตามหลักวิชาการจนครบถ้วน</div></div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; justify-content:space-between; gap:2.2mm;">
          <div class="diagram-box">
            ${p09EthicsSvg}
          </div>
          <div style="background:#0e2240; color:#ffffff; border-radius:8px; padding:6px 8px; text-align:center; font-size:8.4pt; line-height:1.35;">
            <strong style="color:#facc15;">หัวใจของจรรยาบรรณวิศวกร</strong><br/>
            ลายเซ็นของวิศวกรคือคำรับรองความปลอดภัยต่อชีวิตผู้ใช้อาคาร
          </div>
        </div>
      </div>

      <div class="three-cards">
        <div class="mini-card blue">
          <div class="mini-card-title">ต่อสาธารณะและสังคม</div>
          <p>ยึดมั่นในความปลอดภัย มาตรฐานวิศวกรรม และผลกระทบต่อสิ่งแวดล้อมเหนือผลกำไรส่วนตน</p>
        </div>
        <div class="mini-card peach">
          <div class="mini-card-title">ต่อผู้ว่าจ้างและลูกค้า</div>
          <p>ปฏิบัติหน้าที่ด้วยความซื่อสัตย์ รักษาความลับ ไม่เรียกหรือรับผลประโยชน์แอบแฝงจากคู่สัญญา</p>
        </div>
        <div class="mini-card mint">
          <div class="mini-card-title">ต่อเพื่อนร่วมวิชาชีพ</div>
          <p>ไม่แย่งงาน ไม่คัดลอกแบบโดยไม่ได้รับอนุญาต และไม่ลดค่าจ้างต่ำกว่ามาตรฐานเพื่อตัดหน้า</p>
        </div>
      </div>

      <div class="highlight-banner">
        ลำดับความสำคัญในการตัดสินใจ: &nbsp; 1. ความปลอดภัยสาธารณะ &nbsp;&gt;&nbsp; 2. กฎหมายและมาตรฐาน &nbsp;&gt;&nbsp; 3. ผลประโยชน์ผู้ว่าจ้าง
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'เมื่อเจอข้อสอบจรรยาบรรณที่ให้เลือกสถานการณ์ขัดแย้ง เช่น <strong>เจ้าของโครงการสั่งลดเหล็กเพื่อประหยัดงบ</strong> คำตอบที่ถูกต้องเสมอคือ <strong>ปฏิเสธและชี้แจงตามหลักวิศวกรรม</strong> เพราะวิศวกรต้องยึดความปลอดภัยของสาธารณะเหนือคำสั่งของผู้ว่าจ้าง',
    },
  });

  // ============================================================
  // PAGE 10: กรณีศึกษาจรรยาบรรณ
  // ============================================================
  const p10 = renderInteriorPage({
    sectionRoman: 'II',
    sectionName: 'กฎหมายและจรรยาบรรณ',
    badge: 'กฎหมาย',
    title: 'กรณีศึกษาจรรยาบรรณ',
    subtitle: '4 สถานการณ์ตัวอย่างแนวข้อสอบ กว. พร้อมการวิเคราะห์ความผิดและระดับโทษทางวินัย',
    pageNum: '10',
    bodyHtml: `
      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:36%;">เหตุการณ์ (แนวข้อสอบ)</th>
              <th style="width:29%;">ผิดหลักข้อไหน</th>
              <th style="width:35%;">แนวทางที่ถูกต้อง</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong style="color:#0e2240;">กรณีที่ 1: รับจ้างเซ็นแบบไม่ได้คำนวณเอง</strong><br/>ผู้รับเหมาส่งแบบบ้าน 3 ชั้นพร้อมเงินค่าเซ็นมาให้ ภย. ลงนามรับรองโดยไม่ได้ส่งรายการคำนวณให้ตรวจ</td>
              <td>ผิดข้อบังคับฯ เรื่อง <strong>ลงลายมือชื่อในงานที่ตนไม่ได้ทำ ตรวจสอบ หรือควบคุม</strong> ด้วยตนเอง</td>
              <td>ปฏิเสธการเซ็นทันที หากรับทำต้องตรวจสอบแบบและคำนวณโครงสร้างใหม่ให้มั่นใจในความปลอดภัยครบทุกชิ้นส่วน</td>
            </tr>
            <tr>
              <td><strong style="color:#0e2240;">กรณีที่ 2: แย่งงานตัดราคาหลังรู้ราคาคู่แข่ง</strong><br/>วิศวกร ก. แอบทราบใบเสนอราคาของวิศวกร ข. จากคนใน จึงรีบเสนอราคาต่ำกว่าเพื่อแย่งสัญญา</td>
              <td>ผิดจรรยาบรรณต่อผู้ร่วมวิชาชีพ ฐาน <strong>แย่งงานและแข่งขันไม่เป็นธรรม</strong> โดยอาศัยข้อมูลมิชอบ</td>
              <td>ยื่นข้อเสนอตามกรอบเวลาและต้นทุนวิชาชีพอย่างโปร่งใส ไม่ใช้ข้อมูลลับของคู่แข่งมาตัดราคาแย่งงาน</td>
            </tr>
            <tr>
              <td><strong style="color:#0e2240;">กรณีที่ 3: รับค่าแนะนำจากผู้รับเหมาขณะคุมงาน</strong><br/>วิศวกรคุมงานรับเงินเปอร์เซ็นต์จากร้านขายเหล็กและผู้รับเหมา แลกกับการอนุมัติวัสดุและตรวจรับงานไวขึ้น</td>
              <td>ผิดหลัก <strong>ความซื่อสัตย์และผลประโยชน์ทับซ้อน</strong> (รับสินจ้างจากคู่สัญญาอื่นนอกจากผู้ว่าจ้าง)</td>
              <td>ปฏิเสธผลประโยชน์ทุกชนิดจากผู้รับเหมา/ผู้ขายวัสดุ ตรวจรับงานตามแบบและผลทดสอบคุณภาพจริงเท่านั้น</td>
            </tr>
            <tr>
              <td><strong style="color:#0e2240;">กรณีที่ 4: ออกแบบอาคารสูงเกินขอบเขตภาคี</strong><br/>ภาคีวิศวกรโยธา (ภย.) รับออกแบบและเซ็นรายการคำนวณอาคารสูง 6 ชั้น โดยอ้างว่าเคยช่วยรุ่นพี่ทำมาก่อน</td>
              <td>ผิดทั้ง พ.ร.บ.วิศวกร (<strong>เกินขอบเขตใบอนุญาต</strong>) และจรรยาบรรณ (รับงานเกินสิทธิที่กฎหมายให้)</td>
              <td>แจ้งผู้ว่าจ้างและปฏิเสธการลงนามเป็นผู้ออกแบบหลัก โดยให้สามัญวิศวกร (สย.) ขึ้นไปเป็นผู้รับผิดชอบลงนาม</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="background:#f8fafc; border:1.2px solid #cbd5e1; border-radius:10px; padding:8px 11px;">
        <div style="font-family:var(--font-display); font-size:10pt; font-weight:700; color:#0e2240; margin-bottom:6px; text-align:center;">
          ลำดับโทษทางวินัยเมื่อกระทำผิดจรรยาบรรณ (จากเบาไปหนัก)
        </div>
        <div style="display:grid; grid-template-columns:1fr auto 1fr auto 1.25fr auto 1fr; align-items:center; gap:4px; text-align:center;">
          <div style="background:#eff6ff; border:1.2px solid #93c5fd; border-radius:7px; padding:5px 4px;">
            <div style="font-family:var(--font-display); font-size:9.2pt; font-weight:700; color:#1d4ed8;">1. ตักเตือน</div>
            <div style="font-size:7.6pt; color:#475569;">ความผิดเล็กน้อย</div>
          </div>
          <div style="font-weight:700; color:#64748b;">&rarr;</div>
          <div style="background:#fefce8; border:1.2px solid #fde047; border-radius:7px; padding:5px 4px;">
            <div style="font-family:var(--font-display); font-size:9.2pt; font-weight:700; color:#854d0e;">2. ภาคทัณฑ์</div>
            <div style="font-size:7.6pt; color:#475569;">ทำทัณฑ์บนไว้</div>
          </div>
          <div style="font-weight:700; color:#64748b;">&rarr;</div>
          <div style="background:#fff7ed; border:1.2px solid #fb923c; border-radius:7px; padding:5px 4px;">
            <div style="font-family:var(--font-display); font-size:9.2pt; font-weight:700; color:#c2410c;">3. พักใช้ใบอนุญาต</div>
            <div style="font-size:7.6pt; color:#475569;">มีกำหนดไม่เกิน 5 ปี</div>
          </div>
          <div style="font-weight:700; color:#64748b;">&rarr;</div>
          <div style="background:#fef2f2; border:1.2px solid #fca5a5; border-radius:7px; padding:5px 4px;">
            <div style="font-family:var(--font-display); font-size:9.2pt; font-weight:700; color:#b91c1c;">4. เพิกถอน</div>
            <div style="font-size:7.6pt; color:#475569;">ขอใหม่หลังพ้น 5 ปี</div>
          </div>
        </div>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎการพิจารณาโทษทางจรรยาบรรณ',
      html: '<strong>คณะกรรมการจรรยาบรรณ</strong> มีอำนาจสั่งลงโทษได้ 4 ระดับ คือ <strong>ตักเตือน &rarr; ภาคทัณฑ์ &rarr; พักใช้ไม่เกิน 5 ปี &rarr; เพิกถอนใบอนุญาต</strong> ผู้ถูกเพิกถอนจะยื่นขอใบอนุญาตใหม่ได้เมื่อพ้นกำหนด <strong>5 ปี</strong> และโทษทางวินัยนี้ <em>ไม่ตัดสิทธิ</em> การถูกฟ้องร้องทางแพ่งหรืออาญาหากเกิดความเสียหาย',
    },
  });

  // ============================================================
  // PAGE 11: ต่ออายุและพัฒนาตัวเอง
  // ============================================================
  const p11Svg = `
  <svg viewBox="0 0 600 174" width="100%" xmlns="http://www.w3.org/2000/svg" style="font-family:'IBM Plex Sans Thai',sans-serif;">
    <defs>
      <marker id="p11-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0e2240"/>
      </marker>
    </defs>

    <rect x="4" y="4" width="592" height="166" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="300" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0e2240">วงจรการต่ออายุใบอนุญาต 5 ปี และการพัฒนาวิชาชีพต่อเนื่อง</text>

    <!-- Center Core Badge -->
    <circle cx="300" cy="98" r="36" fill="#0e2240"/>
    <text x="300" y="94" text-anchor="middle" font-size="10.2" font-weight="700" fill="#facc15">วงจรใบ กว.</text>
    <text x="300" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ทุก 5 ปี</text>

    <!-- Node 1: Top-Left -->
    <rect x="26" y="34" width="206" height="50" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
    <circle cx="46" cy="59" r="11" fill="#2563eb"/>
    <text x="46" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">1</text>
    <text x="64" y="54" font-size="10" font-weight="700" fill="#0e2240">ใบอนุญาตมีอายุ 5 ปี</text>
    <text x="64" y="69" font-size="8.4" fill="#475569">ทำงานตามขอบเขตและบันทึกผลงาน</text>

    <!-- Arrow 1 -> 2 (Top) -->
    <line x1="236" y1="54" x2="360" y2="54" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p11-arr)"/>

    <!-- Node 2: Top-Right -->
    <rect x="368" y="34" width="206" height="50" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
    <circle cx="388" cy="59" r="11" fill="#059669"/>
    <text x="388" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">2</text>
    <text x="406" y="54" font-size="10" font-weight="700" fill="#065f46">สะสมหน่วยความรู้ CPD/PDU</text>
    <text x="406" y="69" font-size="8.4" fill="#475569">อบรม สัมมนา ศึกษาต่อ หรือเขียนบทความ</text>

    <!-- Arrow 2 -> 3 (Right) -->
    <line x1="471" y1="86" x2="471" y2="104" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p11-arr)"/>

    <!-- Node 3: Bottom-Right -->
    <rect x="368" y="110" width="206" height="50" rx="9" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
    <circle cx="388" cy="135" r="11" fill="#ea580c"/>
    <text x="388" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">3</text>
    <text x="406" y="130" font-size="10" font-weight="700" fill="#9a3412">ยื่นต่ออายุก่อนหมด 180 วัน</text>
    <text x="406" y="145" font-size="8.4" fill="#475569">ต่อออนไลน์ล่วงหน้า ไม่ให้สิทธิ์ขาดตอน</text>

    <!-- Arrow 3 -> 4 (Bottom) -->
    <line x1="364" y1="140" x2="240" y2="140" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p11-arr)"/>

    <!-- Node 4: Bottom-Left -->
    <rect x="26" y="110" width="206" height="50" rx="9" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
    <circle cx="46" cy="135" r="11" fill="#7c3aed"/>
    <text x="46" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">4</text>
    <text x="64" y="130" font-size="10" font-weight="700" fill="#581c87">เลื่อนระดับ ภย. &rarr; สย.</text>
    <text x="64" y="145" font-size="8.4" fill="#475569">เก็บผลงานครบ 3 ปี ยื่นเลื่อนระดับ</text>

    <!-- Arrow 4 -> 1 (Left) -->
    <line x1="129" y1="108" x2="129" y2="90" stroke="#0e2240" stroke-width="1.8" marker-end="url(#p11-arr)"/>
  </svg>
  `;

  const p11 = renderInteriorPage({
    sectionRoman: 'II',
    sectionName: 'กฎหมายและจรรยาบรรณ',
    badge: 'กฎหมาย',
    title: 'ต่ออายุและพัฒนาตัวเอง',
    subtitle: 'รักษาสถานะใบอนุญาตให้ต่อเนื่องด้วยหน่วยความรู้ (PDU) และเตรียมพร้อมเลื่อนระดับเป็นสามัญวิศวกร',
    pageNum: '11',
    bodyHtml: `
      <div class="diagram-box">
        ${p11Svg}
      </div>

      <div class="guide-table-wrap">
        <table class="guide-table compact">
          <thead>
            <tr>
              <th style="width:23%;">กรณีการต่ออายุ</th>
              <th style="width:25%;">ช่วงเวลายื่นคำขอ</th>
              <th style="width:52%;">เงื่อนไขและผลทางกฎหมาย</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-key">ต่ออายุตามปกติ</td>
              <td class="col-center">ก่อนวันหมดอายุ<br/><strong>ไม่เกิน 180 วัน (6 เดือน)</strong></td>
              <td>ชำระค่าธรรมเนียมอัตราปกติ สิทธิ์การลงนามและประกอบวิชาชีพต่อเนื่องไม่สะดุด</td>
            </tr>
            <tr>
              <td class="col-key">ยื่นเกินกำหนด<br/>(ใบอนุญาตหมดอายุ)</td>
              <td class="col-center">หลังวันหมดอายุ<br/>(ภายในกรอบผ่อนผัน)</td>
              <td>เสียค่าธรรมเนียมเพิ่ม/ค่าปรับ และ <strong>ห้ามลงนามทำงานวิศวกรรมควบคุม</strong> ในช่วงที่ใบอนุญาตขาดอายุเด็ดขาด</td>
            </tr>
            <tr>
              <td class="col-key">ขาดอายุนานเกินเกณฑ์</td>
              <td class="col-center">พ้นระยะผ่อนผัน<br/>ตามข้อบังคับสภาฯ</td>
              <td>สถานะใบอนุญาตสิ้นสุดลง ต้องยื่นคำขอรับใบอนุญาตใหม่และเข้ารับการทดสอบตามเกณฑ์ปัจจุบัน</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ช่องทางสะสมหน่วยความรู้ (CPD / PDU)</div>
          <ul>
            <li><strong>อบรมและสัมมนา:</strong> หลักสูตรที่สภาวิศวกรหรือองค์กรแม่ข่าย (เช่น วสท.) รับรอง</li>
            <li><strong>การศึกษาต่อ:</strong> ศึกษาต่อระดับ ป.โท / ป.เอก ในสาขาวิศวกรรมที่เกี่ยวข้อง</li>
          </ul>
        </div>
        <div class="info-card mint">
          <div class="info-card-title">กิจกรรมวิชาการและผลงาน</div>
          <ul>
            <li><strong>เผยแพร่บทความ:</strong> ตีพิมพ์งานวิจัย บทความวิชาการ หรือเป็นวิทยากรบรรยาย</li>
            <li><strong>ดูงานและมาตรฐาน:</strong> ศึกษาดูงานวิศวกรรมหรือร่วมร่างมาตรฐานวิชาชีพ</li>
          </ul>
        </div>
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'จำไว้',
      html: 'ตั้งเตือนในปฏิทินไว้ล่วงหน้า <strong>180 วัน (6 เดือน)</strong> ก่อนใบ กว. หมดอายุ และหมั่นเก็บสำเนาแบบ รายการคำนวณ และหนังสือรับรองโครงการไว้ตั้งแต่ปีแรกที่เริ่มทำงาน เพื่อให้มีหลักฐานพร้อมยื่นเลื่อนระดับเป็น <strong>สามัญวิศวกร (สย.)</strong> ได้ทันทีเมื่อครบ 3 ปี',
    },
  });

  return {
    2: p02,
    4: p04,
    5: p05,
    6: p06,
    7: p07,
    8: p08,
    9: p09,
    10: p10,
    11: p11,
  };
}
