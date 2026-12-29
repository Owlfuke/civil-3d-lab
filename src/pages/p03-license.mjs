import { renderInteriorPage } from '../components/layout.mjs';

export function renderPage03License(siteImgDataUri) {
  return renderInteriorPage({
    sectionRoman: 'I',
    sectionName: 'รู้จักใบ กว. และการสอบ',
    badge: 'ใบอนุญาต',
    title: 'ใบอนุญาตภาคีวิศวกรโยธาคืออะไร',
    subtitle: 'ใบรับรองตามกฎหมายสำหรับออกแบบ คุมงาน และลงนามงานวิศวกรรมโยธา',
    pageNum: '3',
    bodyHtml: `
      <div class="step-flow">
        <div class="step-card blue">
          <div class="step-num">1</div>
          <div class="step-text">จบวุฒิวิศวกรรมโยธา<br/>ที่สภาวิศวกรรับรอง</div>
        </div>
        <div class="step-arrow">&rarr;</div>
        <div class="step-card orange">
          <div class="step-num">2</div>
          <div class="step-text">สมัครเป็นสมาชิกสามัญ<br/>ของสภาวิศวกร</div>
        </div>
        <div class="step-arrow">&rarr;</div>
        <div class="step-card green">
          <div class="step-num">3</div>
          <div class="step-text">สอบผ่านเกณฑ์ความรู้<br/>(≥ 60% ทุกหมวดวิชา)</div>
        </div>
      </div>

      <div style="position:relative; border-radius:14px; overflow:hidden; border:1.5px solid #cbd5e1; background:#f8fafc;">
        <img src="${siteImgDataUri}" alt="วิศวกรโยธาหน้างานก่อสร้าง" style="width:100%; height:82mm; object-fit:cover; display:block;" />
        <!-- Clean overlaid Thai license badge card -->
        <div style="position:absolute; right:10px; bottom:10px; background:rgba(255,255,255,0.96); border:1.8px solid #0e2240; border-radius:10px; padding:7px 11px; box-shadow:0 4px 12px rgba(14,34,64,0.18); max-width:58mm;">
          <div style="font-family:var(--font-display); font-size:8.5pt; font-weight:700; color:#0e2240; border-bottom:1px solid #e2e8f0; padding-bottom:2px; margin-bottom:3px;">
            ใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุม
          </div>
          <div style="font-size:8pt; color:#334155; line-height:1.35;">
            <strong>ระดับ:</strong> ภาคีวิศวกร (ภย.)<br/>
            <strong>สาขา:</strong> วิศวกรรมโยธา<br/>
            <strong>อายุใบอนุญาต:</strong> 5 ปี นับแต่วันออก
          </div>
        </div>
      </div>

      <div class="highlight-banner">
        ปฏิบัติงานวิศวกรรมควบคุมได้ตามขอบเขตขนาดและประเภทงานที่กฎหมายกำหนดสำหรับ “ระดับภาคีวิศวกร”
      </div>

      <div class="two-cards">
        <div class="info-card blue">
          <div class="info-card-title">ใครเป็นผู้ออกใบอนุญาต?</div>
          <p>
            <strong>สภาวิศวกร (Council of Engineers)</strong> จัดตั้งขึ้นตาม <strong>พ.ร.บ.วิศวกร พ.ศ. 2542</strong> มีหน้าที่ควบคุมมาตรฐาน ตรวจสอบคุณวุฒิ จัดสอบความรู้ และออกใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุมทั้ง 7 สาขาหลักในประเทศไทย
          </p>
        </div>
        <div class="info-card peach">
          <div class="info-card-title">ทำไมคนทั่วไปเรียก “ใบ กว.”?</div>
          <p>
            คำว่า <strong>“กว.”</strong> ย่อมาจากชื่อเดิมในอดีต คือ <em>คณะกรรมการควบคุมการประกอบวิชาชีพวิศวกรรม</em> ตามกฎหมาย พ.ศ. 2505 แม้ปัจจุบันจะเปลี่ยนมาอยู่ภายใต้สภาวิศวกรแล้ว แต่วงการก่อสร้างยังคงเรียกติดปากว่า <strong>ใบ กว.</strong>
          </p>
        </div>
      </div>
    `,
    callout: {
      type: 'scale',
      title: 'กฎสำคัญที่ต้องรู้',
      html: 'ภาคีวิศวกรโยธา <strong>ไม่สามารถเซ็นงานเกินขอบเขต</strong> ที่กฎกระทรวงกำหนดได้ (เช่น อาคารสูงเกิน 4 ชั้น หรือช่วงคานเกิน 5 เมตรในงานออกแบบบางประเภท) — ให้ตรวจสอบข้อบังคับสภาวิศวกรฉบับล่าสุดเสมอ การทำงานควบคุมโดยไม่มีใบอนุญาตมีโทษทั้งจำคุกและปรับ',
    },
  });
}
