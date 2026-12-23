import './styles/main.css';
import { sound } from './audio/soundEngine.js';
import { SparkleFx } from './engine/sparkleFx.js';
import {
  COLORS,
  PATTERN_DEFS,
  STICKERS,
  TOOLS,
  getPatternPreviewUrl,
  getStickerPreviewCanvas
} from './engine/assets.js';
import { RegionEngine, CANVAS_W, CANVAS_H } from './engine/regionEngine.js';
import { BrushEngine } from './engine/brushEngine.js';
import { CATEGORIES, BUILTIN_PAGES } from './pages/index.js';
import {
  saveProgress,
  getProgress,
  getAllProgress,
  deleteProgress,
  saveArtwork,
  getAllArtwork,
  deleteArtwork,
  getAllCustomPages
} from './storage/artStorage.js';
import { ParentStudio } from './parent/parentStudio.js';
import { compositeArtworkDataUrl, saveDataUrlToDevice } from './utils/exportImage.js';

// App state
let currentCategory = 'all';
let currentPage = null;
let customPages = [];
let progressMap = new Map();
let activeLightboxArt = null;
let isDirty = false;
let pageClearedClean = false;
let autoSaveTimer = null;
let toastTimer = null;

// DOM references
const galleryView = document.getElementById('gallery-view');
const studioView = document.getElementById('studio-view');
const galleryTitle = document.getElementById('gallery-title');
const pageGrid = document.getElementById('page-grid');
const categoryTabs = document.getElementById('category-tabs');
const myArtBadge = document.getElementById('my-art-badge');

const soundToggleBtn = document.getElementById('btn-sound-toggle');
const soundOnIcon = document.getElementById('sound-on-icon');
const soundOffIcon = document.getElementById('sound-off-icon');

const paintCanvas = document.getElementById('paint-canvas');
const lineCanvas = document.getElementById('line-canvas');
const fxCanvas = document.getElementById('fx-canvas');
const cameraFlash = document.getElementById('camera-flash');
const canvasToast = document.getElementById('canvas-toast');

const btnBack = document.getElementById('btn-back');
const btnClear = document.getElementById('btn-clear');
const btnSave = document.getElementById('btn-save');
const btnUndo = document.getElementById('btn-undo');
const btnStayLines = document.getElementById('btn-stay-lines');
const btnPalmReject = document.getElementById('btn-palm-reject');
const btnSizeCycle = document.getElementById('btn-size-cycle');
const sizeCurve = document.getElementById('size-curve');
const sizeLabel = document.getElementById('size-label');
const bucketModePill = document.getElementById('bucket-mode-pill');
const bucketColorsBtn = document.getElementById('bucket-colors-btn');
const bucketPatternsBtn = document.getElementById('bucket-patterns-btn');
const swatchList = document.getElementById('swatch-list');
const toolColumn = document.getElementById('tool-column');

const savedArtModal = document.getElementById('saved-art-modal');
const savedArtGrid = document.getElementById('saved-art-grid');
const lightbox = document.getElementById('artwork-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');

// Engines
const fx = new SparkleFx(fxCanvas);
const regionEngine = new RegionEngine();
const brushEngine = new BrushEngine(
  paintCanvas,
  regionEngine,
  fx,
  ({ canUndo, dirty }) => {
    btnUndo.disabled = !canUndo;
    if (dirty) {
      isDirty = true;
      pageClearedClean = false;
      scheduleAutoSave();
    }
  },
  () => {
    showToast('Pen-Only Mode ON — tap ✋ for fingers!');
    btnPalmReject.classList.add('hint-pulse');
    setTimeout(() => btnPalmReject.classList.remove('hint-pulse'), 1400);
  }
);

const parentStudio = new ParentStudio(async () => {
  await refreshData();
  renderGallery();
});

// Cache tiny SVG blob/data URLs so gallery renders fast and cleanly offline
function svgToDataUrl(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function showToast(msg) {
  clearTimeout(toastTimer);
  canvasToast.textContent = msg;
  canvasToast.classList.add('show');
  toastTimer = setTimeout(() => canvasToast.classList.remove('show'), 2100);
}

function updateSoundUi() {
  const on = sound.isEnabled();
  soundToggleBtn.setAttribute('aria-pressed', String(on));
  soundToggleBtn.classList.toggle('muted', !on);
  soundOnIcon.classList.toggle('hidden', !on);
  soundOffIcon.classList.toggle('hidden', on);
}

function updatePalmUi() {
  const isPenOnly = brushEngine.getPalmMode() === 'pen-only';
  btnPalmReject.classList.toggle('active', isPenOnly);
  btnPalmReject.setAttribute('aria-pressed', String(isPenOnly));
  btnPalmReject.title = isPenOnly
    ? 'Pen-Only Mode ON (Tap for Pen + Finger)'
    : 'Smart Palm Rejection ON (Tap for Pen-Only)';
}

function updateSizeUi() {
  const widths = [4, 9, 16];
  const labels = ['S', 'M', 'L'];
  sizeCurve.setAttribute('stroke-width', String(widths[brushEngine.sizeIndex]));
  sizeLabel.textContent = labels[brushEngine.sizeIndex];
}

function allPages() {
  const customEntries = customPages.map((cp) => ({
    id: cp.id,
    category: cp.category || 'custom',
    title: cp.title,
    dataUrl: cp.lineArtDataUrl,
    isCustom: true
  }));
  return [...customEntries, ...BUILTIN_PAGES];
}

async function refreshData() {
  const [cp, prog, art] = await Promise.all([
    getAllCustomPages(),
    getAllProgress(),
    getAllArtwork()
  ]);
  customPages = cp;
  progressMap = new Map(prog.map((p) => [p.pageId, p]));
  if (art.length > 0) {
    myArtBadge.textContent = String(art.length);
    myArtBadge.classList.remove('hidden');
  } else {
    myArtBadge.classList.add('hidden');
  }
}

function renderCategories() {
  categoryTabs.innerHTML = '';
  for (const cat of CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = `cat-${cat.id}`;
    btn.className = `cat-medallion ${cat.id === currentCategory ? 'active' : ''}`;
    btn.setAttribute('aria-label', cat.title);
    btn.innerHTML = `
      <span class="cat-circle" style="background:${cat.bg}">${cat.icon}</span>
      <span class="cat-name">${cat.label}</span>
    `;
    btn.addEventListener('click', () => {
      sound.unlock();
      sound.playSparkleSelect();
      currentCategory = cat.id;
      document.querySelectorAll('.cat-medallion').forEach((el) => {
        el.classList.toggle('active', el === btn);
      });
      renderGallery();
      document.querySelector('.gallery-shelf').scrollLeft = 0;
    });
    categoryTabs.appendChild(btn);
  }
}

function renderGallery() {
  const cat = CATEGORIES.find((c) => c.id === currentCategory) || CATEGORIES[0];
  galleryTitle.textContent = cat.title;

  const list = allPages().filter((p) => {
    if (currentCategory === 'all') return true;
    if (currentCategory === 'custom') return p.category === 'custom' || p.isCustom;
    return p.category === currentCategory;
  });

  pageGrid.innerHTML = '';
  for (const page of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'page-card';
    btn.dataset.pageId = page.id;
    btn.setAttribute('role', 'listitem');
    btn.setAttribute('aria-label', page.title);

    const wrap = document.createElement('div');
    wrap.className = 'page-card-img-wrap';
    const img = document.createElement('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = page.title;

    const saved = progressMap.get(page.id);
    img.src = saved?.dataUrl || page.dataUrl || svgToDataUrl(page.svg);
    wrap.appendChild(img);

    const label = document.createElement('div');
    label.className = 'page-card-label';
    label.textContent = page.title;

    btn.append(wrap, label);
    if (page.detailed) {
      const detailBadge = document.createElement('span');
      detailBadge.className = 'page-card-detailed';
      detailBadge.textContent = '★ Detailed';
      btn.appendChild(detailBadge);
    }
    if (saved?.dataUrl) {
      const starBadge = document.createElement('span');
      starBadge.className = 'page-card-badge';
      starBadge.textContent = '★';
      btn.appendChild(starBadge);
    }

    btn.addEventListener('click', () => openPage(page));
    pageGrid.appendChild(btn);
  }
}

function isBottomDockLayout() {
  return window.innerWidth / Math.max(1, window.innerHeight) <= 1.2;
}

function renderTools() {
  toolColumn.innerHTML = '';
  for (const t of TOOLS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = `tool-${t.id}`;
    btn.className = `tool-btn ${t.id === brushEngine.tool ? 'active' : ''}`;
    btn.setAttribute('aria-label', t.label);
    btn.title = t.label;
    btn.innerHTML = t.svg;
    btn.addEventListener('click', () => {
      sound.unlock();
      const prevTool = brushEngine.tool;
      brushEngine.tool = t.id;
      if (t.id === 'roller' && prevTool !== 'roller') {
        brushEngine.paintMode = 'pattern';
      }
      document.querySelectorAll('.tool-btn').forEach((el) => el.classList.toggle('active', el === btn));
      sound.playSparkleSelect();
      const rect = btn.getBoundingClientRect();
      // Gentle visual twinkle on selection
      renderSwatches();
      if (rect.width > 0) {
        if (isBottomDockLayout()) {
          fx.burst(((rect.left + rect.width / 2) / Math.max(1, window.innerWidth)) * CANVAS_W, CANVAS_H - 42, null, 8);
        } else {
          fx.burst(CANVAS_W - 60, ((rect.top + rect.height / 2) / Math.max(1, window.innerHeight)) * CANVAS_H, null, 8);
        }
      }
    });
    toolColumn.appendChild(btn);
  }
}

function renderSwatches() {
  const tool = brushEngine.tool;
  const supportsPatterns = tool !== 'stamp' && tool !== 'eraser';
  bucketModePill.classList.toggle('hidden', !supportsPatterns);
  bucketColorsBtn.classList.toggle('active', brushEngine.paintMode === 'color');
  bucketColorsBtn.setAttribute('aria-pressed', String(brushEngine.paintMode === 'color'));
  bucketPatternsBtn.classList.toggle('active', brushEngine.paintMode === 'pattern');
  bucketPatternsBtn.setAttribute('aria-pressed', String(brushEngine.paintMode === 'pattern'));

  swatchList.innerHTML = '';

  const showPatterns = supportsPatterns && brushEngine.paintMode === 'pattern';

  if (showPatterns) {
    PATTERN_DEFS.forEach((pat, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn ${brushEngine.patternId === pat.id ? 'selected' : ''}`;
      btn.dataset.patternId = pat.id;
      btn.title = pat.name;
      btn.setAttribute('aria-label', pat.name);
      btn.style.backgroundImage = `url(${getPatternPreviewUrl(pat.id)})`;
      btn.addEventListener('click', () => {
        brushEngine.patternId = pat.id;
        sound.playSparkleSelect();
        swatchList.querySelectorAll('.swatch-btn').forEach((el) => el.classList.toggle('selected', el === btn));
        if (isBottomDockLayout()) {
          const r = btn.getBoundingClientRect();
          const bx = r.width > 0 ? ((r.left + r.width / 2) / Math.max(1, window.innerWidth)) * CANVAS_W : CANVAS_W * 0.5;
          fx.burst(bx, CANVAS_H - 42, pat.previewColor, 10);
        } else {
          fx.burst(CANVAS_W - 40, Math.min(CANVAS_H - 60, 120 + (idx % 6) * 100), pat.previewColor, 10);
        }
      });
      swatchList.appendChild(btn);
    });
    swatchList.querySelector('.selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    return;
  }

  if (tool === 'stamp') {
    STICKERS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn swatch-sticker ${brushEngine.stickerId === st.id ? 'selected' : ''}`;
      btn.title = st.name;
      btn.setAttribute('aria-label', st.name);
      btn.appendChild(getStickerPreviewCanvas(st.id, 64));
      btn.addEventListener('click', () => {
        brushEngine.stickerId = st.id;
        sound.playStampPop();
        swatchList.querySelectorAll('.swatch-btn').forEach((el) => el.classList.toggle('selected', el === btn));
      });
      swatchList.appendChild(btn);
    });
    return;
  }

  if (tool === 'eraser') {
    const sizes = [
      { idx: 0, px: 16, name: 'Small Eraser' },
      { idx: 1, px: 26, name: 'Medium Eraser' },
      { idx: 2, px: 38, name: 'Big Eraser' }
    ];
    sizes.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn ${brushEngine.sizeIndex === s.idx ? 'selected' : ''}`;
      btn.title = s.name;
      btn.setAttribute('aria-label', s.name);
      const dot = document.createElement('span');
      dot.className = 'swatch-eraser-dot';
      dot.style.width = `${s.px}px`;
      dot.style.height = `${s.px}px`;
      btn.appendChild(dot);
      btn.addEventListener('click', () => {
        brushEngine.sizeIndex = s.idx;
        updateSizeUi();
        sound.playSizeTick(s.idx);
        swatchList.querySelectorAll('.swatch-btn').forEach((el) => el.classList.toggle('selected', el === btn));
      });
      swatchList.appendChild(btn);
    });
    return;
  }

  // Standard 31 Colors (Rainbow + 4 Glitter + 26 Solids)
  COLORS.forEach((col, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const extra = col.type === 'rainbow' ? 'swatch-rainbow' : col.type === 'glitter' ? 'swatch-glitter' : '';
    btn.className = `swatch-btn ${extra} ${brushEngine.color.id === col.id ? 'selected' : ''}`;
    btn.title = col.name;
    btn.setAttribute('aria-label', col.name);
    if (col.type !== 'rainbow') {
      btn.style.backgroundColor = col.hex;
    }
    btn.addEventListener('click', () => {
      brushEngine.color = col;
      if (col.type === 'solid') {
        sound.playColorChime(idx);
      } else {
        sound.playSparkleSelect();
      }
      swatchList.querySelectorAll('.swatch-btn').forEach((el) => el.classList.toggle('selected', el === btn));
    });
    swatchList.appendChild(btn);
  });
}

async function openPage(page) {
  sound.unlock();
  sound.playPageOpen();
  currentPage = page;
  isDirty = false;
  pageClearedClean = false;
  clearTimeout(autoSaveTimer);

  galleryView.classList.remove('active');
  studioView.classList.add('active');
  brushEngine.resetWhite();
  fx.clear();

  const source = page.svg || page.dataUrl;
  await regionEngine.loadPageLineArt(source, lineCanvas);

  // Restore saved coloring progress for this page if any
  const saved = await getProgress(page.id);
  if (saved?.dataUrl) {
    await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const pctx = paintCanvas.getContext('2d');
        pctx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
        resolve();
      };
      img.onerror = resolve;
      img.src = saved.dataUrl;
    });
  }

  btnUndo.disabled = true;
  fx.burst(CANVAS_W * 0.5, CANVAS_H * 0.48, null, 18);
}

function scheduleAutoSave() {
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    if (currentPage && isDirty) {
      saveCurrentProgress();
    }
  }, 1200);
}

async function saveCurrentProgress() {
  clearTimeout(autoSaveTimer);
  if (!currentPage) return;
  try {
    if (pageClearedClean) {
      await deleteProgress(currentPage.id);
      progressMap.delete(currentPage.id);
      isDirty = false;
      return;
    }
    if (!isDirty) return;
    const dataUrl = compositeArtworkDataUrl(paintCanvas, lineCanvas);
    await saveProgress(currentPage.id, dataUrl);
    progressMap.set(currentPage.id, { pageId: currentPage.id, dataUrl, updatedAt: Date.now() });
    isDirty = false;
  } catch {
    // ignore storage quota errors
  }
}

async function closeStudio() {
  sound.unlock();
  sound.playToggle(false);
  await saveCurrentProgress();
  currentPage = null;
  pageClearedClean = false;
  brushEngine.releaseMemory();
  regionEngine.release();
  fx.clear();

  studioView.classList.remove('active');
  galleryView.classList.add('active');
  await refreshData();
  renderGallery();
}

async function saveArtworkSnapshot() {
  if (!currentPage) return;
  sound.playCameraSave();
  cameraFlash.classList.add('flash');
  setTimeout(() => cameraFlash.classList.remove('flash'), 70);
  fx.confettiShower();

  const dataUrl = compositeArtworkDataUrl(paintCanvas, lineCanvas);
  pageClearedClean = false;
  await saveProgress(currentPage.id, dataUrl);
  isDirty = false;
  await saveArtwork({
    pageId: currentPage.id,
    title: currentPage.title,
    dataUrl
  });
  const exported = saveDataUrlToDevice(dataUrl, currentPage.title);
  await refreshData();
  showToast(exported.method === 'android' ? 'Saved to My Art & Photos!' : 'Saved to My Art!');
}

async function openSavedArtModal() {
  sound.unlock();
  sound.playSparkleSelect();
  const items = await getAllArtwork();
  savedArtGrid.innerHTML = '';

  if (items.length === 0) {
    savedArtGrid.innerHTML = `<div class="saved-art-empty">No saved pictures yet!<br/>Tap the green Camera button while coloring to save your masterpieces!</div>`;
  } else {
    for (const item of items) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'saved-card';
      const img = document.createElement('img');
      img.src = item.dataUrl;
      img.alt = item.title;
      const meta = document.createElement('div');
      meta.className = 'saved-card-meta';
      meta.textContent = item.title;
      card.append(img, meta);
      card.addEventListener('click', () => {
        activeLightboxArt = item;
        lightboxImg.src = item.dataUrl;
        lightboxTitle.textContent = item.title;
        lightbox.classList.remove('hidden');
      });
      savedArtGrid.appendChild(card);
    }
  }
  savedArtModal.classList.remove('hidden');
}

// Called by Android MainActivity OnBackPressedCallback so back gesture never kicks her out mid-drawing
window.handleAndroidBack = () => {
  if (!lightbox.classList.contains('hidden')) {
    lightbox.classList.add('hidden');
    return true;
  }
  if (!savedArtModal.classList.contains('hidden')) {
    savedArtModal.classList.add('hidden');
    return true;
  }
  if (parentStudio.isOpen()) {
    parentStudio.closeAll();
    return true;
  }
  if (currentPage) {
    closeStudio();
    return true;
  }
  return false;
};

function bindEvents() {
  // Unlock Web Audio on very first interaction (required by Android WebView)
  window.addEventListener('pointerdown', () => sound.unlock(), { once: true });

  soundToggleBtn.addEventListener('click', () => {
    sound.setEnabled(!sound.isEnabled());
    updateSoundUi();
  });

  document.getElementById('btn-for-parents').addEventListener('click', () => {
    sound.unlock();
    parentStudio.openGate();
  });

  document.getElementById('btn-my-art').addEventListener('click', () => openSavedArtModal());
  document.getElementById('btn-close-saved').addEventListener('click', () => savedArtModal.classList.add('hidden'));
  document.getElementById('btn-close-lightbox').addEventListener('click', () => lightbox.classList.add('hidden'));

  document.getElementById('btn-lightbox-download').addEventListener('click', () => {
    if (!activeLightboxArt) return;
    const res = saveDataUrlToDevice(activeLightboxArt.dataUrl, activeLightboxArt.title);
    sound.playSparkleSelect();
    showToast(res.method === 'android' ? 'Saved to Photos!' : 'Downloaded!');
  });

  document.getElementById('btn-lightbox-delete').addEventListener('click', async () => {
    if (!activeLightboxArt) return;
    await deleteArtwork(activeLightboxArt.id);
    activeLightboxArt = null;
    lightbox.classList.add('hidden');
    await refreshData();
    await openSavedArtModal();
  });

  // Studio left rail
  btnBack.addEventListener('click', () => closeStudio());
  btnClear.addEventListener('click', () => {
    brushEngine.clearPage();
    pageClearedClean = true;
    scheduleAutoSave();
    showToast('Tap Undo to bring it back!');
  });
  btnSave.addEventListener('click', () => saveArtworkSnapshot());
  btnUndo.addEventListener('click', () => brushEngine.undo());
  btnStayLines.addEventListener('click', () => {
    brushEngine.stayInLines = !brushEngine.stayInLines;
    btnStayLines.classList.toggle('active', brushEngine.stayInLines);
    btnStayLines.setAttribute('aria-pressed', String(brushEngine.stayInLines));
    sound.playToggle(brushEngine.stayInLines);
    showToast(brushEngine.stayInLines ? 'Magic Lines: Stay Inside ON!' : 'Freehand Mode ON!');
    if (brushEngine.stayInLines) {
      if (isBottomDockLayout()) {
        fx.burst(CANVAS_W * 0.8, 52, '#FFD600', 18);
      } else {
        fx.burst(110, CANVAS_H * 0.72, '#FFD600', 18);
      }
    }
  });

  btnPalmReject.addEventListener('click', () => {
    const next = brushEngine.getPalmMode() === 'pen-only' ? 'smart' : 'pen-only';
    brushEngine.setPalmMode(next);
    const isPenOnly = next === 'pen-only';
    updatePalmUi();
    sound.playToggle(isPenOnly);
    showToast(isPenOnly ? 'Pen-Only Mode ON! Rest your hand freely ✋' : 'Smart Palm Rejection ON (Pen + Finger)');
    if (isPenOnly) {
      if (isBottomDockLayout()) {
        fx.burst(CANVAS_W * 0.88, 52, '#34D399', 16);
      } else {
        fx.burst(110, CANVAS_H * 0.82, '#34D399', 16);
      }
    }
  });

  // Right tray size cycle & bucket toggle
  btnSizeCycle.addEventListener('click', () => {
    brushEngine.sizeIndex = (brushEngine.sizeIndex + 1) % 3;
    updateSizeUi();
    sound.playSizeTick(brushEngine.sizeIndex);
    if (brushEngine.tool === 'eraser') renderSwatches();
  });

  bucketColorsBtn.addEventListener('click', () => {
    brushEngine.paintMode = 'color';
    sound.playColorChime(2);
    renderSwatches();
  });
  bucketPatternsBtn.addEventListener('click', () => {
    brushEngine.paintMode = 'pattern';
    sound.playSparkleSelect();
    renderSwatches();
  });

  // Auto-save progress if app goes to background on tablet
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      brushEngine.resetPointers();
      if (currentPage) saveCurrentProgress();
    }
  });
}

async function init() {
  updateSoundUi();
  updatePalmUi();
  updateSizeUi();
  renderCategories();
  renderTools();
  renderSwatches();
  bindEvents();
  await refreshData();
  renderGallery();

  // Register offline PWA service worker only in production web builds (avoid caching Vite dev modules)
  if ('serviceWorker' in navigator) {
    if (import.meta.env.PROD && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    } else if (!import.meta.env.PROD) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((r) => r.unregister());
      }).catch(() => {});
    }
  }
}

init();
