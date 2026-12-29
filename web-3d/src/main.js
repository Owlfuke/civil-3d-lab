import './styles/book-pages.css';
import './styles/app.css';

import { ThreeStage } from './labs/three-stage.js';
import { createBeamLab, createRcBeamLab, createTrussLab } from './labs/labs-structural.js';
import { createColumnFootingLab, createSoilLab, createBuildingLab } from './labs/labs-geotech-bim.js';
import { BookReader } from './components/book-reader.js';
import { CbtExamSimulator } from './components/cbt-exam.js';
import { initUnitConverterDialog } from './components/unit-converter.js';

// 1. Initialize 3D Stage & All 6 Engineering Labs
const stage = new ThreeStage(
  document.getElementById('three-container'),
  document.getElementById('three-canvas'),
  document.getElementById('three-labels')
);

const labs = [
  createBeamLab(),
  createRcBeamLab(),
  createTrussLab(),
  createColumnFootingLab(),
  createSoilLab(),
  createBuildingLab(),
];

let activeLab = labs[0];

const labListEl = document.getElementById('lab-list');
const labBadgeEl = document.getElementById('lab-badge');
const labTitleEl = document.getElementById('lab-title');
const labControlsEl = document.getElementById('lab-controls');
const labReadoutsEl = document.getElementById('lab-readouts');
const labExtraTitleEl = document.getElementById('lab-extra-title');
const labExtraContentEl = document.getElementById('lab-extra-content');
const legendEl = document.getElementById('three-legend');

function renderLabSidebar() {
  labListEl.innerHTML = labs
    .map(
      (lab) => `
      <button type="button" class="lab-card-btn ${lab.id === activeLab.id ? 'active' : ''}" data-lab-id="${lab.id}">
        <div class="lab-card-top">
          <span class="lab-card-tag">${lab.tag}</span>
          <span class="lab-card-pages">${lab.pagesLabel}</span>
        </div>
        <div class="lab-card-title">${lab.title}</div>
        <div class="lab-card-desc">${lab.shortDesc}</div>
      </button>
    `
    )
    .join('');

  labListEl.querySelectorAll('.lab-card-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectLab(btn.dataset.labId));
  });
}

function renderLabReadouts() {
  const data = activeLab.getReadouts();
  labReadoutsEl.innerHTML = data.tiles
    .map(
      (t) => `
      <div class="readout-tile ${t.wide ? 'wide' : ''} ${t.status || ''}">
        <span class="readout-label">${t.label}</span>
        <div class="readout-value">${t.value}</div>
        ${t.sub ? `<div class="readout-sub">${t.sub}</div>` : ''}
      </div>
    `
    )
    .join('');
  labExtraTitleEl.textContent = data.extraTitle;
  labExtraContentEl.innerHTML = data.extraHtml;
}

function renderLabControls() {
  labControlsEl.innerHTML = '';
  for (const ctrl of activeLab.controls) {
    const row = document.createElement('div');
    row.className = 'ctrl-row';

    if (ctrl.type === 'range') {
      const val = activeLab.state[ctrl.key];
      row.innerHTML = `
        <div class="ctrl-label-line">
          <span>${ctrl.label}</span>
          <span class="ctrl-val" data-val-for="${ctrl.key}">${val}${ctrl.unit || ''}</span>
        </div>
        <input type="range" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${val}" />
      `;
      const input = row.querySelector('input');
      const valSpan = row.querySelector('.ctrl-val');
      input.addEventListener('input', () => {
        const num = parseFloat(input.value);
        activeLab.state[ctrl.key] = num;
        valSpan.textContent = `${num}${ctrl.unit || ''}`;
        activeLab.buildScene(stage);
        renderLabReadouts();
      });
    } else if (ctrl.type === 'segment') {
      row.innerHTML = `
        <div class="ctrl-label-line"><span>${ctrl.label}</span></div>
        <div class="ctrl-seg-group">
          ${ctrl.options
            .map(
              (o) =>
                `<button type="button" class="ctrl-seg-btn ${String(activeLab.state[ctrl.key]) === String(o.value) ? 'active' : ''}" data-seg="${o.value}">${o.label}</button>`
            )
            .join('')}
        </div>
      `;
      row.querySelectorAll('.ctrl-seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const raw = btn.dataset.seg;
          const parsed = Number.isNaN(Number(raw)) ? raw : Number(raw);
          activeLab.state[ctrl.key] = parsed;
          row.querySelectorAll('.ctrl-seg-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          activeLab.buildScene(stage);
          renderLabReadouts();
        });
      });
    } else if (ctrl.type === 'toggle') {
      const checked = Boolean(activeLab.state[ctrl.key]);
      row.innerHTML = `
        <label class="ctrl-toggle">
          <span>${ctrl.label}</span>
          <input type="checkbox" ${checked ? 'checked' : ''} />
        </label>
      `;
      const cb = row.querySelector('input');
      cb.addEventListener('change', () => {
        activeLab.state[ctrl.key] = cb.checked;
        activeLab.buildScene(stage);
        renderLabReadouts();
      });
    }
    labControlsEl.appendChild(row);
  }
}

function selectLab(labId, resetCam = true) {
  const found = labs.find((l) => l.id === labId) || labs[0];
  activeLab = found;
  labBadgeEl.textContent = found.badge;
  labTitleEl.textContent = found.title;
  legendEl.innerHTML = found.legend
    .map(
      (item) => `<span class="legend-item"><span class="legend-swatch" style="background:${item.color};"></span>${item.label}</span>`
    )
    .join('');

  renderLabSidebar();
  renderLabControls();
  found.buildScene(stage);
  renderLabReadouts();
  const inspector = document.querySelector('.lab-inspector');
  if (inspector) inspector.scrollTop = 0;
  if (resetCam) {
    stage.setCameraPreset('iso', found.camTarget, found.camDist);
  }
  history.replaceState(null, '', `#lab/${found.id}`);
}

// Camera Preset Buttons
document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    stage.setCameraPreset(btn.dataset.cam, activeLab.camTarget, activeLab.camDist);
  });
});

// 2. Initialize Book Reader & CBT Simulator & Unit Converter
const progressPillEl = document.getElementById('read-progress-pill');

const reader = new BookReader({
  onJumpToLab: (labId) => {
    switchMode('lab');
    selectLab(labId);
  },
  onProgressChange: (pct) => {
    progressPillEl.textContent = `${pct}%`;
  },
});

const exam = new CbtExamSimulator(document.getElementById('exam-root'), {
  onJumpToBook: (pageNum) => {
    switchMode('book');
    reader.openPage(pageNum);
  },
  onJumpToLab: (labId) => {
    switchMode('lab');
    selectLab(labId);
  },
});

initUnitConverterDialog();

// Jump from active 3D lab directly to its matching book page
document.getElementById('btn-lab-to-book').addEventListener('click', () => {
  switchMode('book');
  reader.openPage(activeLab.bookPage);
});

// 3. Global Mode Switching
function switchMode(mode) {
  document.querySelectorAll('.mode-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.mode === mode);
  });
  document.querySelectorAll('.view-panel').forEach((p) => p.classList.remove('active'));
  document.getElementById(`view-${mode}`).classList.add('active');

  if (mode === 'lab') {
    setTimeout(() => stage.resize(), 40);
    history.replaceState(null, '', `#lab/${activeLab.id}`);
  } else if (mode === 'book') {
    history.replaceState(null, '', `#book/${reader.currentPage}`);
  } else if (mode === 'exam') {
    exam.startTimer();
    history.replaceState(null, '', '#exam');
  }
}

document.querySelectorAll('.mode-tab').forEach((tab) => {
  tab.addEventListener('click', () => switchMode(tab.dataset.mode));
});

document.getElementById('btn-home').addEventListener('click', () => {
  switchMode('lab');
});

// 4. Boot from URL Hash or Default Lab
function bootFromHash() {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('book/')) {
    const p = Number(hash.split('/')[1]) || 1;
    selectLab('beam');
    switchMode('book');
    reader.openPage(p);
  } else if (hash === 'exam') {
    selectLab('beam');
    switchMode('exam');
  } else if (hash.startsWith('lab/')) {
    const id = hash.split('/')[1];
    selectLab(id);
    switchMode('lab');
  } else {
    selectLab('beam');
    reader.openPage(1);
    switchMode('lab');
  }
}

bootFromHash();
