import * as THREE from 'three';
import { createForceArrow3D } from './three-stage.js';

// =========================================================================
// LAB 1: 3D BEAM BENDING & DEFLECTION LAB (pp. 18-20)
// =========================================================================
export function createBeamLab() {
  const state = {
    caseType: 'ss-udl', // ss-udl | ss-point | cant-udl | cant-point
    L: 6,               // m
    load: 20,           // kN/m or kN
    b: 25,              // cm
    h: 45,              // cm
    exaggeration: 1.0,  // visual bend multiplier
  };

  function compute() {
    const { caseType, L, load, b, h } = state;
    // E for RC/Composite demo = 25 GPa (2.5e7 kN/m2)
    const E = 25e6; // kN/m2
    const bm = b / 100;
    const hm = h / 100;
    const I = (bm * Math.pow(hm, 3)) / 12; // m4
    const EI = E * I; // kN·m2
    const S = (bm * Math.pow(hm, 2)) / 6;  // m3

    let Mmax = 0, Vmax = 0, dMaxM = 0, rLeft = 0, rRight = 0, formulaM = '', formulaD = '';
    if (caseType === 'ss-udl') {
      Mmax = (load * L * L) / 8;
      Vmax = (load * L) / 2;
      rLeft = Vmax; rRight = Vmax;
      dMaxM = (5 * load * Math.pow(L, 4)) / (384 * EI);
      formulaM = 'Mmax = wL² / 8';
      formulaD = 'Δmax = 5wL⁴ / 384EI';
    } else if (caseType === 'ss-point') {
      Mmax = (load * L) / 4;
      Vmax = load / 2;
      rLeft = Vmax; rRight = Vmax;
      dMaxM = (load * Math.pow(L, 3)) / (48 * EI);
      formulaM = 'Mmax = PL / 4';
      formulaD = 'Δmax = PL³ / 48EI';
    } else if (caseType === 'cant-udl') {
      Mmax = (load * L * L) / 2;
      Vmax = load * L;
      rLeft = Vmax; rRight = 0;
      dMaxM = (load * Math.pow(L, 4)) / (8 * EI);
      formulaM = 'Mmax = wL² / 2';
      formulaD = 'Δmax = wL⁴ / 8EI';
    } else {
      Mmax = load * L;
      Vmax = load;
      rLeft = Vmax; rRight = 0;
      dMaxM = (load * Math.pow(L, 3)) / (3 * EI);
      formulaM = 'Mmax = P × L';
      formulaD = 'Δmax = PL³ / 3EI';
    }
    const sigmaMPa = (Mmax / S) / 1000; // kPa -> MPa
    const dMaxMm = dMaxM * 1000;
    const allowMm = (L * 1000) / 360;
    return { Mmax, Vmax, dMaxMm, allowMm, sigmaMPa, rLeft, rRight, formulaM, formulaD, I_cm4: (b * Math.pow(h, 3)) / 12 };
  }

  function normalizedDeflection(u) {
    // u in [0, 1] -> returns normalized deflection in [0, 1]
    const c = state.caseType;
    if (c === 'ss-udl') return (16 / 5) * (u - 2 * u * u * u + u * u * u * u);
    if (c === 'ss-point') {
      const s = u <= 0.5 ? u : 1 - u;
      return 3 * s - 4 * s * s * s;
    }
    if (c === 'cant-udl') return (1 / 3) * (6 * u * u - 4 * u * u * u + u * u * u * u);
    // cant-point
    return 0.5 * (3 * u * u - u * u * u);
  }

  function normalizedMoment(u) {
    const c = state.caseType;
    if (c === 'ss-udl') return 4 * u * (1 - u); // +1 at midspan
    if (c === 'ss-point') return u <= 0.5 ? 2 * u : 2 * (1 - u);
    if (c === 'cant-udl') return -Math.pow(1 - u, 2); // -1 at fixed support
    return -(1 - u);
  }

  function buildScene(stage) {
    stage.clearLab();
    const res = compute();
    const root = stage.labGroup;
    const span3D = 8.0; // visual 3D length
    const beamH = 0.35 + (state.h - 25) * 0.009;
    const beamB = 0.25 + (state.b - 15) * 0.008;
    const baseY = 1.65;

    // Visual bend amplitude scaled smoothly
    const maxBend3D = Math.min(1.15, (res.dMaxMm / 18) * 0.45 * state.exaggeration + 0.06);

    // Subdivided beam geometry for true 3D bending & vertex stress heatmap
    const segX = 44;
    const geo = new THREE.BoxGeometry(span3D, beamH, beamB, segX, 4, 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const colComp = new THREE.Color(0x2563eb); // blue compression
    const colTens = new THREE.Color(0xef4444); // red tension
    const colNeu = new THREE.Color(0x38bdf8);  // neutral cyan
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const u = (vx + span3D / 2) / span3D;
      const def = normalizedDeflection(u) * maxBend3D;
      pos.setY(i, vy - def);

      // Moment sign: +M => top compression (blue), bottom tension (red); -M => opposite!
      const mNorm = normalizedMoment(u);
      const yNorm = vy / (beamH / 2); // +1 top, -1 bottom
      const stressSign = -mNorm * yNorm; // negative = compression, positive = tension
      const mag = Math.min(1, Math.abs(stressSign));
      if (stressSign > 0) {
        tmp.copy(colNeu).lerp(colTens, mag);
      } else {
        tmp.copy(colNeu).lerp(colComp, mag);
      }
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const beamMesh = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.15 })
    );
    beamMesh.position.y = baseY;
    beamMesh.castShadow = true;
    beamMesh.receiveShadow = true;
    root.add(beamMesh);

    // Ghost undeformed wireframe reference line
    const refLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-span3D / 2, baseY, 0),
      new THREE.Vector3(span3D / 2, baseY, 0),
    ]);
    root.add(new THREE.Line(refLineGeo, new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.2, gapSize: 0.12 })));

    // 3D Supports
    const supMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5, metalness: 0.45 });
    const pedMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });

    if (state.caseType.startsWith('ss')) {
      // Pin support left
      const pinCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.55, 4), supMat);
      pinCone.rotation.y = Math.PI / 4;
      pinCone.position.set(-span3D / 2 + 0.1, baseY - beamH / 2 - 0.27, 0);
      root.add(pinCone);
      const pedL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.9, 0.9), pedMat);
      pedL.position.set(-span3D / 2 + 0.1, 0.45, 0);
      root.add(pedL);

      // Roller support right
      const rollCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.65, 20), supMat);
      rollCyl.rotation.x = Math.PI / 2;
      rollCyl.position.set(span3D / 2 - 0.1, baseY - beamH / 2 - 0.18, 0);
      root.add(rollCyl);
      const pedR = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.08, 0.9), pedMat);
      pedR.position.set(span3D / 2 - 0.1, 0.54, 0);
      root.add(pedR);
    } else {
      // Fixed concrete wall on left
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 3.0, 1.6),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 })
      );
      wall.position.set(-span3D / 2 - 0.45, 1.5, 0);
      wall.castShadow = true;
      wall.receiveShadow = true;
      root.add(wall);
    }

    // 3D Load Arrows (animated gently)
    const loadGroup = new THREE.Group();
    const arrowH = 0.8 + (state.load / 60) * 0.7;
    if (state.caseType.endsWith('udl')) {
      const count = 9;
      for (let k = 0; k < count; k++) {
        const u = (k + 0.5) / count;
        const x = -span3D / 2 + u * span3D;
        const def = normalizedDeflection(u) * maxBend3D;
        const arr = createForceArrow3D(arrowH, 0xf97316, 0.042);
        arr.position.set(x, baseY + beamH / 2 - def + 0.08, 0);
        loadGroup.add(arr);
      }
      // Top connector bar
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(span3D * 0.92, 0.06, 0.06),
        new THREE.MeshStandardMaterial({ color: 0xf97316 })
      );
      bar.position.set(0, baseY + beamH / 2 + arrowH + 0.05, 0);
      loadGroup.add(bar);
    } else {
      const u = state.caseType === 'ss-point' ? 0.5 : 0.98;
      const x = -span3D / 2 + u * span3D;
      const def = normalizedDeflection(u) * maxBend3D;
      const arr = createForceArrow3D(arrowH * 1.25, 0xef4444, 0.075);
      arr.position.set(x, baseY + beamH / 2 - def + 0.08, 0);
      loadGroup.add(arr);
    }
    root.add(loadGroup);

    // Floating 3D labels
    const labels = [];
    const uPeak = state.caseType.startsWith('ss') ? 0.5 : 0.98;
    const peakDef = normalizedDeflection(uPeak) * maxBend3D;
    labels.push({
      pos: new THREE.Vector3(-span3D / 2 + uPeak * span3D, baseY - peakDef - beamH / 2 - 0.35, 0),
      text: `Δmax = ${res.dMaxMm.toFixed(2)} มม.`,
      variant: 'gold',
    });
    labels.push({
      pos: new THREE.Vector3(-span3D / 2 + 0.1, 0.85, 0.55),
      text: `RA = ${res.rLeft.toFixed(1)} kN`,
      variant: 'blue',
    });
    if (res.rRight > 0) {
      labels.push({
        pos: new THREE.Vector3(span3D / 2 - 0.1, 0.85, 0.55),
        text: `RB = ${res.rRight.toFixed(1)} kN`,
        variant: 'blue',
      });
    } else {
      labels.push({
        pos: new THREE.Vector3(-span3D / 2 - 0.45, baseY + 0.9, 0.6),
        text: `Mยึดแน่น = ${res.Mmax.toFixed(1)} kN·ม.`,
        variant: 'red',
      });
    }
    stage.setLabels(labels);

    stage.animateCb = (t) => {
      loadGroup.position.y = Math.sin(t * 3.2) * 0.04;
    };
  }

  function renderMiniDiagrams(res) {
    const c = state.caseType;
    const sfdPath =
      c === 'ss-udl' ? 'M 15 45 L 15 15 L 245 75 L 245 45 Z' :
      c === 'ss-point' ? 'M 15 45 L 15 18 L 130 18 L 130 72 L 245 72 L 245 45 Z' :
      c === 'cant-udl' ? 'M 15 45 L 15 14 L 245 45 Z' :
      'M 15 45 L 15 18 L 245 18 L 245 45 Z';

    const bmdPath =
      c === 'ss-udl' ? 'M 15 45 Q 130 105 245 45 Z' :
      c === 'ss-point' ? 'M 15 45 L 130 82 L 245 45 Z' :
      c === 'cant-udl' ? 'M 15 45 L 15 10 Q 95 43 245 45 Z' :
      'M 15 45 L 15 12 L 245 45 Z';

    return `
      <svg viewBox="0 0 260 155" width="100%" style="background:#091322;border-radius:8px;border:1px solid rgba(148,163,184,0.2);">
        <text x="12" y="13" font-size="9.5" fill="#93c5fd" font-weight="700">SFD (แรงเฉือน · Vmax = ${res.Vmax.toFixed(1)} kN)</text>
        <g transform="translate(0, 6)">
          <line x1="15" y1="45" x2="245" y2="45" stroke="#64748b" stroke-width="1"/>
          <path d="${sfdPath}" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.8"/>
        </g>
        <text x="12" y="88" font-size="9.5" fill="#fde047" font-weight="700">BMD (โมเมนต์ดัด · Mmax = ${res.Mmax.toFixed(1)} kN·ม.)</text>
        <g transform="translate(0, 74)">
          <line x1="15" y1="45" x2="245" y2="45" stroke="#64748b" stroke-width="1"/>
          <path d="${bmdPath}" fill="rgba(250,204,21,0.25)" stroke="#facc15" stroke-width="1.8"/>
        </g>
      </svg>
      <div class="formula-note">
        <strong>${res.formulaM}</strong> &nbsp;|&nbsp; <strong>${res.formulaD}</strong><br/>
        สีน้ำเงิน = ฝั่งรับแรงอัด (Compression) · สีแดง = ฝั่งรับแรงดึง (Tension)
      </div>
    `;
  }

  return {
    id: 'beam',
    badge: 'กำลังวัสดุ',
    tag: 'IV · กำลังวัสดุ',
    pagesLabel: 'หน้า 18–20',
    bookPage: 19,
    title: 'คานรับแรงดัด & การแอ่นตัว 3D',
    shortDesc: 'ปรับความยาว น้ำหนัก และกรณีคาน ดูการโก่งตัว แผนที่ความเค้น และ SFD/BMD สด',
    camTarget: new THREE.Vector3(0, 1.4, 0),
    camDist: 10.5,
    legend: [
      { color: '#2563eb', label: 'แรงอัด (Compression)' },
      { color: '#ef4444', label: 'แรงดึง (Tension)' },
      { color: '#f97316', label: 'น้ำหนักบรรทุก (Load)' },
    ],
    state,
    controls: [
      {
        type: 'segment',
        key: 'caseType',
        label: 'กรณีคานมาตรฐาน',
        options: [
          { value: 'ss-udl', label: 'ช่วงเดียว · แผ่ w' },
          { value: 'ss-point', label: 'ช่วงเดียว · จุด P' },
          { value: 'cant-udl', label: 'คานยื่น · แผ่ w' },
          { value: 'cant-point', label: 'คานยื่น · ปลาย P' },
        ],
      },
      { type: 'range', key: 'L', label: 'ช่วงความยาวคาน (L)', min: 2, max: 10, step: 0.5, unit: ' ม.' },
      { type: 'range', key: 'load', label: 'น้ำหนักบรรทุก (w หรือ P)', min: 5, max: 60, step: 1, unit: ' kN' },
      { type: 'range', key: 'b', label: 'ความกว้างหน้าตัด (b)', min: 15, max: 45, step: 5, unit: ' ซม.' },
      { type: 'range', key: 'h', label: 'ความลึกหน้าตัด (h)', min: 25, max: 80, step: 5, unit: ' ซม.' },
    ],
    buildScene,
    getReadouts() {
      const r = compute();
      const passDef = r.dMaxMm <= r.allowMm;
      return {
        tiles: [
          { label: 'โมเมนต์สูงสุด (Mmax)', value: `${r.Mmax.toFixed(1)} kN·ม.` },
          { label: 'แรงเฉือนสูงสุด (Vmax)', value: `${r.Vmax.toFixed(1)} kN` },
          { label: 'หน่วยแรงดัด (σmax)', value: `${r.sigmaMPa.toFixed(2)} MPa` },
          { label: 'โมเมนต์ความเฉื่อย (I)', value: `${Math.round(r.I_cm4).toLocaleString()} ซม.⁴` },
          {
            label: 'การแอ่นตัวสูงสุด (Δmax) เทียบเกณฑ์ L/360',
            value: `${r.dMaxMm.toFixed(2)} มม. ${passDef ? '✓ ผ่านเกณฑ์' : '⚠ เกินเกณฑ์'}`,
            sub: `เกณฑ์ยอมให้ L/360 = ${r.allowMm.toFixed(1)} มม.`,
            wide: true,
            status: passDef ? 'ok' : 'warn',
          },
        ],
        extraTitle: 'กราฟ SFD / BMD และสูตรที่ใช้',
        extraHtml: renderMiniDiagrams(r),
      };
    },
  };
}

// =========================================================================
// LAB 2: 3D RC BEAM X-RAY REINFORCEMENT & SDM LAB (pp. 29-30, 86, 92)
// =========================================================================
export function createRcBeamLab() {
  const state = {
    b: 25,          // cm
    h: 50,          // cm
    fc: 240,        // ksc
    barSize: 16,    // DB12 / DB16 / DB20 / DB25
    barCount: 3,    // 2..5 bars
    stirrupS: 15,   // cm spacing
    opacity: 32,    // % concrete opacity (X-Ray)
    showCracks: false,
  };

  const BAR_AREA = { 12: 1.13, 16: 2.01, 20: 3.14, 25: 4.91 };

  function compute() {
    const { b, h, fc, barSize, barCount, stirrupS } = state;
    const fy = 4000; // SD40
    const d = h - 5; // effective depth cm
    const As = BAR_AREA[barSize] * barCount; // cm2
    const a = (As * fy) / (0.85 * fc * b);
    const phiMn = (0.9 * As * fy * (d - a / 2)) / 100000; // ton-m
    const rho = As / (b * d);
    const rhoMin = 14 / fy; // 0.0035
    const beta1 = fc <= 280 ? 0.85 : Math.max(0.65, 0.85 - 0.05 * ((fc - 280) / 70));
    const rhoB = 0.85 * beta1 * (fc / fy) * (6120 / (6120 + fy));
    const rhoMax = 0.75 * rhoB;

    // Shear with RB9 closed stirrups (Av = 2 * 0.636 = 1.272 cm2, fy=2400 ksc)
    const Vc = (0.53 * Math.sqrt(fc) * b * d) / 1000; // ton
    const Vs = (1.272 * 2400 * d) / (stirrupS * 1000); // ton
    const phiVn = 0.85 * (Vc + Vs);

    let status = 'ok', statusText = '✓ เหนียวปลอดภัย (Under-reinforced)';
    if (rho < rhoMin) {
      status = 'warn'; statusText = '⚠ เหล็กน้อยกว่า ρmin (เสี่ยงวิบัติเปราะ)';
    } else if (rho > rhoMax) {
      status = 'warn'; statusText = '⚠ เหล็กเกิน 0.75ρb (Over-reinforced!)';
    }
    return { d, As, a, phiMn, rho, rhoMin, rhoMax, Vc, Vs, phiVn, status, statusText };
  }

  function buildScene(stage) {
    stage.clearLab();
    const res = compute();
    const root = stage.labGroup;
    const len = 7.4;
    const sc = 0.04; // 1 cm -> 0.04 3D units
    const bw = state.b * sc;
    const bh = state.h * sc;
    const cy = 1.6;

    // 1. Translucent Concrete Beam (X-Ray)
    const concGeo = new THREE.BoxGeometry(len, bh, bw);
    const concMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: Math.max(0.05, state.opacity / 100),
      roughness: 0.6,
      depthWrite: false,
    });
    const concMesh = new THREE.Mesh(concGeo, concMat);
    concMesh.position.y = cy;
    root.add(concMesh);

    // Crisp outer edges of concrete
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(concGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, opacity: 0.6, transparent: true })
    );
    edges.position.y = cy;
    root.add(edges);

    // 2. Whitney Compression Stress Block (top zone depth = a)
    const a3D = Math.min(bh * 0.7, res.a * sc);
    const whitney = new THREE.Mesh(
      new THREE.BoxGeometry(len * 0.99, a3D, bw * 0.98),
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        transparent: true,
        opacity: 0.36,
        roughness: 0.3,
      })
    );
    whitney.position.y = cy + bh / 2 - a3D / 2;
    root.add(whitney);

    // 3. Bottom Tension Main Rebars (DB)
    const cover = 3.5 * sc;
    const barRad = Math.max(0.032, (state.barSize / 20) * sc * 0.72);
    const rebarMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.32, metalness: 0.72 });
    const barGeo = new THREE.CylinderGeometry(barRad, barRad, len - 0.16, 14);
    barGeo.rotateZ(Math.PI / 2);

    const usableW = Math.max(0.12, bw - cover * 2 - barRad * 2);
    for (let i = 0; i < state.barCount; i++) {
      const t = state.barCount === 1 ? 0.5 : i / (state.barCount - 1);
      const z = -usableW / 2 + t * usableW;
      const bar = new THREE.Mesh(barGeo, rebarMat);
      bar.position.set(0, cy - bh / 2 + cover + barRad, z);
      bar.castShadow = true;
      root.add(bar);
    }

    // 4. Top Hanger Bars (2-DB12)
    const topMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.35, metalness: 0.65 });
    const topGeo = new THREE.CylinderGeometry(0.03, 0.03, len - 0.16, 12);
    topGeo.rotateZ(Math.PI / 2);
    for (const side of [-1, 1]) {
      const tb = new THREE.Mesh(topGeo, topMat);
      tb.position.set(0, cy + bh / 2 - cover - 0.03, side * (usableW / 2));
      root.add(tb);
    }

    // 5. Closed Rectangular Stirrups with 135° Seismic Hooks (spaced by stirrupS)
    const stMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.6 });
    const stW = bw - cover * 1.75;
    const stH = bh - cover * 1.75;
    const stR = 0.02;
    const step3D = (state.stirrupS / 15) * 0.52;
    const numSt = Math.max(4, Math.floor((len - 0.5) / step3D));

    for (let k = 0; k <= numSt; k++) {
      const x = -((numSt * step3D) / 2) + k * step3D;
      const pts = [
        new THREE.Vector3(x, cy + stH / 2, -stW / 2),
        new THREE.Vector3(x, cy + stH / 2, stW / 2),
        new THREE.Vector3(x, cy - stH / 2, stW / 2),
        new THREE.Vector3(x, cy - stH / 2, -stW / 2),
        new THREE.Vector3(x, cy + stH / 2, -stW / 2),
        // 135-degree seismic hook bent inward into concrete core
        new THREE.Vector3(x, cy + stH / 2 - 0.14, -stW / 2 + 0.14),
      ];
      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.06);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, stR, 8, false), stMat);
      root.add(tube);
    }

    // 6. Optional 45° Diagonal Shear Cracks near ends
    if (state.showCracks) {
      const crackMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide, transparent: true, opacity: 0.65 });
      for (const dir of [-1, 1]) {
        const crack = new THREE.Mesh(new THREE.PlaneGeometry(bh * 1.15, bw * 1.06), crackMat);
        crack.rotation.y = Math.PI / 2;
        crack.rotation.x = dir * (Math.PI / 4);
        crack.position.set(dir * (len / 2 - bh * 0.7), cy, 0);
        root.add(crack);
      }
    }

    // Floating Labels (well-separated in 3D space)
    stage.setLabels([
      { pos: new THREE.Vector3(-len * 0.18, cy + bh / 2 + 0.36, 0), text: `บล็อกแรงอัด Whitney a = ${res.a.toFixed(2)} ซม.`, variant: 'blue' },
      { pos: new THREE.Vector3(-len * 0.22, cy - bh / 2 - 0.36, 0), text: `เหล็กดึง ${state.barCount}-DB${state.barSize} (As = ${res.As.toFixed(2)} ซม.²)`, variant: 'red' },
      { pos: new THREE.Vector3(len * 0.34, cy + bh / 2 + 0.25, bw / 2 + 0.35), text: `ปลอก RB9 @ ${state.stirrupS} ซม. (ขอ 135°)`, variant: 'gold' },
    ]);
  }

  return {
    id: 'rc-beam',
    badge: 'ออกแบบ คสล.',
    tag: 'VI · ออกแบบ คสล.',
    pagesLabel: 'หน้า 29–30, 92',
    bookPage: 29,
    title: 'คาน คสล. X-Ray 3D (SDM · วสท.)',
    shortDesc: 'มองทะลุเนื้อคอนกรีตดูเหล็กเสริม เหล็กปลอก 135° และบล็อกแรงอัด Whitney พร้อมคำนวณ φMn สด',
    camTarget: new THREE.Vector3(0, 1.55, 0),
    camDist: 8.6,
    legend: [
      { color: '#ef4444', label: 'เหล็กเสริมรับแรงดึง (As)' },
      { color: '#facc15', label: 'เหล็กปลอกปิดงอขอ 135°' },
      { color: '#2563eb', label: 'บล็อกแรงอัด 0.85fc′ (a)' },
    ],
    state,
    controls: [
      { type: 'range', key: 'opacity', label: 'ความทึบคอนกรีต (X-Ray)', min: 5, max: 90, step: 5, unit: '%' },
      { type: 'range', key: 'b', label: 'ความกว้างคาน (b)', min: 15, max: 40, step: 5, unit: ' ซม.' },
      { type: 'range', key: 'h', label: 'ความลึกคาน (h)', min: 30, max: 75, step: 5, unit: ' ซม.' },
      {
        type: 'segment',
        key: 'barSize',
        label: 'ขนาดเหล็กข้ออ้อย (SD40)',
        options: [
          { value: 12, label: 'DB12' },
          { value: 16, label: 'DB16' },
          { value: 20, label: 'DB20' },
          { value: 25, label: 'DB25' },
        ],
      },
      { type: 'range', key: 'barCount', label: 'จำนวนเหล็กเสริมล่าง', min: 2, max: 5, step: 1, unit: ' เส้น' },
      { type: 'range', key: 'stirrupS', label: 'ระยะห่างเหล็กปลอก (s)', min: 10, max: 30, step: 5, unit: ' ซม.' },
      { type: 'range', key: 'fc', label: 'กำลังคอนกรีต (fc′)', min: 180, max: 350, step: 10, unit: ' ksc' },
      { type: 'toggle', key: 'showCracks', label: 'แสดงแนวรอยร้าวเฉือน 45° ใกล้หัวเสา' },
    ],
    buildScene,
    getReadouts() {
      const r = compute();
      return {
        tiles: [
          { label: 'กำลังรับแรงดัด (φMn)', value: `${r.phiMn.toFixed(2)} ตัน·ม.` },
          { label: 'กำลังรับแรงเฉือน φ(Vc+Vs)', value: `${r.phiVn.toFixed(1)} ตัน` },
          { label: 'ลึกบล็อกแรงอัด (a)', value: `${r.a.toFixed(2)} ซม.` },
          { label: 'อัตราส่วนเหล็ก (ρ)', value: `${(r.rho * 100).toFixed(2)}%`, sub: `เกณฑ์ ${(r.rhoMin * 100).toFixed(2)}%–${(r.rhoMax * 100).toFixed(2)}%` },
          {
            label: 'ตรวจสอบการวิบัติแบบเหนียว (วสท.)',
            value: r.statusText,
            wide: true,
            status: r.status,
          },
        ],
        extraTitle: 'สมการ SDM ที่ใช้คำนวณสด',
        extraHtml: `
          <div class="formula-note">
            <strong>a = As·fy / (0.85·fc′·b)</strong> = ${r.a.toFixed(2)} ซม.<br/>
            <strong>φMn = 0.90·As·fy·(d − a/2)</strong> = ${r.phiMn.toFixed(2)} ตัน·ม. (d = ${r.d} ซม.)<br/>
            <strong>Vc = 0.53√fc′·b·d</strong> = ${r.Vc.toFixed(1)} ตัน · <strong>Vs</strong> = ${r.Vs.toFixed(1)} ตัน
          </div>
        `,
      };
    },
  };
}

// =========================================================================
// LAB 3: 3D PRATT TRUSS BRIDGE — TENSION / COMPRESSION / ZERO-FORCE (pp. 14, 66)
// =========================================================================
export function createTrussLab() {
  const state = {
    loadNode: 'C', // B | C | D
    P: 60,         // kN
    dualTruss: true,
  };

  // 4-bay Pratt Truss: 4 bays of 4m (span 16m), height 4m -> diagonal angle 45 deg!
  // Bottom nodes: A(0,0), B(4,0), C(8,0), D(12,0), E(16,0)
  // Top nodes:    F(4,4), G(8,4), H(12,4)
  function solveTruss() {
    const P = state.P;
    const xLoad = state.loadNode === 'B' ? 4 : state.loadNode === 'C' ? 8 : 12;
    const Re = (P * xLoad) / 16;
    const Ra = P - Re;
    const s2 = Math.SQRT2;

    // Exact analytical statics for each member (+ Tension, - Compression, 0 Zero-Force)
    const f = {};
    // Joint A: Ay = Ra -> AF*sin45 + Ra = 0 => AF = -Ra*sqrt2; AB = +Ra
    f.AF = -Ra * s2;
    f.AB = Ra;
    // Joint E: HE = -Re*sqrt2; DE = +Re
    f.HE = -Re * s2;
    f.DE = Re;
    // Joint B: vertical PB if load at B -> BF = +PB (0 if unloaded!)
    const pB = state.loadNode === 'B' ? P : 0;
    const pC = state.loadNode === 'C' ? P : 0;
    const pD = state.loadNode === 'D' ? P : 0;
    f.BF = pB;
    f.BC = f.AB; // horizontal equilibrium at B -> BC = AB
    // Joint D: DH = +pD, CD = DE
    f.DH = pD;
    f.CD = f.DE;
    // Joint F: vertical: -AF/s2 - BF - BG/s2 = 0 => Ra - pB - BG/s2 = 0 => BG = (Ra - pB)*s2
    f.BG = (Ra - pB) * s2;
    // Joint F horizontal: FG + AF/s2 + BG/s2 = 0 => FG = -Ra - (Ra - pB) = -(2*Ra - pB)
    f.FG = -(2 * Ra - pB);
    // Joint H: DG = (Re - pD)*s2; GH = -(2*Re - pD)
    f.DG = (Re - pD) * s2;
    f.GH = -(2 * Re - pD);
    // Joint G: vertical equilibrium: -CG - BG/s2 - DG/s2 = 0 => CG = -(BG + DG)/s2
    // Wait: at C bottom joint: CG pulls upward (+CG) balancing pC -> wait: in Pratt truss with diagonals BG, DG sloping DOWN toward center?
    // Check coordinates: F(4,4)->B(4,0), F(4,4)->G(8,4), diagonal F(4,4)->C(8,0) OR B(4,0)->G(8,4)!
    // Let's use true classic Pratt Truss with diagonals FC (F(4,4)->C(8,0)) and HC (H(12,4)->C(8,0)) so diagonals are in TENSION!
    // Let's solve cleanly for F->C and H->C diagonals:
    // At Joint B (unloaded when load at C): only AB, BC, BF -> BF = pB (0 when load at C = Zero-Force Member!)
    // At Joint F: members AF(to A), BF(to B), FG(to G), FC(to C(8,0)):
    //   Vertical at F: -AF/s2 - BF - FC/s2 = 0 => Ra - pB - FC/s2 = 0 => FC = (Ra - pB)*s2 (TENSION when Ra > pB!)
    //   Horizontal at F: FG + FC/s2 - (-AF/s2) = 0 => FG = -(Ra + Ra - pB) = -(2*Ra - pB) (COMPRESSION!)
    // At Joint G(8,4): members FG(left), GH(right), CG(down to C(8,0)) -> T-JOINT with NO external load at G!
    //   => CG = 0 ALWAYS (Classic 3-member T-Joint Zero-Force Member!)
    //   => FG = GH! Check: 2*Ra - pB = 2*Re - pD! Let's verify:
    //      If load at C: Ra=P/2, Re=P/2, pB=pD=0 => FG = -P, GH = -P! Match!
    //      If load at B: Ra=3P/4, Re=P/4, pB=P, pD=0 => FG = -(1.5P - P) = -0.5P; GH = -(0.5P - 0) = -0.5P! EXACT MATCH!
    const FC = (Ra - pB) * s2;
    const HC = (Re - pD) * s2;
    const FG = -(2 * Ra - pB);
    const GH = -(2 * Re - pD);
    const CG = 0; // Always Zero-Force Member at unloaded T-joint G!
    return {
      Ra, Re,
      members: [
        { id: 'AB', n1: 'A', n2: 'B', F: Ra },
        { id: 'BC', n1: 'B', n2: 'C', F: Ra },
        { id: 'CD', n1: 'C', n2: 'D', F: Re },
        { id: 'DE', n1: 'D', n2: 'E', F: Re },
        { id: 'FG', n1: 'F', n2: 'G', F: FG },
        { id: 'GH', n1: 'G', n2: 'H', F: GH },
        { id: 'AF', n1: 'A', n2: 'F', F: -Ra * s2 },
        { id: 'HE', n1: 'H', n2: 'E', F: -Re * s2 },
        { id: 'BF', n1: 'B', n2: 'F', F: pB },
        { id: 'CG', n1: 'C', n2: 'G', F: CG },
        { id: 'DH', n1: 'D', n2: 'H', F: pD },
        { id: 'FC', n1: 'F', n2: 'C', F: FC },
        { id: 'HC', n1: 'H', n2: 'C', F: HC },
      ],
    };
  }

  function buildScene(stage) {
    stage.clearLab();
    const sol = solveTruss();
    const root = stage.labGroup;
    const sc = 0.62; // 16m -> 9.92 units
    const y0 = 0.7;
    const zOffsets = state.dualTruss ? [-1.15, 1.15] : [0];

    const coords = {
      A: [-8 * sc, y0],
      B: [-4 * sc, y0],
      C: [0, y0],
      D: [4 * sc, y0],
      E: [8 * sc, y0],
      F: [-4 * sc, y0 + 4 * sc],
      G: [0, y0 + 4 * sc],
      H: [4 * sc, y0 + 4 * sc],
    };

    const up = new THREE.Vector3(0, 1, 0);
    const maxF = Math.max(1, ...sol.members.map((m) => Math.abs(m.F)));

    for (const zOff of zOffsets) {
      // Draw joints
      const jointMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.3 });
      for (const [key, [x, y]] of Object.entries(coords)) {
        const sph = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), jointMat);
        sph.position.set(x, y, zOff);
        sph.castShadow = true;
        root.add(sph);
      }

      // Draw bars
      for (const m of sol.members) {
        const p1 = new THREE.Vector3(coords[m.n1][0], coords[m.n1][1], zOff);
        const p2 = new THREE.Vector3(coords[m.n2][0], coords[m.n2][1], zOff);
        const dir = new THREE.Vector3().subVectors(p2, p1);
        const len = dir.length();
        const isZero = Math.abs(m.F) < 0.01;
        const color = isZero ? 0xfacc15 : m.F > 0 ? 0xef4444 : 0x2563eb;
        const rad = isZero ? 0.045 : 0.055 + (Math.abs(m.F) / maxF) * 0.065;

        const bar = new THREE.Mesh(
          new THREE.CylinderGeometry(rad, rad, len, 12),
          new THREE.MeshStandardMaterial({
            color,
            roughness: 0.35,
            metalness: isZero ? 0.1 : 0.45,
            transparent: isZero,
            opacity: isZero ? 0.55 : 1.0,
          })
        );
        bar.position.copy(p1).addScaledVector(dir, 0.5);
        bar.quaternion.setFromUnitVectors(up, dir.clone().normalize());
        bar.castShadow = true;
        root.add(bar);
      }

      // Supports at A & E
      const pedMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 });
      const pedA = new THREE.Mesh(new THREE.BoxGeometry(0.65, y0, 0.65), pedMat);
      pedA.position.set(coords.A[0], y0 / 2, zOff);
      root.add(pedA);
      const pedE = new THREE.Mesh(new THREE.BoxGeometry(0.65, y0, 0.65), pedMat);
      pedE.position.set(coords.E[0], y0 / 2, zOff);
      root.add(pedE);
    }

    // Cross beams connecting dual trusses (3D bridge feel)
    if (state.dualTruss) {
      const crossMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 });
      for (const key of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']) {
        const [x, y] = coords[key];
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 2.3), crossMat);
        beam.position.set(x, y, 0);
        root.add(beam);
      }
      // Subtle translucent deck
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(16 * sc, 0.06, 2.15),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, transparent: true, opacity: 0.45 })
      );
      deck.position.set(0, y0 - 0.04, 0);
      root.add(deck);
    }

    // Load Arrow at active node
    const [lx, ly] = coords[state.loadNode];
    const loadArrow = createForceArrow3D(1.35, 0xf97316, 0.085);
    loadArrow.position.set(lx, ly + 0.16, 0);
    root.add(loadArrow);

    // Labels on front plane
    const fZ = state.dualTruss ? 1.25 : 0.15;
    const labelDefs = [
      { pos: new THREE.Vector3(lx, ly + 1.65, 0), text: `P = ${state.P} kN (จุด ${state.loadNode})`, variant: 'gold' },
      { pos: new THREE.Vector3(coords.A[0], 0.25, fZ), text: `RA = ${sol.Ra.toFixed(1)} kN`, variant: 'blue' },
      { pos: new THREE.Vector3(coords.E[0], 0.25, fZ), text: `RE = ${sol.Re.toFixed(1)} kN`, variant: 'blue' },
    ];
    // Show forces on key members
    for (const id of ['FG', 'FC', 'CG', 'BF', 'DH', 'AF']) {
      const m = sol.members.find((x) => x.id === id);
      const mx = (coords[m.n1][0] + coords[m.n2][0]) / 2;
      const my = (coords[m.n1][1] + coords[m.n2][1]) / 2;
      const isZero = Math.abs(m.F) < 0.01;
      labelDefs.push({
        pos: new THREE.Vector3(mx, my, fZ),
        text: isZero ? `${m.id}: 0 (ZFM)` : `${m.id}: ${m.F > 0 ? '+' : ''}${m.F.toFixed(1)}`,
        variant: isZero ? 'gold' : m.F > 0 ? 'red' : 'blue',
      });
    }
    stage.setLabels(labelDefs);

    stage.animateCb = (t) => {
      loadArrow.position.y = ly + 0.16 + Math.sin(t * 3.5) * 0.06;
    };
  }

  return {
    id: 'truss',
    badge: 'โครงข้อหมุน',
    tag: 'III · กลศาสตร์',
    pagesLabel: 'หน้า 14, 66',
    bookPage: 14,
    title: 'โครงข้อหมุน Pratt Truss 3D',
    shortDesc: 'ย้ายตำแหน่งแรง P แล้วดูแรงดึง (แดง) แรงอัด (น้ำเงิน) และชิ้นส่วนแรงเป็นศูนย์ (ทอง) สดทุกชิ้น',
    camTarget: new THREE.Vector3(0, 1.8, 0),
    camDist: 12.2,
    legend: [
      { color: '#ef4444', label: 'แรงดึง Tension (+)' },
      { color: '#2563eb', label: 'แรงอัด Compression (−)' },
      { color: '#facc15', label: 'Zero-Force Member (F=0)' },
    ],
    state,
    controls: [
      {
        type: 'segment',
        key: 'loadNode',
        label: 'ตำแหน่งแรงกระทำ P',
        options: [
          { value: 'B', label: 'จุด B (ซ้าย)' },
          { value: 'C', label: 'จุด C (กลาง)' },
          { value: 'D', label: 'จุด D (ขวา)' },
        ],
      },
      { type: 'range', key: 'P', label: 'ขนาดแรงภายนอก (P)', min: 20, max: 120, step: 10, unit: ' kN' },
      { type: 'toggle', key: 'dualTruss', label: 'แสดงโครงสะพานคู่แบบ 3 มิติเต็มรูป' },
    ],
    buildScene,
    getReadouts() {
      const s = solveTruss();
      const zfm = s.members.filter((m) => Math.abs(m.F) < 0.01).map((m) => m.id);
      const maxT = s.members.reduce((a, b) => (b.F > a.F ? b : a));
      const maxC = s.members.reduce((a, b) => (b.F < a.F ? b : a));
      return {
        tiles: [
          { label: 'แรงปฏิกิริยา RA / RE', value: `${s.Ra.toFixed(1)} / ${s.Re.toFixed(1)} kN` },
          { label: 'ชิ้นส่วนแรงเป็นศูนย์', value: `${zfm.length} ชิ้น`, sub: zfm.join(', ') },
          { label: 'แรงดึงสูงสุด (Tension)', value: `+${maxT.F.toFixed(1)} kN`, sub: `ชิ้นส่วน ${maxT.id}` },
          { label: 'แรงอัดสูงสุด (Comp.)', value: `${maxC.F.toFixed(1)} kN`, sub: `ชิ้นส่วน ${maxC.id}` },
        ],
        extraTitle: 'สังเกต Zero-Force Members ในรูป',
        extraHtml: `
          <div class="formula-note">
            ชิ้นส่วน <strong>CG = 0 เสมอ</strong> เพราะจุด G เป็นจุดต่อรูปตัว T (3 ชิ้น ไม่มีแรงภายนอก)<br/>
            เมื่อเลื่อนแรง P ไปที่จุด C ชิ้น <strong>BF และ DH</strong> ก็กลายเป็น Zero-Force Member ทันที!
          </div>
        `,
      };
    },
  };
}
