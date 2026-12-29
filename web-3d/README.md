# กว. โยธา 3D Lab — เว็บเรียนรู้วิศวกรรมโยธา 3D Interactive ฟรี

เว็บแอป Static (Zero-Backend) ที่ต่อยอดจากหนังสือ **“ภาคีวิศวกรโยธา ฉบับภาพประกอบ 106 หน้า”** ให้ทุกคนเข้ามาทดลองโมเดล 3 มิติ อ่านหนังสือครบทั้ง 106 หน้า และฝึกจำลองสอบ CBT สภาวิศวกรได้ฟรี

## ฟีเจอร์หลัก
- **6 ห้องทดลอง 3D Interactive (Three.js):**
  1. คานรับแรงดัด & การแอ่นตัว 3D (SFD/BMD สด + แผนที่ความเค้น)
  2. คาน คสล. X-Ray 3D (SDM วสท. · เหล็กปลอก 135° · บล็อก Whitney · รอยร้าวเฉือน 45°)
  3. โครงข้อหมุน Pratt Truss 3D (แดง = ดึง, น้ำเงิน = อัด, ทอง = Zero-Force Member)
  4. เสาโก่งเดาะ Euler & ฐานรากเฉือนทะลุ 3D (`K = 0.5–2.0` และพีระมิดเฉือนทะลุ `b₀`)
  5. มวลดิน 3 เฟส & แรงประสิทธิผล 3D (`Se = wGs` และ `σ′ = σ − u`)
  6. โครงอาคาร คสล. 3 ชั้น & แรงแผ่นดินไหว 3D (Mini BIM + Strong Column–Weak Beam)
- **ตัวอ่านหนังสือออนไลน์ครบ 106 หน้า** พร้อมค้นหา 105 เรื่อง ติดตามความคืบหน้า (`localStorage`) ปุ่มเชื่อมไป 3D Lab ตรงบท และดาวน์โหลดไฟล์ PDF ฟรี
- **ระบบจำลองสอบคอมพิวเตอร์ CBT 24 ข้อ** ครบ 8 หมวดวิชา จับเวลา ปักธง สรุปคะแนนเทียบเกณฑ์ผ่าน 60% พร้อมเฉลยละเอียด
- **เครื่องแปลงหน่วยโยธา** (`kN ↔ ตัน ↔ kgf`, `MPa ↔ ksc`, `kN·ม. ↔ ตัน·ม.`)

## การรันในเครื่อง
```bash
npm install
npm run dev      # โหมดพัฒนา (http://localhost:5173)
npm run build    # ซิงก์หนังสือ 106 หน้า + Build ไฟล์ Static ไปที่ dist/
npm run preview  # เปิดดูตัว Production (http://localhost:4173)
```

## วิธีเปิดออนไลน์ให้คนทั่วไปใช้งานฟรี 100%
โฟลเดอร์ `dist/` เป็น Static Web App ล้วน ไม่ต้องใช้เซิร์ฟเวอร์หรือฐานข้อมูล สามารถนำไปโฮสต์ฟรีได้ทันทีผ่าน:
1. **Cloudflare Pages (ฟรี ไม่จำกัด Bandwidth):** อัปโหลดโฟลเดอร์ `dist/` ใน Cloudflare Dashboard หรือรัน `npx wrangler pages deploy dist --project-name kor-wor-yotha-3d`
2. **Netlify Drop (ลากวางออนไลน์ใน 10 วินาที):** ลากโฟลเดอร์ `dist/` ไปวางที่ https://app.netlify.com/drop
3. **GitHub Pages / Vercel:** เชื่อม Repository แล้วตั้ง Build Command เป็น `npm run build` และ Output Directory เป็น `dist`
