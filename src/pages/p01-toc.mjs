import { TABLE_OF_CONTENTS } from '../book-config.mjs';
import { renderInteriorPage } from '../components/layout.mjs';

export function renderTocPage() {
  const mainParts = TABLE_OF_CONTENTS.filter((s) => s.topics && s.part !== '★');
  const reviewPart = TABLE_OF_CONTENTS.find((s) => s.part === '★');
  const deepDive = TABLE_OF_CONTENTS.find((s) => s.deepDiveGroups);

  const cardsHtml = mainParts
    .map(
      (sec) => `
      <div class="toc-part-card">
        <div class="toc-part-head">
          <div class="toc-part-left">
            <span class="toc-roman" style="background:${sec.color};">${sec.part}</span>
            <span class="toc-part-title">${sec.title}</span>
          </div>
          <span class="toc-part-pages">${sec.pages}</span>
        </div>
        <ul class="toc-list">
          ${sec.topics
            .map(
              (t) => `
            <li>
              <span>${t.title}</span>
              <span>${t.p}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
    `
    )
    .join('');

  const reviewAndStatsHtml = `
    <div class="toc-part-card" style="background:#fff1f2; border-color:#fecdd3;">
      <div class="toc-part-head" style="border-bottom-color:#fecdd3;">
        <div class="toc-part-left">
          <span class="toc-roman" style="background:${reviewPart.color};">${reviewPart.part}</span>
          <span class="toc-part-title">${reviewPart.title}</span>
        </div>
        <span class="toc-part-pages">${reviewPart.pages}</span>
      </div>
      <ul class="toc-list">
        ${reviewPart.topics
          .map(
            (t) => `<li><span>${t.title}</span><span>${t.p}</span></li>`
          )
          .join('')}
      </ul>
    </div>
    <div class="toc-part-card" style="background:#eff6ff; border-color:#bfdbfe; display:flex; flex-direction:column; justify-content:space-between;">
      <div class="toc-part-head" style="border-bottom-color:#bfdbfe;">
        <div class="toc-part-left">
          <span class="toc-roman" style="background:#0e2240;">≡</span>
          <span class="toc-part-title">โครงสร้าง 106 หน้าในเล่ม</span>
        </div>
        <span class="toc-part-pages">105 เรื่อง</span>
      </div>
      <div style="font-size:7.9pt; line-height:1.42; color:#1e3a5f;">
        <div>&bull; <strong>ส่วนที่ I–VIII (44 หน้า):</strong> ปูพื้นฐานครบทุกวิชาสอบ กว.</div>
        <div>&bull; <strong>ทบทวนและข้อสอบ (5 หน้า):</strong> แนวข้อสอบพร้อมเฉลย + ตารางสรุป + คำศัพท์</div>
        <div>&bull; <strong>บทเจาะลึก (56 หน้า):</strong> ขยายความเทคนิคคำนวณและกฎหมายขั้นสูง</div>
      </div>
    </div>
  `;

  const deepDiveHtml = `
    <div class="toc-deep-box">
      <div class="toc-part-head" style="margin-bottom:3px;">
        <div class="toc-part-left">
          <span class="toc-roman" style="background:#0e2240;">+</span>
          <span class="toc-part-title">${deepDive.title} — แยก 8 หมวดเชิงลึกสำหรับเก็บคะแนนเต็ม</span>
        </div>
        <span class="toc-part-pages">${deepDive.pages}</span>
      </div>
      <div class="toc-deep-grid">
        ${deepDive.deepDiveGroups
          .map(
            (g) => `
          <div class="toc-deep-item">
            <strong>${g.group}:</strong> ${g.sample}
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  return renderInteriorPage({
    sectionRoman: 'สารบัญ',
    sectionName: 'โครงสร้างหนังสือทั้งเล่ม (105 เรื่อง · 106 หน้า)',
    badge: 'สารบัญ',
    title: 'สารบัญทั้งเล่ม',
    subtitle: '8 ส่วนหลักปูพื้นฐานด้วยภาพ (pp. 2–45) · ทบทวนและข้อสอบ (pp. 46–50) · บทเจาะลึก 56 เรื่อง (pp. 51–106)',
    pageNum: '1',
    bodyHtml: `
      <div class="toc-grid">
        ${cardsHtml}
        ${reviewAndStatsHtml}
        ${deepDiveHtml}
      </div>
    `,
    callout: {
      type: 'bulb',
      title: 'วิธีใช้สารบัญนี้ให้ได้ผลไวที่สุด',
      html: 'อ่านเรียงจาก <strong>ส่วนที่ I–VIII (หน้า 2–45)</strong> ทดสอบตัวเองที่ <strong>หน้า 46–50</strong> แล้วเก็บคะแนนเต็มจาก <strong>บทเจาะลึก (หน้า 51–106)</strong>',
    },
  });
}
