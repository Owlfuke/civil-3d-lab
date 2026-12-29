import { PAGE_INDEX } from '../data/book-index.js';

const STORAGE_KEY = 'kw_yotha_read_pages_v1';

export class BookReader {
  constructor({ onJumpToLab, onProgressChange }) {
    this.onJumpToLab = onJumpToLab;
    this.onProgressChange = onProgressChange;

    this.searchEl = document.getElementById('book-search');
    this.tocEl = document.getElementById('book-toc-list');
    this.pageHostEl = document.getElementById('book-page-host');
    this.scalerEl = document.getElementById('book-sheet-scaler');
    this.viewportEl = document.getElementById('book-viewport');
    this.pageNumEl = document.getElementById('current-page-num');
    this.progressFillEl = document.getElementById('book-progress-fill');
    this.progressTextEl = document.getElementById('book-progress-text');
    this.btnMarkRead = document.getElementById('btn-mark-read');
    this.btnToLab = document.getElementById('btn-book-to-lab');
    this.zoomLabelEl = document.getElementById('zoom-label');

    this.currentPage = 1;
    this.zoom = 0.84;
    this.cache = new Map();
    this.readSet = this._loadReadSet();

    this._bindEvents();
    this.renderToc('');
    this._updateProgressUI();
  }

  _loadReadSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  _saveReadSet() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...this.readSet]));
    } catch {
      // ignore storage quota errors
    }
    this._updateProgressUI();
  }

  _updateProgressUI() {
    const count = [...this.readSet].filter((p) => p >= 1 && p <= 106).length;
    const pct = Math.round((count / 106) * 100);
    this.progressFillEl.style.width = `${pct}%`;
    this.progressTextEl.textContent = `อ่านแล้ว ${count} / 106 หน้า (${pct}%)`;
    if (this.onProgressChange) this.onProgressChange(pct);
  }

  _bindEvents() {
    this.searchEl.addEventListener('input', () => {
      this.renderToc(this.searchEl.value.trim().toLowerCase());
    });

    document.getElementById('btn-prev-page').addEventListener('click', () => {
      if (this.currentPage > 0) this.openPage(this.currentPage - 1);
    });

    document.getElementById('btn-next-page').addEventListener('click', () => {
      if (this.currentPage < 106) this.openPage(this.currentPage + 1);
    });

    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      this.setZoom(Math.min(1.3, +(this.zoom + 0.1).toFixed(2)));
    });

    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      this.setZoom(Math.max(0.5, +(this.zoom - 0.1).toFixed(2)));
    });

    this.btnMarkRead.addEventListener('click', () => {
      if (this.readSet.has(this.currentPage)) {
        this.readSet.delete(this.currentPage);
      } else {
        this.readSet.add(this.currentPage);
      }
      this._saveReadSet();
      this._updateReadButton();
      this.renderToc(this.searchEl.value.trim().toLowerCase());
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      this.readSet.clear();
      this._saveReadSet();
      this._updateReadButton();
      this.renderToc(this.searchEl.value.trim().toLowerCase());
    });

    this.btnToLab.addEventListener('click', () => {
      const meta = PAGE_INDEX[this.currentPage];
      if (meta && meta.labId && this.onJumpToLab) {
        this.onJumpToLab(meta.labId);
      }
    });

    window.addEventListener('keydown', (e) => {
      const bookView = document.getElementById('view-book');
      if (!bookView.classList.contains('active')) return;
      if (document.activeElement === this.searchEl) return;
      if (e.key === 'ArrowRight' && this.currentPage < 106) this.openPage(this.currentPage + 1);
      if (e.key === 'ArrowLeft' && this.currentPage > 0) this.openPage(this.currentPage - 1);
    });
  }

  setZoom(val) {
    this.zoom = val;
    this.zoomLabelEl.textContent = `${Math.round(val * 100)}%`;
    this.scalerEl.style.transform = `scale(${val})`;
    // Keep scroll area neat for scaled A4 (794x1123 px)
    this.scalerEl.style.width = '794px';
    this.scalerEl.style.height = `${Math.round(1123 * val)}px`;
  }

  renderToc(query) {
    const filtered = PAGE_INDEX.filter((item) => {
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.section.toLowerCase().includes(query) ||
        item.badge.toLowerCase().includes(query) ||
        String(item.page) === query
      );
    });

    this.tocEl.innerHTML = filtered
      .map((item) => {
        const active = item.page === this.currentPage ? 'active' : '';
        const isRead = this.readSet.has(item.page);
        return `
          <button type="button" class="toc-item-btn ${active}" data-page="${item.page}">
            <span class="toc-item-left">
              ${isRead ? '<span class="toc-read-check">✓</span>' : ''}
              <span class="toc-item-title">${item.title}</span>
            </span>
            <span style="display:flex;align-items:center;gap:5px;">
              ${item.labId ? '<span class="toc-3d-dot">3D</span>' : ''}
              <span class="toc-pnum">${item.page === 0 ? 'ปก' : item.page}</span>
            </span>
          </button>
        `;
      })
      .join('');

    for (const btn of this.tocEl.querySelectorAll('.toc-item-btn')) {
      btn.addEventListener('click', () => {
        this.openPage(Number(btn.dataset.page));
      });
    }
  }

  _updateReadButton() {
    const isRead = this.readSet.has(this.currentPage);
    this.btnMarkRead.textContent = isRead ? '✓ อ่านหน้านี้แล้ว' : '○ ติ๊กว่าอ่านแล้ว';
    this.btnMarkRead.style.borderColor = isRead ? '#10b981' : '';
    this.btnMarkRead.style.color = isRead ? '#6ee7b7' : '';
  }

  async openPage(pageNum) {
    const p = Math.max(0, Math.min(106, Number(pageNum) || 0));
    this.currentPage = p;
    this.pageNumEl.textContent = p === 0 ? 'ปก' : String(p);

    const meta = PAGE_INDEX[p];
    if (meta && meta.labId) {
      this.btnToLab.hidden = false;
    } else {
      this.btnToLab.hidden = true;
    }

    this._updateReadButton();
    this.renderToc(this.searchEl.value.trim().toLowerCase());

    // Fetch page HTML fragment (cached)
    let html = this.cache.get(p);
    if (!html) {
      const fname = `./pages/p${String(p).padStart(3, '0')}.html`;
      this.pageHostEl.innerHTML = `<div style="padding:40px;color:#cbd5e1;text-align:center;">กำลังโหลดหน้า ${p}...</div>`;
      const resp = await fetch(fname);
      html = await resp.text();
      this.cache.set(p, html);
    }
    this.pageHostEl.innerHTML = html;
    this.setZoom(this.zoom);
    this.viewportEl.scrollTop = 0;
    if (document.getElementById('view-book').classList.contains('active')) {
      history.replaceState(null, '', `#book/${p}`);
    }

    // Auto-scroll active item in TOC sidebar
    const activeBtn = this.tocEl.querySelector('.toc-item-btn.active');
    if (activeBtn) activeBtn.scrollIntoView({ block: 'nearest' });
  }
}
