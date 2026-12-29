import * as THREE from 'three';
import { createForceArrow3D } from './three-stage.js';

// =========================================================================
// LAB 4: 3D EULER COLUMN BUCKLING & FOOTING PUNCHING SHEAR (pp. 21, 32)
// =========================================================================
export function createColumnFootingLab() {
  const state = {
    subMode: 'punching', // 'punching' | 'buckling'
    // Buckling params
    K: 1.0,              // 1.0, 0.5, 0.7, 2.0
    colL: 4.5,           // m
    axialP: 320,         // kN
    // Footing Punching params
    footB: 2.0,          // m
    footD: 40,           // cm
    colC: 40,            // cm
    Pu: 120,             // ton
  };

  function computeBuckling() {
    // Concrete/Steel demo column 20x20 cm, E = 25 GPa -> I = 13,333 cm4 = 1.333e-4 m4
    const E = 25e6; // kN/m2
    const I = (0.2 * Math.pow(0.2, 3)) / 12;
    const A = 0.04;
    const r = Math.sqrt(I / A);
    const KL = state.K * state.colL;
    const Pcr = (Math.PI * Math.PI * E * I) / (KL * KL); // kN
    const slenderness = KL / r;
    const ratio = state.axialP / Pcr;
    return { Pcr, slenderness, ratio, buckled: ratio >= 1.0 };
  }

  function computePunching() {
    const { footB, footD, colC, Pu } = state;
    const fc = 240; // ksc
    const b0 = 4 * (colC + footD); // cm
    const phiVc2 = (0.85 * 1.06 * Math.sqrt(fc) * b0 * footD) / 1000; // ton
    const qu = Pu / (footB * footB); // ton/m2
    const punchAreaM2 = Math.pow((colC + footD) / 100, 2);
    const Vu2 = Math.max(0, Pu - qu * punchAreaM2);
    const pass = phiVc2 >= Vu2;
    return { b0, phiVc2, Vu2, qu, pass };
  }

  function buildScene(stage) {
    stage.clearLab();
    const root = stage.labGroup;

    if (state.subMode === 'buckling') {
      const b = computeBuckling();
      const H = Math.min(5.6, Math.max(2.8, state.colL * 0.85));
      const colW = 0.36;

      // Pedestal
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.35, 1.5),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 })
      );
      base.position.y = 0.175;
      root.add(base);

      // Subdivided vertical column geometry for real-time buckled mode shape
      const geo = new THREE.BoxGeometry(colW, H, colW, 2, 36, 2);
      const basePos = geo.attributes.position.array.slice();
      const mat = new THREE.MeshStandardMaterial({
        color: b.buckled ? 0xef4444 : 0x38bdf8,
        roughness: 0.35,
        metalness: 0.25,
      });
      const colMesh = new THREE.Mesh(geo, mat);
      colMesh.position.y = 0.35 + H / 2;
      colMesh.castShadow = true;
      root.add(colMesh);

      // Top cap for fixed/pinned visual cue
      if (state.K !== 2.0) {
        const topCap = new THREE.Mesh(
          new THREE.BoxGeometry(1.1, 0.2, 1.1),
          new THREE.MeshStandardMaterial({ color: 0x475569 })
        );
        topCap.position.y = 0.35 + H + 0.1;
        root.add(topCap);
      }

      // Axial load arrow P
      const pArr = createForceArrow3D(1.1, 0xf97316, 0.08);
      pArr.position.set(0, 0.35 + H + 0.22, 0);
      root.add(pArr);

      // Mode shape function u in [0, 1]
      const modeFn = (u) => {
        if (state.K === 1.0) return Math.sin(Math.PI * u);
        if (state.K === 0.5) return 0.5 * (1 - Math.cos(2 * Math.PI * u));
        if (state.K === 0.7) return Math.sin(Math.PI * u) * (1 - Math.exp(-4.5 * u));
        return 1 - Math.cos((Math.PI * u) / 2); // K = 2.0 cantilever sway
      };

      const maxAmp = b.buckled ? Math.min(1.05, 0.35 + (b.ratio - 1) * 0.45) : Math.max(0.02, b.ratio * 0.12);

      stage.setLabels([
        { pos: new THREE.Vector3(0, 0.35 + H + 1.45, 0), text: `P = ${state.axialP} kN`, variant: 'gold' },
        { pos: new THREE.Vector3(maxAmp + 0.9, 0.35 + H * 0.55, 0), text: `Pcr = ${b.Pcr.toFixed(0)} kN (K=${state.K})`, variant: b.buckled ? 'red' : 'blue' },
      ]);

      stage.animateCb = (t) => {
        const pulse = b.buckled ? 0.85 + 0.15 * Math.sin(t * 4.5) : 1.0;
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const ox = basePos[i * 3];
          const oy = basePos[i * 3 + 1];
          const u = (oy + H / 2) / H;
          pos.setX(i, ox + modeFn(u) * maxAmp * pulse);
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
      };
    } else {
      // FOOTING PUNCHING SHEAR 3D LAB
      const p = computePunching();
      const sc = 2.1; // 1 m -> 2.1 units
      const fW = state.footB * sc;
      const fH = ((state.footD + 8) / 100) * sc;
      const cW = (state.colC / 100) * sc;
      const d3D = (state.footD / 100) * sc;

      // 1. Translucent Spread Footing Concrete
      const footGeo = new THREE.BoxGeometry(fW, fH, fW);
      const footMesh = new THREE.Mesh(
        footGeo,
        new THREE.MeshPhysicalMaterial({
          color: 0x94a3b8,
          transparent: true,
          opacity: 0.34,
          roughness: 0.6,
          depthWrite: false,
        })
      );
      footMesh.position.y = fH / 2;
      root.add(footMesh);

      const footEdge = new THREE.LineSegments(
        new THREE.EdgesGeometry(footGeo),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
      );
      footEdge.position.y = fH / 2;
      root.add(footEdge);

      // 2. Bottom Rebar Mat Grid (both directions)
      const rbMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6, roughness: 0.35 });
      const bars = 7;
      for (let i = 0; i < bars; i++) {
        const off = -fW * 0.44 + (i / (bars - 1)) * fW * 0.88;
        const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, fW * 0.9, 8), rbMat);
        b1.rotation.z = Math.PI / 2;
        b1.position.set(0, 0.16, off);
        root.add(b1);

        const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, fW * 0.9, 8), rbMat);
        b2.rotation.x = Math.PI / 2;
        b2.position.set(off, 0.21, 0);
        root.add(b2);
      }

      // 3. Column Stub above Footing
      const colH = 2.0;
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(cW, colH, cW),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.55 })
      );
      col.position.y = fH + colH / 2;
      col.castShadow = true;
      root.add(col);

      // 4. Glowing Red 45° Punching Shear Frustum & Perimeter at d/2
      const topR = (cW / 2) * Math.SQRT2;
      const botR = ((cW + d3D * 2) / 2) * Math.SQRT2;
      const frustum = new THREE.Mesh(
        new THREE.CylinderGeometry(topR, Math.min(botR, (fW / 2) * Math.SQRT2 * 0.96), fH * 0.92, 4, 1, true),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          transparent: true,
          opacity: 0.48,
          side: THREE.DoubleSide,
          roughness: 0.3,
        })
      );
      frustum.rotation.y = Math.PI / 4;
      frustum.position.y = fH * 0.5;
      root.add(frustum);

      // Critical Perimeter b0 Box Highlight (at d/2 from column face)
      const b0Side = Math.min(fW * 0.96, cW + d3D);
      const b0Ring = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(b0Side, 0.04, b0Side)),
        new THREE.LineBasicMaterial({ color: 0xfef08a })
      );
      b0Ring.position.y = fH + 0.03;
      root.add(b0Ring);

      // 5. Blue One-Way Beam Shear Plane at distance d from column face
      const x1Way = cW / 2 + d3D;
      if (x1Way < fW / 2) {
        const plane1W = new THREE.Mesh(
          new THREE.PlaneGeometry(fW * 0.98, fH * 0.96),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
        );
        plane1W.rotation.y = Math.PI / 2;
        plane1W.position.set(x1Way, fH / 2, 0);
        root.add(plane1W);
      }

      // Column Load Pu Arrow
      const arr = createForceArrow3D(1.15, 0xf97316, 0.08);
      arr.position.set(0, fH + colH + 0.12, 0);
      root.add(arr);

      stage.setLabels([
        { pos: new THREE.Vector3(0, fH + colH + 1.4, 0), text: `Pu = ${state.Pu} ตัน`, variant: 'gold' },
        { pos: new THREE.Vector3(-b0Side / 2 - 0.35, fH + 0.25, b0Side / 2), text: `แนวเฉือนทะลุ d/2 (b₀ = ${p.b0} ซม.)`, variant: 'red' },
        ...(x1Way < fW / 2
          ? [{ pos: new THREE.Vector3(x1Way, fH + 0.25, -fW * 0.35), text: `เฉือนทางเดียว (ระยะ d)`, variant: 'blue' }]
          : []),
      ]);

      stage.animateCb = (t) => {
        frustum.material.opacity = 0.38 + 0.14 * Math.sin(t * 3.0);
      };
    }
  }

  return {
    id: 'column-footing',
    badge: 'เสา & ฐานราก',
    tag: 'IV & VI · เสา/ฐานราก',
    pagesLabel: 'หน้า 21, 32',
    bookPage: 32,
    title: 'เสาโก่งเดาะ Euler & ฐานรากเฉือนทะลุ 3D',
    shortDesc: 'สลับดูพีระมิดเฉือนทะลุ 45° รอบเสา (b₀) และแอนิเมชันเสาโก่งเดาะตามค่า K ทั้ง 4 แบบ',
    camTarget: new THREE.Vector3(0, 1.6, 0),
    camDist: 9.2,
    legend: [
      { color: '#ef4444', label: 'โซนวิกฤตเฉือนทะลุ / เสาโก่งเดาะ' },
      { color: '#38bdf8', label: 'เฉือนทางเดียว (d) / เสาปกติ' },
      { color: '#facc15', label: 'ตะแกรงเหล็กฐานราก / เส้นรอบรูป b₀' },
    ],
    state,
    controls: [
      {
        type: 'segment',
        key: 'subMode',
        label: 'เลือกห้องทดลองย่อย',
        options: [
          { value: 'punching', label: 'ฐานรากเฉือนทะลุ 3D' },
          { value: 'buckling', label: 'เสาโก่งเดาะ Euler 3D' },
        ],
      },
      // Footing controls
      { type: 'range', key: 'footB', label: 'กว้างฐานราก B×B (โหมดฐานราก)', min: 1.4, max: 3.0, step: 0.2, unit: ' ม.' },
      { type: 'range', key: 'footD', label: 'ความลึกประสิทธิผล d (ฐานราก)', min: 25, max: 65, step: 5, unit: ' ซม.' },
      { type: 'range', key: 'Pu', label: 'แรงอัดประลัย Pu (ฐานราก)', min: 40, max: 240, step: 10, unit: ' ตัน' },
      // Buckling controls
      {
        type: 'segment',
        key: 'K',
        label: 'จุดยึดปลายเสา K (โหมดเสาโก่งเดาะ)',
        options: [
          { value: 1.0, label: 'Pin-Pin (1.0)' },
          { value: 0.5, label: 'Fix-Fix (0.5)' },
          { value: 0.7, label: 'Fix-Pin (0.7)' },
          { value: 2.0, label: 'อิสระ (2.0)' },
        ],
      },
      { type: 'range', key: 'axialP', label: 'แรงอัดแกนเสา P (โหมดโก่งเดาะ)', min: 50, max: 900, step: 25, unit: ' kN' },
    ],
    buildScene,
    getReadouts() {
      if (state.subMode === 'buckling') {
        const b = computeBuckling();
        return {
          tiles: [
            { label: 'แรงวิกฤตออยเลอร์ (Pcr)', value: `${b.Pcr.toFixed(0)} kN` },
            { label: 'อัตราส่วนชะลูด (KL/r)', value: `${b.slenderness.toFixed(1)}` },
            {
              label: 'สถานะเสถียรภาพเสา (P เทียบ Pcr)',
              value: b.buckled ? '⚠ เกิดการโก่งเดาะ (Buckled!)' : '✓ เสาปลอดภัยไม่โก่งเดาะ',
              sub: `อัตราส่วน P / Pcr = ${(b.ratio * 100).toFixed(0)}%`,
              wide: true,
              status: b.buckled ? 'warn' : 'ok',
            },
          ],
          extraTitle: 'สูตร Euler Buckling (หน้า 21)',
          extraHtml: `<div class="formula-note"><strong>Pcr = π²EI / (KL)²</strong><br/>ปลายยึดแน่นสองด้าน (K=0.5) รับแรงโก่งเดาะได้มากกว่าปลายหมุน (K=1.0) ถึง <strong>4 เท่า</strong> และมากกว่าปลายอิสระ (K=2.0) ถึง <strong>16 เท่า</strong>!</div>`,
        };
      }
      const p = computePunching();
      return {
        tiles: [
          { label: 'เส้นรอบรูปวิกฤต (b₀)', value: `${p.b0} ซม.` },
          { label: 'แรงดันดินประลัย (qu)', value: `${p.qu.toFixed(1)} ตัน/ม.²` },
          { label: 'แรงเฉือนทะลุจริง (Vu2)', value: `${p.Vu2.toFixed(1)} ตัน` },
          { label: 'กำลังต้านทาน (φVc2)', value: `${p.phiVc2.toFixed(1)} ตัน` },
          {
            label: 'ผลตรวจแรงเฉือนทะลุ (Punching Shear)',
            value: p.pass ? '✓ ผ่านเกณฑ์ (φVc2 ≥ Vu2)' : '⚠ ไม่ผ่าน — ต้องเพิ่มความหนา d!',
            wide: true,
            status: p.pass ? 'ok' : 'warn',
          },
        ],
        extraTitle: 'สูตรแรงเฉือนทะลุ วสท. (หน้า 32)',
        extraHtml: `<div class="formula-note"><strong>b₀ = 4(c + d)</strong> = ${p.b0} ซม. (คิดที่ระยะ d/2 รอบขอบเสา)<br/><strong>φVc2 = 0.85 × 1.06√fc′ × b₀ × d</strong> (fc′ = 240 ksc)</div>`,
      };
    },
  };
}

// =========================================================================
// LAB 5: 3D SOIL 3-PHASE BLOCK & EFFECTIVE STRESS LAB (pp. 34, 37)
// =========================================================================
export function createSoilLab() {
  const state = {
    w: 22,    // moisture content %
    S: 80,    // degree of saturation %
    Gs: 2.68, // specific gravity
    depth: 6, // total depth m for effective stress
    gwt: 2.0, // groundwater table depth m
  };

  function compute() {
    const wDec = state.w / 100;
    const sDec = state.S / 100;
    const e = (wDec * state.Gs) / sDec; // Se = wGs -> e = wGs/S
    const n = e / (1 + e);
    const gammaW = 9.81; // kN/m3
    const gamma = ((state.Gs + sDec * e) * gammaW) / (1 + e);
    const gammaD = (state.Gs * gammaW) / (1 + e);
    const gammaSat = ((state.Gs + e) * gammaW) / (1 + e);

    // Volume fractions (total V = 1 + e)
    const fracVs = 1 / (1 + e);
    const fracVw = (sDec * e) / (1 + e);
    const fracVa = ((1 - sDec) * e) / (1 + e);

    // Effective stress at depth z with GWT at zw
    const zAbove = Math.min(state.depth, state.gwt);
    const zBelow = Math.max(0, state.depth - state.gwt);
    const sigma = gamma * zAbove + gammaSat * zBelow;
    const u = gammaW * zBelow;
    const sigmaEff = sigma - u;
    return { e, n, gamma, gammaD, gammaSat, fracVs, fracVw, fracVa, sigma, u, sigmaEff };
  }

  function buildScene(stage) {
    stage.clearLab();
    const r = compute();
    const root = stage.labGroup;
    const colW = 2.5;
    const totalH = 4.6;

    const hS = Math.max(0.25, r.fracVs * totalH);
    const hW = Math.max(0.05, r.fracVw * totalH);
    const hA = Math.max(0.02, r.fracVa * totalH);

    // Outer glass container frame
    const glassGeo = new THREE.BoxGeometry(colW, totalH, colW);
    const glassEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(glassGeo),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    glassEdge.position.y = totalH / 2 + 0.05;
    root.add(glassEdge);

    // 1. Soil Solids Layer (Rich Earth Block + 3D Pebble Particles)
    const solidMesh = new THREE.Mesh(
      new THREE.BoxGeometry(colW * 0.97, hS, colW * 0.97),
      new THREE.MeshStandardMaterial({ color: 0x8b6b4a, roughness: 0.88 })
    );
    solidMesh.position.y = 0.05 + hS / 2;
    solidMesh.castShadow = true;
    root.add(solidMesh);

    // Add 3D embedded soil grains on outer perimeter for tactile 3D texture
    const grainMat1 = new THREE.MeshStandardMaterial({ color: 0xb69168, roughness: 0.85 });
    const grainMat2 = new THREE.MeshStandardMaterial({ color: 0x6b4e31, roughness: 0.9 });
    const grainGeo = new THREE.DodecahedronGeometry(0.16, 0);
    for (let i = 0; i < 36; i++) {
      const ang = (i / 36) * Math.PI * 6;
      const layerY = 0.2 + ((i % 9) / 9) * Math.max(0.1, hS - 0.3);
      const side = i % 4;
      let gx = 0, gz = 0;
      const spread = ((i * 37) % 100) / 100 - 0.5;
      if (side === 0) { gx = spread * (colW - 0.35); gz = colW / 2 - 0.03; }
      else if (side === 1) { gx = spread * (colW - 0.35); gz = -colW / 2 + 0.03; }
      else if (side === 2) { gx = colW / 2 - 0.03; gz = spread * (colW - 0.35); }
      else { gx = -colW / 2 + 0.03; gz = spread * (colW - 0.35); }
      const g = new THREE.Mesh(grainGeo, i % 2 === 0 ? grainMat1 : grainMat2);
      g.position.set(gx, layerY, gz);
      g.rotation.set(ang, ang * 0.7, 0);
      g.scale.set(1.1, 0.75, 0.95);
      root.add(g);
    }

    // 2. Water Phase Layer (Translucent Shimmering Blue)
    const waterMesh = new THREE.Mesh(
      new THREE.BoxGeometry(colW * 0.97, hW, colW * 0.97),
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.58,
        roughness: 0.15,
        metalness: 0.05,
      })
    );
    waterMesh.position.y = 0.05 + hS + hW / 2;
    root.add(waterMesh);

    // 3. Air Phase Layer (Translucent Light Glass + Floating Air Bubbles)
    const airGroup = new THREE.Group();
    if (hA > 0.05) {
      const airBox = new THREE.Mesh(
        new THREE.BoxGeometry(colW * 0.96, hA, colW * 0.96),
        new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.12, depthWrite: false })
      );
      airBox.position.y = 0.05 + hS + hW + hA / 2;
      root.add(airBox);

      const bubMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.65, roughness: 0.1 });
      const bubGeo = new THREE.SphereGeometry(0.11, 12, 12);
      for (let i = 0; i < 10; i++) {
        const b = new THREE.Mesh(bubGeo, bubMat);
        b.position.set(
          (((i * 53) % 100) / 100 - 0.5) * (colW * 0.7),
          0.05 + hS + hW + 0.12 + (((i * 29) % 100) / 100) * Math.max(0.05, hA - 0.22),
          (((i * 71) % 100) / 100 - 0.5) * (colW * 0.7)
        );
        b.userData.baseY = b.position.y;
        b.userData.phase = i * 0.8;
        airGroup.add(b);
      }
      root.add(airGroup);
    }

    // Labels
    const labels = [
      { pos: new THREE.Vector3(colW * 0.78, 0.05 + hS / 2, 0), text: `เม็ดดิน Vs (${(r.fracVs * 100).toFixed(0)}%)`, variant: 'gold' },
      { pos: new THREE.Vector3(colW * 0.78, 0.05 + hS + hW / 2, 0), text: `น้ำ Vw (${(r.fracVw * 100).toFixed(0)}%)`, variant: 'blue' },
    ];
    if (r.fracVa > 0.03) {
      labels.push({
        pos: new THREE.Vector3(colW * 0.78, 0.05 + hS + hW + hA / 2, 0),
        text: `อากาศ Va (${(r.fracVa * 100).toFixed(0)}%)`,
        variant: '',
      });
    }
    stage.setLabels(labels);

    stage.animateCb = (t) => {
      waterMesh.material.opacity = 0.54 + 0.07 * Math.sin(t * 2.4);
      for (const b of airGroup.children) {
        b.position.y = b.userData.baseY + Math.sin(t * 2.2 + b.userData.phase) * 0.04;
      }
    };
  }

  return {
    id: 'soil',
    badge: 'ปฐพีกลศาสตร์',
    tag: 'VII · ปฐพี',
    pagesLabel: 'หน้า 34, 37',
    bookPage: 34,
    title: 'มวลดิน 3 เฟส & แรงประสิทธิผล 3D',
    shortDesc: 'ปรับ w, S, Gs และระดับน้ำใต้ดิน ดูสัดส่วนอากาศ–น้ำ–เม็ดดินขยับสดพร้อมคำนวณ e, n, γ, σ′',
    camTarget: new THREE.Vector3(0, 2.2, 0),
    camDist: 8.6,
    legend: [
      { color: '#e2e8f0', label: 'อากาศ (Va · Wa=0)' },
      { color: '#0ea5e9', label: 'น้ำในช่องว่าง (Vw)' },
      { color: '#8b6b4a', label: 'เม็ดดินแข็ง (Vs · Gs)' },
    ],
    state,
    controls: [
      { type: 'range', key: 'w', label: 'ความชื้นดิน (w)', min: 5, max: 50, step: 1, unit: '%' },
      { type: 'range', key: 'S', label: 'ระดับความอิ่มตัว (S)', min: 25, max: 100, step: 5, unit: '%' },
      { type: 'range', key: 'Gs', label: 'ความถ่วงจำเพาะเม็ดดิน (Gs)', min: 2.55, max: 2.80, step: 0.01, unit: '' },
      { type: 'range', key: 'depth', label: 'ความลึกที่พิจารณา (z)', min: 2, max: 12, step: 0.5, unit: ' ม.' },
      { type: 'range', key: 'gwt', label: 'ระดับน้ำใต้ดินจากผิวดิน (zw)', min: 0, max: 10, step: 0.5, unit: ' ม.' },
    ],
    buildScene,
    getReadouts() {
      const r = compute();
      return {
        tiles: [
          { label: 'อัตราส่วนช่องว่าง (e)', value: r.e.toFixed(3), sub: `ความพรุน n = ${(r.n * 100).toFixed(1)}%` },
          { label: 'หน่วยน้ำหนักรวม (γ)', value: `${r.gamma.toFixed(2)} kN/ม.³`, sub: `แห้ง γd = ${r.gammaD.toFixed(2)}` },
          { label: 'หน่วยแรงรวม (σ)', value: `${r.sigma.toFixed(1)} kPa` },
          { label: 'แรงดันน้ำโพรงดิน (u)', value: `${r.u.toFixed(1)} kPa` },
          {
            label: `หน่วยแรงประสิทธิผล (σ′ = σ − u) ที่ลึก ${state.depth} ม.`,
            value: `${r.sigmaEff.toFixed(1)} kPa`,
            sub: state.gwt < state.depth ? 'ใต้ระดับน้ำใต้ดิน แรงลอยตัวช่วยลด σ′ ลง' : 'อยู่เหนือระดับน้ำใต้ดิน (u = 0)',
            wide: true,
            status: 'ok',
          },
        ],
        extraTitle: 'สูตรทองคำปฐพี (หน้า 34 & 37)',
        extraHtml: `<div class="formula-note"><strong>S·e = w·Gs</strong> &rarr; e = (${(state.w / 100).toFixed(2)} × ${state.Gs}) / ${(state.S / 100).toFixed(2)} = <strong>${r.e.toFixed(3)}</strong><br/><strong>σ′ = σ − u</strong> (เมื่อระดับน้ำสูงขึ้น u เพิ่ม &rarr; σ′ ลดลง ทำให้กำลังเฉือนดินลด!)</div>`,
      };
    },
  };
}

// =========================================================================
// LAB 6: 3D BUILDING FRAME LOAD PATH & SEISMIC BIM EXPLORER (pp. 25, 92, 106)
// =========================================================================
export function createBuildingLab() {
  const state = {
    loadMode: 'seismic', // 'gravity' | 'seismic'
    seismicIntensity: 60,
    showSlabs: true,
    showBeams: true,
    showCols: true,
    showFootings: true,
  };

  function buildScene(stage) {
    stage.clearLab();
    const root = stage.labGroup;
    const bays = [-2.2, 0, 2.2];
    const storyH = 1.65;
    const stories = 3;

    const storyGroups = [];
    const hingeMeshes = [];
    const gravityArrows = [];

    const footMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.75 });
    const colMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4, metalness: 0.15 });
    const beamMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.45 });
    const slabMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      transparent: true,
      opacity: 0.28,
      roughness: 0.5,
      depthWrite: false,
    });
    const hingeMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 0.85,
      roughness: 0.3,
    });

    // 1. Spread Footings at Ground Level
    if (state.showFootings) {
      const fGeo = new THREE.BoxGeometry(0.85, 0.28, 0.85);
      for (const x of bays) {
        for (const z of bays) {
          const f = new THREE.Mesh(fGeo, footMat);
          f.position.set(x, 0.14, z);
          f.receiveShadow = true;
          root.add(f);
        }
      }
    }

    // 2. Build 3 Stories (Columns, Beams, Slabs, Plastic Hinges)
    for (let s = 0; s < stories; s++) {
      const sg = new THREE.Group();
      const yBot = 0.28 + s * storyH;
      const yTop = yBot + storyH;

      // Columns
      if (state.showCols) {
        const cGeo = new THREE.BoxGeometry(0.26, storyH, 0.26);
        for (const x of bays) {
          for (const z of bays) {
            const c = new THREE.Mesh(cGeo, colMat);
            c.position.set(x, yBot + storyH / 2, z);
            c.castShadow = true;
            sg.add(c);
          }
        }
      }

      // Beams along X and Z
      if (state.showBeams) {
        const bGeoX = new THREE.BoxGeometry(4.4, 0.24, 0.18);
        const bGeoZ = new THREE.BoxGeometry(0.18, 0.24, 4.4);
        for (const z of bays) {
          const bx = new THREE.Mesh(bGeoX, beamMat);
          bx.position.set(0, yTop - 0.12, z);
          bx.castShadow = true;
          sg.add(bx);
        }
        for (const x of bays) {
          const bz = new THREE.Mesh(bGeoZ, beamMat);
          bz.position.set(x, yTop - 0.12, 0);
          bz.castShadow = true;
          sg.add(bz);
        }

        // Plastic Hinge Zones at beam ends (Strong Column - Weak Beam, p. 92!)
        if (state.loadMode === 'seismic') {
          const hGeo = new THREE.SphereGeometry(0.16, 12, 12);
          for (const z of bays) {
            for (const xEnd of [-1.85, -0.35, 0.35, 1.85]) {
              const h = new THREE.Mesh(hGeo, hingeMat);
              h.position.set(xEnd, yTop - 0.12, z);
              sg.add(h);
              hingeMeshes.push(h);
            }
          }
        }
      }

      // Slabs
      if (state.showSlabs) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(4.65, 0.08, 4.65), slabMat);
        slab.position.set(0, yTop + 0.04, 0);
        sg.add(slab);
      }

      storyGroups.push(sg);
      root.add(sg);
    }

    // 3. Load Arrows
    if (state.loadMode === 'gravity') {
      for (const x of [-1.1, 1.1]) {
        for (const z of [-1.1, 1.1]) {
          const a = createForceArrow3D(0.95, 0x10b981, 0.06);
          a.position.set(x, 0.28 + stories * storyH + 0.2, z);
          root.add(a);
          gravityArrows.push(a);
        }
      }
    } else {
      // Lateral Seismic Base Shear Arrows pushing left -> right at each floor
      for (let s = 0; s < stories; s++) {
        const y = 0.28 + (s + 1) * storyH;
        const len = 0.7 + (s + 1) * 0.32;
        const a = createForceArrow3D(len, 0xf97316, 0.065);
        a.rotation.z = Math.PI / 2; // point +X
        a.position.set(-2.55, y, 0);
        root.add(a);
      }
    }

    stage.setLabels(
      state.loadMode === 'seismic'
        ? [
            { pos: new THREE.Vector3(-3.6, 0.28 + 3 * storyH, 0), text: 'แรงเฉือนแผ่นดินไหว (F₃ มากสุดชั้นบน)', variant: 'gold' },
            { pos: new THREE.Vector3(2.4, 0.28 + 2 * storyH, 2.2), text: 'จุดหมุนพลาสติกที่ปลายคาน (เสาแข็งกว่าคาน)', variant: 'red' },
          ]
        : [
            { pos: new THREE.Vector3(0, 0.28 + 3 * storyH + 1.35, 0), text: 'ถ่ายน้ำหนัก: พื้น → คาน → เสา → ฐานราก', variant: 'green' },
          ]
    );

    stage.animateCb = (t) => {
      if (state.loadMode === 'seismic') {
        const amp = (state.seismicIntensity / 100) * 0.26;
        const wave = Math.sin(t * 3.0);
        storyGroups.forEach((sg, idx) => {
          sg.position.x = wave * amp * (idx + 1);
        });
        hingeMeshes.forEach((h) => {
          const s = 0.9 + 0.22 * Math.abs(wave);
          h.scale.setScalar(s);
        });
      } else {
        gravityArrows.forEach((a, i) => {
          a.position.y = 0.28 + stories * storyH + 0.22 + Math.sin(t * 3 + i) * 0.06;
        });
      }
    };
  }

  return {
    id: 'building',
    badge: 'อาคาร & BIM 3D',
    tag: 'V, VI & BIM',
    pagesLabel: 'หน้า 25, 92, 106',
    bookPage: 92,
    title: 'โครงอาคาร คสล. 3 ชั้น & แรงแผ่นดินไหว 3D',
    shortDesc: 'เปิด–ปิดชั้นองค์ประกอบแบบ BIM และจำลองการโยกจากแผ่นดินไหว (Strong Column–Weak Beam)',
    camTarget: new THREE.Vector3(0, 2.5, 0),
    camDist: 12.2,
    legend: [
      { color: '#38bdf8', label: 'เสา คสล. (Strong Column)' },
      { color: '#60a5fa', label: 'คาน คสล. (Weak Beam)' },
      { color: '#f97316', label: 'จุดหมุนพลาสติก / แรงแผ่นดินไหว' },
    ],
    state,
    controls: [
      {
        type: 'segment',
        key: 'loadMode',
        label: 'รูปแบบแรงกระทำ',
        options: [
          { value: 'seismic', label: 'แรงแผ่นดินไหว (Seismic)' },
          { value: 'gravity', label: 'น้ำหนักแนวดิ่ง (DL+LL)' },
        ],
      },
      { type: 'range', key: 'seismicIntensity', label: 'ความรุนแรงการโยก (Drift)', min: 15, max: 100, step: 5, unit: '%' },
      { type: 'toggle', key: 'showSlabs', label: 'ชั้น BIM: พื้นคอนกรีต (Slabs)' },
      { type: 'toggle', key: 'showBeams', label: 'ชั้น BIM: คาน (Beams)' },
      { type: 'toggle', key: 'showCols', label: 'ชั้น BIM: เสา (Columns)' },
      { type: 'toggle', key: 'showFootings', label: 'ชั้น BIM: ฐานราก (Footings)' },
    ],
    buildScene,
    getReadouts() {
      const driftRatio = ((state.seismicIntensity / 100) * 0.018).toFixed(3);
      return {
        tiles: [
          { label: 'หลักต้านแผ่นดินไหว (มยผ.)', value: 'ΣMnc ≥ 1.2 ΣMnb', sub: 'เสาต้องแข็งกว่าคานเสมอ' },
          { label: 'ระยะโยกชั้น (Drift)', value: `${(Number(driftRatio) * 100).toFixed(2)}%`, sub: 'เกณฑ์อาคารทั่วไป ≤ 2.0%' },
          {
            label: 'Load Path (เส้นทางถ่ายแรง)',
            value: state.loadMode === 'seismic' ? 'แรงเฉือนชั้นบน → ปลายคาน → เสา → ฐานราก' : 'พื้น (LL/DL) → คาน → เสา → ฐานราก → ดิน',
            wide: true,
            status: 'ok',
          },
        ],
        extraTitle: 'หลักการเสริมเหล็กเหนียว (มยผ. 1301/1302)',
        extraHtml: `<div class="formula-note">ต้องบังคับให้เกิดจุดหมุนพลาสติกที่ <strong>ปลายคานก่อนเสา</strong> (วงกลมสีส้ม) เพื่อให้อาคารสลายพลังงานได้โดยไม่พังถล่มแบบ Pancake! ระยะห่างเหล็กปลอกในเขต 2h ต้อง ≤ d/4 และงอขอ <strong>135°</strong></div>`,
      };
    },
  };
}
