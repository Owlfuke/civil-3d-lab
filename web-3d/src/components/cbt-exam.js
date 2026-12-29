// Authentic 24-Question Council of Engineers CBT Practice Exam Simulator (8 subjects x 3 questions)

const EXAM_QUESTIONS = [
  // I & II: กฎหมาย & จรรยาบรรณ
  {
    id: 1, subject: 'กฎหมายและจรรยาบรรณ', bookPage: 7, labId: null,
    q: 'ตาม พ.ร.บ.วิศวกร พ.ศ. 2542 ผู้ประกอบวิชาชีพวิศวกรรมควบคุมโดยไม่ได้รับใบอนุญาต (ม.45) มีบทลงโทษสูงสุดตามมาตรา 71 อย่างไร?',
    options: ['ปรับไม่เกิน 10,000 บาท', 'จำคุกไม่เกิน 1 ปี หรือปรับไม่เกิน 20,000 บาท', 'จำคุกไม่เกิน 3 ปี หรือปรับไม่เกิน 60,000 บาท หรือทั้งจำทั้งปรับ', 'พักใช้ใบอนุญาตไม่เกิน 5 ปี'],
    ans: 2,
    exp: 'มาตรา 71 กำหนดโทษผู้ฝ่าฝืน ม.45 (ทำงานควบคุมโดยไม่มีใบอนุญาต) จำคุกไม่เกิน 3 ปี หรือปรับไม่เกิน 60,000 บาท หรือทั้งจำทั้งปรับ',
  },
  {
    id: 2, subject: 'กฎหมายและจรรยาบรรณ', bookPage: 8, labId: null,
    q: 'งานออกแบบและคำนวณโครงสร้างอาคารสำหรับ “ภาคีวิศวกรโยธา (ภย.)” ตามขอบเขตทั่วไปสามารถดำเนินการได้สำหรับอาคารสูงไม่เกินกี่ชั้น และช่วงคานไม่เกินกี่เมตร?',
    options: ['สูงไม่เกิน 2 ชั้น ช่วงคานไม่เกิน 4 เมตร', 'สูงไม่เกิน 4 ชั้น ช่วงคานไม่เกิน 5 เมตร (ตามข้อบังคับสภาฯ)', 'สูงไม่เกิน 8 ชั้น ช่วงคานไม่เกิน 10 เมตร', 'ไม่จำกัดความสูงหากเป็นบ้านพักอาศัย'],
    ans: 1,
    exp: 'ระดับภาคีวิศวกรโยธาสามารถออกแบบคำนวณอาคารทั่วไปสูงไม่เกิน 4 ชั้น (หรือช่วงคานไม่เกิน 5 ม. ตามเงื่อนไขข้อบังคับสภาวิศวกร) ส่วนการควบคุมงานทำได้ถึง 8 ชั้น',
  },
  {
    id: 3, subject: 'กฎหมายและจรรยาบรรณ', bookPage: 9, labId: null,
    q: 'หากเจ้าของโครงการสั่งให้วิศวกรผู้ควบคุมงานลดขนาดเหล็กเสริมในคานลงเพื่อประหยัดงบประมาณโดยไม่มีรายการคำนวณรับรอง วิศวกรต้องปฏิบัติอย่างไรตามจรรยาบรรณวิชาชีพ?',
    options: ['ทำตามคำสั่งเจ้าของงานเพราะเป็นผู้ว่าจ้าง', 'ลดขนาดให้ครึ่งหนึ่งเพื่อพบกันครึ่งทาง', 'ปฏิเสธและชี้แจงเหตุผลด้านความปลอดภัยและหลักวิศวกรรมอย่างชัดเจน', 'ยอมให้ช่างทำไปก่อนแล้วค่อยแก้ไขภายหลัง'],
    ans: 2,
    exp: 'ลำดับความสำคัญสูงสุดของจรรยาบรรณวิศวกรคือ “ความปลอดภัยต่อชีวิตและทรัพย์สินของสาธารณะ” เหนือคำสั่งหรือผลประโยชน์ของผู้ว่าจ้าง',
  },

  // III: กลศาสตร์วิศวกรรม
  {
    id: 4, subject: 'กลศาสตร์วิศวกรรม', bookPage: 16, labId: null,
    q: 'กล่องหนัก 200 N วางบนพื้นราบที่มีสัมประสิทธิ์แรงเสียดทานสถิต μs = 0.35 หากออกแรงผลักในแนวราบ P = 60 N แรงเสียดทานที่เกิดขึ้นจริงมีขนาดเท่าใด?',
    options: ['50 N (วัตถุหยุดนิ่ง)', '60 N (วัตถุหยุดนิ่ง)', '70 N (วัตถุหยุดนิ่ง)', '70 N (วัตถุเริ่มไถล)'],
    ans: 1,
    exp: 'แรงเสียดทานสถิตสูงสุด fs,max = μs·N = 0.35 × 200 = 70 N แต่แรงผลักมีเพียง 60 N (< 70 N) กล่องจึงไม่ขยับ จาก ΣFx = 0 แรงเสียดทานจริง = 60 N',
  },
  {
    id: 5, subject: 'กลศาสตร์วิศวกรรม', bookPage: 14, labId: 'truss',
    q: 'ข้อใดเป็นเงื่อนไขที่ทำให้ชิ้นส่วนในโครงข้อหมุนเป็น “ชิ้นส่วนแรงเป็นศูนย์ (Zero-Force Member)” ได้ทันทีโดยไม่ต้องตั้งสมการยาว?',
    options: ['จุดต่อที่มี 3 ชิ้นส่วนในแนวตัว T โดยไม่มีแรงภายนอกกระทำ ชิ้นส่วนที่ตั้งฉากจะเท่ากับ 0', 'ชิ้นส่วนแนวทแยงทุกชิ้นในสะพาน Truss', 'ชิ้นส่วนที่ติดกับจุดรองรับ Pin เสมอ', 'ชิ้นส่วนล่างสุดทุกชิ้นที่รับแรงดึง'],
    ans: 0,
    exp: 'จุดต่อตัว T ที่ไม่มีแรงภายนอก (2 ชิ้นอยู่ในแนวเส้นตรงเดียวกัน) ชิ้นที่ 3 ที่แยกออกมาจะรับแรงเป็น 0 ทันที (ทดลองดูได้ที่ 3D Lab โครงข้อหมุน!)',
  },
  {
    id: 6, subject: 'กลศาสตร์วิศวกรรม', bookPage: 15, labId: 'beam',
    q: 'คานหน้าตัดสี่เหลี่ยมผืนผ้ากว้าง b = 20 ซม. ลึก h = 30 ซม. มีค่าโมเมนต์ความเฉื่อยรอบแกนสะเทินแนวนอน (Ix) เท่ากับเท่าใด?',
    options: ['15,000 ซม.⁴', '30,000 ซม.⁴', '45,000 ซม.⁴', '90,000 ซม.⁴'],
    ans: 2,
    exp: 'Ix = bh³ / 12 = 20 × 30³ / 12 = 20 × 27,000 / 12 = 45,000 ซม.⁴ (จำให้แม่น: ด้านที่ตั้งฉากกับแกนดัดคือตัวที่ยกกำลังสาม)',
  },

  // IV: กำลังวัสดุ
  {
    id: 7, subject: 'กำลังวัสดุ', bookPage: 19, labId: 'beam',
    q: 'คานช่วงเดียวยาว L = 6 ม. รับน้ำหนักแผ่สม่ำเสมอ w = 10 kN/ม. โมเมนต์ดัดสูงสุด (Mmax) ที่กลางคานมีค่าเท่าใด?',
    options: ['30 kN·ม.', '45 kN·ม.', '60 kN·ม.', '90 kN·ม.'],
    ans: 1,
    exp: 'คานช่วงเดียวรับน้ำหนักแผ่สม่ำเสมอ ใช้สูตร Mmax = wL² / 8 = 10 × 6² / 8 = 360 / 8 = 45 kN·ม.',
  },
  {
    id: 8, subject: 'กำลังวัสดุ', bookPage: 21, labId: 'column-footing',
    q: 'เสาปลายหมุนสองข้าง (K = 1.0) รับแรงโก่งเดาะวิกฤต Pcr = 100 kN หากเปลี่ยนเป็นปลายยึดแน่นสองข้าง (K = 0.5) โดยขนาดและความยาวเดิม จะรับแรง Pcr ได้กี่ kN?',
    options: ['50 kN', '200 kN', '400 kN', '800 kN'],
    ans: 2,
    exp: 'จากสูตรออยเลอร์ Pcr = π²EI / (KL)² แปรผกผันกับ K² เมื่อลด K จาก 1.0 เป็น 0.5 แรง Pcr เพิ่มขึ้นเป็น 1 / (0.5)² = 4 เท่า = 400 kN',
  },
  {
    id: 9, subject: 'กำลังวัสดุ', bookPage: 72, labId: null,
    q: 'จุดหนึ่งในวัสดุมีหน่วยแรง σx = 90 MPa, σy = 30 MPa และ τxy = 40 MPa หน่วยแรงหลักสูงสุด (σ1) จากวงกลมของโมร์มีค่าเท่าใด?',
    options: ['80 MPa', '100 MPa', '110 MPa', '130 MPa'],
    ans: 2,
    exp: 'σavg = (90+30)/2 = 60 MPa, รัศมี R = √[((90−30)/2)² + 40²] = √(30² + 40²) = 50 MPa ดังนั้น σ1 = 60 + 50 = 110 MPa',
  },

  // V: วิเคราะห์โครงสร้าง
  {
    id: 10, subject: 'วิเคราะห์โครงสร้าง', bookPage: 22, labId: 'truss',
    q: 'โครงข้อหมุน 2 มิติที่มีชิ้นส่วน m = 15 ชิ้น จุดต่อ j = 8 จุด และแรงปฏิกิริยาภายนอก r = 3 แรง เป็นโครงสร้างประเภทใด?',
    options: ['Unstable (ไม่เสถียร)', 'Statically Determinate (ดีเทอร์มิเนต)', 'Indeterminate ดีกรี 2', 'Indeterminate ดีกรี 3'],
    ans: 2,
    exp: 'ตรวจสอบโครงข้อหมุน: m + r = 15 + 3 = 18 เทียบกับ 2j = 2(8) = 16 ดังนั้น Ds = 18 − 16 = 2 (Indeterminate ดีกรี 2)',
  },
  {
    id: 11, subject: 'วิเคราะห์โครงสร้าง', bookPage: 24, labId: 'beam',
    q: 'ในวิธีกระจายโมเมนต์ (Moment Distribution) สำหรับช่วงคานที่มีปลายไกลเป็นจุดรองรับแบบหมุน (Pin/Roller) ควรใช้ค่าความแข็งแกร่ง (Stiffness) และ Carry-Over Factor เท่าใด?',
    options: ['4EI/L และ COF = 0.5', '3EI/L และ COF = 0', '2EI/L และ COF = 1.0', '3EI/L และ COF = 0.5'],
    ans: 1,
    exp: 'ปลายไกลเป็น Pin ไม่รับโมเมนต์ จึงใช้ Modified Stiffness K = 3EI/L และไม่ต้องส่งถ่ายโมเมนต์ไปปลายนั้น (COF = 0)',
  },
  {
    id: 12, subject: 'วิเคราะห์โครงสร้าง', bookPage: 82, labId: 'beam',
    q: 'ตามหลักเส้นอิทธิพล (Müller-Breslau) สำหรับคานต่อเนื่อง 3 ช่วง (AB–BC–CD) หากต้องการให้เกิดโมเมนต์ลบสูงสุดเหนือเสาต้น B ต้องวางน้ำหนักบรรทุกจร (LL) ที่ช่วงใด?',
    options: ['ช่วง AB และ CD (เว้น BC)', 'ช่วง AB และ BC (สองช่วงประชิดเสา B)', 'ช่วง BC เพียงช่วงเดียว', 'ช่วง CD เพียงช่วงเดียว'],
    ans: 1,
    exp: 'การเกิดโมเมนต์ลบสูงสุดเหนือเสาในคานต่อเนื่องต้องวาง LL เต็ม “สองช่วงประชิด” ขนาบเสาต้นนั้น (AB และ BC)',
  },

  // VI: ออกแบบคอนกรีตและเหล็ก
  {
    id: 13, subject: 'ออกแบบ คสล. และเหล็ก', bookPage: 29, labId: 'rc-beam',
    q: 'คาน คสล. b = 25 ซม., d = 45 ซม., fc′ = 240 ksc, เหล็ก SD40 (fy = 4,000 ksc) ใส่เหล็ก 3-DB16 (As = 6.03 ซม.²) ความลึกบล็อกแรงอัด Whitney (a) มีค่าใกล้เคียงข้อใด?',
    options: ['2.40 ซม.', '4.73 ซม.', '6.85 ซม.', '9.46 ซม.'],
    ans: 1,
    exp: 'จากสมดุล C = T: a = (As·fy) / (0.85·fc′·b) = (6.03 × 4,000) / (0.85 × 240 × 25) = 24,120 / 5,100 = 4.73 ซม.',
  },
  {
    id: 14, subject: 'ออกแบบ คสล. และเหล็ก', bookPage: 32, labId: 'column-footing',
    q: 'เสาขนาด 40 × 40 ซม. วางบนฐานรากแผ่ที่มีความลึกประสิทธิผล d = 35 ซม. เส้นรอบรูปวิกฤตสำหรับตรวจแรงเฉือนทะลุ (b₀) ที่ระยะ d/2 รอบเสาเท่ากับกี่ซม.?',
    options: ['160 ซม.', '240 ซม.', '300 ซม.', '360 ซม.'],
    ans: 2,
    exp: 'แนวเฉือนทะลุอยู่ที่ระยะ d/2 รอบขอบเสาทั้ง 4 ด้าน ดังนั้น b₀ = 4(c + d) = 4(40 + 35) = 300 ซม.',
  },
  {
    id: 15, subject: 'ออกแบบ คสล. และเหล็ก', bookPage: 92, labId: 'building',
    q: 'ข้อกำหนดรายละเอียดเหล็กเสริมต้านทานแผ่นดินไหว (มยผ. 1301/1302) สำหรับเหล็กปลอกในเขตจุดหมุนพลาสติกของคานและเสาต้องงอขอปลายกี่องศา?',
    options: ['งอขอ 90 องศา', 'งอขอ 135 องศา พับเข้าไปในแกนคอนกรีต', 'เชื่อมติดกันโดยไม่ต้องงอขอ', 'งอขอ 45 องศา'],
    ans: 1,
    exp: 'ต้องงอขอ 135° พับเข้าแกนคอนกรีต (Seismic Hook) เพื่อให้โอบรัดคอนกรีตไม่ให้ระเบิดหลุดเมื่อเกิดแรงโยกสลับทิศจากแผ่นดินไหว',
  },

  // VII: ปฐพีกลศาสตร์และฐานราก
  {
    id: 16, subject: 'ปฐพีกลศาสตร์และฐานราก', bookPage: 34, labId: 'soil',
    q: 'ดินอิ่มตัวด้วยน้ำสมบูรณ์ (S = 100%) มีความชื้น w = 30% และความถ่วงจำเพาะของเม็ดดิน Gs = 2.70 อัตราส่วนช่องว่าง (e) มีค่าเท่าใด?',
    options: ['0.45', '0.67', '0.81', '0.90'],
    ans: 2,
    exp: 'ใช้สูตรทองคำ S·e = w·Gs → (1.0)·e = 0.30 × 2.70 = 0.81 (ทดลองปรับสไลเดอร์ดูปริมาตร 3 เฟสได้ใน 3D Lab มวลดิน!)',
  },
  {
    id: 17, subject: 'ปฐพีกลศาสตร์และฐานราก', bookPage: 37, labId: 'soil',
    q: 'ชั้นดินทรายอิ่มตัว (γsat = 19.81 kN/ม.³) มีระดับน้ำใต้ดินอยู่ที่ผิวดินพอดี หน่วยแรงประสิทธิผล (σ′) ที่ความลึก 4 เมตร เท่ากับเท่าใด? (γw = 9.81 kN/ม.³)',
    options: ['39.24 kPa', '40.00 kPa', '79.24 kPa', '118.48 kPa'],
    ans: 1,
    exp: 'γ′ = γsat − γw = 19.81 − 9.81 = 10.0 kN/ม.³ ดังนั้น σ′ = γ′·z = 10.0 × 4 = 40.00 kPa',
  },
  {
    id: 18, subject: 'ปฐพีกลศาสตร์และฐานราก', bookPage: 93, labId: 'soil',
    q: 'ดินทรายไม่มีความเชื่อมแน่น (c = 0) มีมุมเสียดทานภายใน φ = 30° ค่าสัมประสิทธิ์แรงดันดินเชิงรุกของแรงคิน (Ka) มีค่าเท่าใด?',
    options: ['0.25', '0.33 (1/3)', '0.50', '3.00'],
    ans: 1,
    exp: 'Ka = tan²(45° − φ/2) = tan²(30°) = (1/√3)² = 1/3 ≈ 0.333 ส่วน Kp = 1/Ka = 3.00',
  },

  // VIII: บริหารงานก่อสร้าง
  {
    id: 19, subject: 'บริหารงานก่อสร้าง', bookPage: 41, labId: null,
    q: 'ในการวางแผนงานก่อสร้างด้วยวิธี CPM กิจกรรมที่อยู่บน “สายงานวิกฤต (Critical Path)” มีคุณสมบัติสำคัญอย่างไร?',
    options: ['มีค่า Total Float (TF) มากที่สุด', 'มีค่า Total Float (TF) = 0 เสมอ', 'ใช้คนงานน้อยที่สุด', 'สามารถล่าช้าได้ 2 วันโดยไม่กระทบโครงการ'],
    ans: 1,
    exp: 'ทุกกิจกรรมบนสายงานวิกฤตมี TF = LS − ES = 0 หากช้าลง 1 วันจะทำให้วันแล้วเสร็จของโครงการทั้งระบบเลื่อนออกไปทันที 1 วัน',
  },
  {
    id: 20, subject: 'บริหารงานก่อสร้าง', bookPage: 43, labId: null,
    q: 'โครงการก่อสร้างรายงานค่า Earned Value: EV = 8 ล้านบาท, PV = 10 ล้านบาท และ AC = 10 ล้านบาท สถานะโครงการตามดัชนี SPI และ CPI คือข้อใด?',
    options: ['เร็วกว่าแผน และประหยัดงบ (SPI > 1, CPI > 1)', 'ล่าช้ากว่าแผน และใช้งบเกิน (SPI = 0.80, CPI = 0.80)', 'ตรงตามแผน แต่ใช้งบเกิน', 'ล่าช้ากว่าแผน แต่ประหยัดงบ'],
    ans: 1,
    exp: 'SPI = EV/PV = 8/10 = 0.80 (< 1 ล่าช้ากว่าแผน) และ CPI = EV/AC = 8/10 = 0.80 (< 1 ใช้งบเกินแผน)',
  },
  {
    id: 21, subject: 'บริหารงานก่อสร้าง', bookPage: 44, labId: null,
    q: 'การควบคุมคุณภาพคอนกรีตผสมเสร็จหน้างาน โดยทั่วไปควรเทคอนกรีตให้แล้วเสร็จภายในกี่นาทีนับจากเวลาผสมน้ำที่แพลนต์ปูน?',
    options: ['ไม่เกิน 30 นาที', 'ไม่เกิน 90 นาที (1.5 ชั่วโมง)', 'ไม่เกิน 4 ชั่วโมง', 'ไม่จำกัดเวลาหากเติมน้ำเพิ่มได้'],
    ans: 1,
    exp: 'มาตรฐาน ASTM C94 / วสท. กำหนดให้เทคอนกรีตภายใน 90 นาทีหลังผสมน้ำ และห้ามเติมน้ำเพิ่มหน้างานเพราะจะเพิ่ม w/c ทำให้กำลังอัดตกฮวบ',
  },

  // เจาะลึกเสริม (ปฐพี / กฎหมาย / BIM)
  {
    id: 22, subject: 'บทเจาะลึก (ความปลอดภัย)', bookPage: 62, labId: null,
    q: 'ตามกฎกระทรวงความปลอดภัยในการทำงานเกี่ยวกับงานก่อสร้าง พ.ศ. 2564 งานบนที่สูงตั้งแต่กี่เมตรขึ้นไปต้องจัดให้มีราวกันตกหรือเข็มขัดนิรภัยแบบเต็มตัว?',
    options: ['ตั้งแต่ 1.00 เมตรขึ้นไป', 'ตั้งแต่ 2.00 เมตรขึ้นไป', 'ตั้งแต่ 4.00 เมตรขึ้นไป', 'ตั้งแต่ 6.00 เมตรขึ้นไป'],
    ans: 1,
    exp: 'งานบนที่สูงตั้งแต่ 2.00 เมตรขึ้นไปต้องมีระบบป้องกันการตก (ราวกันตกสูง 0.90–1.10 ม. หรือ Full Body Harness) ส่วนงานขุดดินลึก ≥ 1.50 ม. ต้องทำค้ำยัน',
  },
  {
    id: 23, subject: 'บทเจาะลึก (ฐานราก & ดิน)', bookPage: 95, labId: 'soil',
    q: 'ในการทดสอบเจาะสำรวจดินแบบมาตรฐาน SPT (Standard Penetration Test) ตอกกระบอกเก็บตัวอย่างลงไป 3 ช่วง ช่วงละ 15 ซม. ค่า SPT-N คือผลรวมจำนวนครั้งของการตอกช่วงใด?',
    options: ['ช่วงที่ 1 เพียงช่วงเดียว (0–15 ซม.)', 'ช่วงที่ 1 + ช่วงที่ 2 (0–30 ซม.)', 'ช่วงที่ 2 + ช่วงที่ 3 (15–45 ซม. · 30 ซม. หลัง)', 'ผลรวมทั้ง 3 ช่วง (0–45 ซม.)'],
    ans: 2,
    exp: 'ช่วง 15 ซม. แรกเป็น Seating Drive (ไม่นับเพราะดินก้นหลุมถูกรบกวน) ค่า N-value คือผลรวมจำนวนครั้งของ 15 ซม. ช่วงที่ 2 และ 3 รวมระยะ 30 ซม.',
  },
  {
    id: 24, subject: 'บทเจาะลึก (BOQ & BIM)', bookPage: 106, labId: 'building',
    q: 'ในระบบ BIM (Building Information Modeling) มิติ 4D และ 5D หมายถึงการเชื่อมโยงโมเดล 3D เข้ากับข้อมูลใดตามลำดับ?',
    options: ['4D = พลังงาน, 5D = ความปลอดภัย', '4D = เวลา/แผนงานก่อสร้าง, 5D = ปริมาณงาน BOQ และต้นทุน', '4D = โครงสร้าง, 5D = งานระบบ MEP', '4D = ต้นทุน, 5D = บริหารอาคาร FM'],
    ans: 1,
    exp: 'มิติ BIM มาตรฐาน: 3D = เรขาคณิต/Clash Detection, 4D = เวลา/แผนงาน (Schedule), 5D = ต้นทุน/ถอดปริมาณ BOQ (Cost), 6D = พลังงาน, 7D = บริหารอาคาร FM',
  },
];

export class CbtExamSimulator {
  constructor(rootEl, { onJumpToBook, onJumpToLab }) {
    this.rootEl = rootEl;
    this.onJumpToBook = onJumpToBook;
    this.onJumpToLab = onJumpToLab;

    this.currentIdx = 0;
    this.answers = new Array(EXAM_QUESTIONS.length).fill(null);
    this.flags = new Set();
    this.submitted = false;
    this.secondsLeft = 30 * 60; // 30 minutes
    this.timerId = null;

    this.render();
  }

  startTimer() {
    if (this.timerId || this.submitted) return;
    this.timerId = setInterval(() => {
      if (this.submitted) {
        clearInterval(this.timerId);
        this.timerId = null;
        return;
      }
      this.secondsLeft = Math.max(0, this.secondsLeft - 1);
      const tEl = this.rootEl.querySelector('#cbt-timer-val');
      if (tEl) tEl.textContent = this._formatTime(this.secondsLeft);
      if (this.secondsLeft === 0) {
        this.submitExam();
      }
    }, 1000);
  }

  _formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  submitExam() {
    this.submitted = true;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.render();
  }

  resetExam() {
    this.currentIdx = 0;
    this.answers.fill(null);
    this.flags.clear();
    this.submitted = false;
    this.secondsLeft = 30 * 60;
    this.render();
    this.startTimer();
  }

  _getScoreSummary() {
    const bySub = {};
    let totalCorrect = 0;
    EXAM_QUESTIONS.forEach((q, i) => {
      if (!bySub[q.subject]) bySub[q.subject] = { correct: 0, total: 0 };
      bySub[q.subject].total += 1;
      if (this.answers[i] === q.ans) {
        totalCorrect += 1;
        bySub[q.subject].correct += 1;
      }
    });
    const pct = Math.round((totalCorrect / EXAM_QUESTIONS.length) * 100);
    return { totalCorrect, total: EXAM_QUESTIONS.length, pct, bySub };
  }

  render() {
    const q = EXAM_QUESTIONS[this.currentIdx];
    const userAns = this.answers[this.currentIdx];
    const isFlagged = this.flags.has(this.currentIdx);
    const answeredCount = this.answers.filter((a) => a !== null).length;

    let reportHtml = '';
    if (this.submitted) {
      const s = this._getScoreSummary();
      const passed = s.pct >= 60;
      const rows = Object.entries(s.bySub)
        .map(([sub, d]) => {
          const sp = Math.round((d.correct / d.total) * 100);
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:8px;background:rgba(9,19,34,0.65);font-size:12.5px;">
              <span>${sub}</span>
              <span style="font-weight:700;color:${sp >= 60 ? '#34d399' : '#fb7185'};">${d.correct}/${d.total} (${sp}%) ${sp >= 60 ? 'ผ่าน' : 'ทบทวน'}</span>
            </div>
          `;
        })
        .join('');

      reportHtml = `
        <div class="exam-card" style="margin-bottom:18px;border-color:${passed ? '#10b981' : '#f43f5e'};">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
            <div>
              <span class="stage-badge" style="background:${passed ? '#10b981' : '#f43f5e'};color:#fff;">
                ${passed ? '✓ ผ่านเกณฑ์จำลอง ≥ 60%' : '⚠ ยังไม่ถึงเกณฑ์ 60% — ลองทบทวนจุดที่ผิด'}
              </span>
              <h2 style="font-family:var(--font-display);margin:6px 0 0;font-size:22px;">
                คะแนนรวมของคุณ: ${s.totalCorrect} / ${s.total} ข้อ (${s.pct}%)
              </h2>
            </div>
            <button type="button" class="primary-btn" id="btn-cbt-retry">🔄 ทำข้อสอบใหม่</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:7px;">
            ${rows}
          </div>
          <p style="margin:10px 0 0;font-size:12.5px;color:#94a3b8;">คลิกเลขข้อทางขวาเพื่อดูเฉลยละเอียดทีละข้อ และกดปุ่มเพื่อเปิดหน้าหนังสือหรือ 3D Lab ที่เกี่ยวข้องได้ทันที</p>
        </div>
      `;
    }

    const optsHtml = q.options
      .map((opt, idx) => {
        const letter = ['ก.', 'ข.', 'ค.', 'ง.'][idx];
        let cls = 'exam-opt-btn';
        if (!this.submitted) {
          if (userAns === idx) cls += ' selected';
        } else {
          if (idx === q.ans) cls += ' correct';
          else if (userAns === idx && idx !== q.ans) cls += ' wrong';
        }
        return `
          <button type="button" class="${cls}" data-opt="${idx}" ${this.submitted ? 'disabled' : ''}>
            <strong>${letter}</strong>
            <span>${opt}</span>
          </button>
        `;
      })
      .join('');

    const navBtnsHtml = EXAM_QUESTIONS.map((item, idx) => {
      let cls = 'nav-q-btn';
      if (idx === this.currentIdx) cls += ' current';
      if (this.submitted) {
        cls += this.answers[idx] === item.ans ? ' answered' : ' res-wrong';
      } else {
        if (this.flags.has(idx)) cls += ' flagged';
        else if (this.answers[idx] !== null) cls += ' answered';
      }
      return `<button type="button" class="${cls}" data-qidx="${idx}">${idx + 1}</button>`;
    }).join('');

    this.rootEl.innerHTML = `
      ${reportHtml}
      <div class="exam-shell">
        <div class="exam-card">
          <div class="exam-header-bar">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span class="stage-badge">ข้อที่ ${this.currentIdx + 1} / ${EXAM_QUESTIONS.length}</span>
              <span style="font-size:13px;color:#93c5fd;font-weight:600;">หมวด: ${q.subject}</span>
            </div>
            <div class="exam-timer">⏱ <span id="cbt-timer-val">${this._formatTime(this.secondsLeft)}</span></div>
          </div>

          <div class="exam-q-text">${q.q}</div>
          <div class="exam-options">${optsHtml}</div>

          ${
            this.submitted
              ? `
            <div class="exam-explain-box">
              <strong>เฉลยละเอียด:</strong> ${q.exp}
              <div style="display:flex;gap:8px;margin-top:9px;flex-wrap:wrap;">
                <button type="button" class="jump-book-btn" id="btn-cbt-book">📖 เปิดทบทวนหน้า ${q.bookPage}</button>
                ${q.labId ? `<button type="button" class="jump-3d-btn" id="btn-cbt-lab">🧊 เปิดดูโมเดล 3D ที่เกี่ยวข้อง</button>` : ''}
              </div>
            </div>
          `
              : ''
          }

          <div class="exam-actions-bar">
            <button type="button" class="cam-btn" id="btn-cbt-prev" ${this.currentIdx === 0 ? 'disabled' : ''}>&larr; ข้อก่อนหน้า</button>
            ${
              !this.submitted
                ? `<button type="button" class="cam-btn" id="btn-cbt-flag" style="${isFlagged ? 'border-color:#facc15;color:#fde047;' : ''}">🚩 ${isFlagged ? 'ยกเลิกปักธง' : 'ปักธงทบทวน (Flag)'}</button>`
                : ''
            }
            <button type="button" class="primary-btn" id="btn-cbt-next" ${this.currentIdx === EXAM_QUESTIONS.length - 1 ? 'disabled' : ''}>ข้อถัดไป &rarr;</button>
          </div>
        </div>

        <aside class="exam-card">
          <h3 style="font-family:var(--font-display);font-size:15px;margin:0 0 6px;color:#38bdf8;">แถบนำทางข้อสอบ (CBT Navigator)</h3>
          <div style="font-size:12px;color:#94a3b8;">ตอบแล้ว ${answeredCount} / ${EXAM_QUESTIONS.length} ข้อ · ปักธง ${this.flags.size} ข้อ</div>

          <div class="exam-nav-grid">${navBtnsHtml}</div>

          <div style="display:flex;gap:10px;font-size:11px;color:#cbd5e1;margin-bottom:14px;flex-wrap:wrap;">
            <span>🟩 ${this.submitted ? 'ตอบถูก' : 'ตอบแล้ว'}</span>
            <span>${this.submitted ? '🟥 ตอบผิด' : '🟨 ปักธง'}</span>
            ${!this.submitted ? '<span>⬛ ยังไม่ตอบ</span>' : ''}
          </div>

          ${
            !this.submitted
              ? `<button type="button" class="primary-btn danger" id="btn-cbt-submit" style="width:100%;">ส่งข้อสอบและตรวจคะแนนทันที</button>`
              : `<button type="button" class="primary-btn" id="btn-cbt-retry-side" style="width:100%;">🔄 ลองสอบรอบใหม่</button>`
          }
        </aside>
      </div>
    `;

    // Bind events
    this.rootEl.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.answers[this.currentIdx] = Number(btn.dataset.opt);
        this.render();
      });
    });

    this.rootEl.querySelectorAll('[data-qidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.currentIdx = Number(btn.dataset.qidx);
        this.render();
      });
    });

    const prevBtn = this.rootEl.querySelector('#btn-cbt-prev');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (this.currentIdx > 0) { this.currentIdx--; this.render(); } });

    const nextBtn = this.rootEl.querySelector('#btn-cbt-next');
    if (nextBtn) nextBtn.addEventListener('click', () => { if (this.currentIdx < EXAM_QUESTIONS.length - 1) { this.currentIdx++; this.render(); } });

    const flagBtn = this.rootEl.querySelector('#btn-cbt-flag');
    if (flagBtn) {
      flagBtn.addEventListener('click', () => {
        if (this.flags.has(this.currentIdx)) this.flags.delete(this.currentIdx);
        else this.flags.add(this.currentIdx);
        this.render();
      });
    }

    const submitBtn = this.rootEl.querySelector('#btn-cbt-submit');
    if (submitBtn) submitBtn.addEventListener('click', () => this.submitExam());

    for (const id of ['#btn-cbt-retry', '#btn-cbt-retry-side']) {
      const b = this.rootEl.querySelector(id);
      if (b) b.addEventListener('click', () => this.resetExam());
    }

    const bookBtn = this.rootEl.querySelector('#btn-cbt-book');
    if (bookBtn && this.onJumpToBook) bookBtn.addEventListener('click', () => this.onJumpToBook(q.bookPage));

    const labBtn = this.rootEl.querySelector('#btn-cbt-lab');
    if (labBtn && this.onJumpToLab) labBtn.addEventListener('click', () => this.onJumpToLab(q.labId));
  }
}
