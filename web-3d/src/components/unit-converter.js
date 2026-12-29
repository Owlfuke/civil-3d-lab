// Native <dialog> Quick Civil Engineering Unit Converter (Modern Web Guidance compliant)

export function initUnitConverterDialog() {
  const dialog = document.getElementById('converter-dialog');
  const body = document.getElementById('converter-body');
  const openBtn = document.getElementById('btn-open-converter');

  body.innerHTML = `
    <div class="conv-group">
      <h2>1. แรงและน้ำหนัก (Force)</h2>
      <div class="conv-inputs">
        <div class="conv-field">
          <label for="f-kn">kN (กิโลนิวตัน)</label>
          <input id="f-kn" type="number" step="any" value="9.81" autofocus />
        </div>
        <div class="conv-field">
          <label for="f-ton">ตัน (tonf)</label>
          <input id="f-ton" type="number" step="any" value="1.00" />
        </div>
        <div class="conv-field">
          <label for="f-kg">กก. (kgf)</label>
          <input id="f-kg" type="number" step="any" value="1000" />
        </div>
      </div>
    </div>

    <div class="conv-group">
      <h2>2. หน่วยแรง / กำลังวัสดุ (Stress & Pressure)</h2>
      <div class="conv-inputs">
        <div class="conv-field">
          <label for="s-ksc">ksc (กก./ซม.²)</label>
          <input id="s-ksc" type="number" step="any" value="240" />
        </div>
        <div class="conv-field">
          <label for="s-mpa">MPa (N/มม.²)</label>
          <input id="s-mpa" type="number" step="any" value="23.54" />
        </div>
        <div class="conv-field">
          <label for="s-kpa">kPa (kN/ม.²)</label>
          <input id="s-kpa" type="number" step="any" value="23536" />
        </div>
      </div>
    </div>

    <div class="conv-group">
      <h2>3. โมเมนต์ดัด (Bending Moment)</h2>
      <div class="conv-inputs">
        <div class="conv-field">
          <label for="m-knm">kN·ม.</label>
          <input id="m-knm" type="number" step="any" value="49.05" />
        </div>
        <div class="conv-field">
          <label for="m-tm">ตัน·ม.</label>
          <input id="m-tm" type="number" step="any" value="5.00" />
        </div>
        <div class="conv-field">
          <label for="m-kgcm">กก.·ซม.</label>
          <input id="m-kgcm" type="number" step="any" value="500000" />
        </div>
      </div>
    </div>

    <div class="formula-note" style="margin-top:0;">
      <strong>ค่าคงที่ออกสอบบ่อย:</strong> g = 9.81 ม./วินาที² · γน้ำ = 9.81 kN/ม.³ (1 ตัน/ม.³) · γคอนกรีต = 2,400 กก./ม.³ · γเหล็ก = 7,850 กก./ม.³ · Es = 2.04×10⁶ ksc (200 GPa)
    </div>
  `;

  const bindSync = (pairs) => {
    pairs.forEach(([id, toBase, fromBase]) => {
      const el = document.getElementById(id);
      el.addEventListener('input', () => {
        const v = parseFloat(el.value);
        if (Number.isNaN(v)) return;
        const base = toBase(v);
        pairs.forEach(([otherId, , otherFrom]) => {
          if (otherId !== id) {
            document.getElementById(otherId).value = Number(otherFrom(base).toFixed(4));
          }
        });
      });
    });
  };

  // Force base = kN
  bindSync([
    ['f-kn', (v) => v, (b) => b],
    ['f-ton', (v) => v * 9.80665, (b) => b / 9.80665],
    ['f-kg', (v) => (v * 9.80665) / 1000, (b) => (b * 1000) / 9.80665],
  ]);

  // Stress base = MPa
  bindSync([
    ['s-mpa', (v) => v, (b) => b],
    ['s-ksc', (v) => v * 0.0980665, (b) => b / 0.0980665],
    ['s-kpa', (v) => v / 1000, (b) => b * 1000],
  ]);

  // Moment base = kN-m
  bindSync([
    ['m-knm', (v) => v, (b) => b],
    ['m-tm', (v) => v * 9.80665, (b) => b / 9.80665],
    ['m-kgcm', (v) => (v * 9.80665) / 100000, (b) => (b * 100000) / 9.80665],
  ]);

  openBtn.addEventListener('click', () => dialog.showModal());

  // Reset returnValue on close (Modern Web Guidance)
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  // Progressive fallback for closedby="any" on browsers without closedBy support (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }
}
