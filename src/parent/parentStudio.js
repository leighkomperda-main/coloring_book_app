// Parent Gate + 4-tab Parent Studio:
// 1. Photo / Import (Board Book / Color Photo edges, Paper Sketch, B&W, Rotate, Crop/Pan/Zoom, Fill Screen, Peek)
// 2. Magic Ideas (Offline prompt + chip auto-draw SVG composer with Remix)
// 3. Draw a Page (Black-ink template sketchpad)
// 4. My Pages (Manage/delete custom pages)

import { CANVAS_W, CANVAS_H } from '../engine/regionEngine.js';
import { PalmGuard } from '../engine/palmGuard.js';
import {
  normalizeImageFile,
  renderTransformedSource,
  convertImageToColoringPage
} from './imageConverter.js';
import {
  HERO_CHIPS,
  BACKDROP_CHIPS,
  EXTRA_CHIPS,
  parseIdeaPrompt,
  generateIdeaSvg
} from './ideaGenerator.js';
import {
  AI_PROVIDERS,
  GEMINI_MODELS,
  loadAiSettings,
  saveAiSettings,
  clearAiKeys,
  isAiConfigured,
  generateAiColoringPage,
  cleanAiRasterToColoringPage
} from './aiGenerator.js';
import { saveCustomPage, getAllCustomPages, deleteCustomPage } from '../storage/artStorage.js';
import { sound } from '../audio/soundEngine.js';

const AI_PRESETS = [
  { label: 'Dragon Baking Cupcakes', prompt: 'a baby dragon wearing a chef hat baking cupcakes in a cozy castle kitchen', category: 'princess-treats' },
  { label: 'Corgi Astronaut on Saturn', prompt: 'a happy corgi astronaut riding a scooter on Saturn rings surrounded by friendly planets and stars', category: 'animals' },
  { label: 'Mermaid Kitty Submarine', prompt: 'a mermaid kitty piloting a bubble submarine past glowing coral castles and seahorses', category: 'dollhouse' },
  { label: 'Fairy Treehouse Tea Party', prompt: 'two tiny fairies having a teapot tea party on a mossy oak treehouse balcony with fireflies', category: 'princess-treats' },
  { label: 'Ballerina Unicorn on Ice', prompt: 'a ballerina unicorn wearing a tutu ice skating on a frozen forest pond under twinkling lanterns', category: 'unicorns' },
  { label: 'Pirate Dino Island', prompt: 'a friendly baby dinosaur pirate captain finding a treasure chest on a tropical waterfall island', category: 'animals' },
  { label: 'Cozy Owl Library', prompt: 'a wise little owl wearing glasses reading a giant storybook in a spiral-staircase tree library', category: 'animals' },
  { label: 'Butterfly Candy Castle', prompt: 'giant patterned butterflies flying around a lollipop and gingerbread candy castle with a frosting moat', category: 'ocean' }
];
AI_PRESETS[7].category = 'princess-treats';

const CATEGORY_LABELS = {
  custom: 'My Pages',
  unicorns: 'Unicorns',
  dollhouse: 'Dollhouse',
  ocean: 'Ocean',
  animals: 'Animals',
  'princess-treats': 'Treats'
};

export class ParentStudio {
  constructor(onPagesChanged) {
    this.onPagesChanged = onPagesChanged;

    // Gate elements
    this.gateModal = document.getElementById('parent-gate-modal');
    this.gateQuestion = document.getElementById('gate-question');
    this.gateAnswer = document.getElementById('gate-answer');
    this.gateError = document.getElementById('gate-error');
    this.holdBtn = document.getElementById('btn-gate-hold');
    this.holdProgress = document.getElementById('hold-progress');
    this.expectedSum = 13;
    this.holdTimer = null;
    this.holdStart = 0;

    // Studio modal
    this.studioModal = document.getElementById('parent-studio-modal');

    // Tab 1: Photo / Import elements & state
    this.importFileInput = document.getElementById('import-file-input');
    this.importCameraInput = document.getElementById('import-camera-input');
    this.modeColorBtn = document.getElementById('mode-color');
    this.modeSketchBtn = document.getElementById('mode-sketch');
    this.modeBwBtn = document.getElementById('mode-bw');
    this.zoomSlider = document.getElementById('import-zoom');
    this.zoomVal = document.getElementById('import-zoom-val');
    this.thresholdSlider = document.getElementById('import-threshold');
    this.thresholdVal = document.getElementById('import-threshold-val');
    this.thickenCheck = document.getElementById('import-thicken');
    this.importTitle = document.getElementById('import-title');
    this.importCategory = document.getElementById('import-category');
    this.saveImportBtn = document.getElementById('btn-save-import');
    this.previewCanvas = document.getElementById('import-preview-canvas');
    this.previewHint = document.getElementById('import-empty-hint');
    this.dragHint = document.getElementById('import-drag-hint');

    this.rotateLeftBtn = document.getElementById('btn-rotate-left');
    this.rotateRightBtn = document.getElementById('btn-rotate-right');
    this.fitCoverBtn = document.getElementById('btn-fit-cover');
    this.fitContainBtn = document.getElementById('btn-fit-contain');
    this.peekBtn = document.getElementById('btn-peek-original');
    this.resetCropBtn = document.getElementById('btn-reset-crop');

    this.srcCanvas = null;
    this.importMode = 'color-photo';
    this.rotation = 0;
    this.fitMode = 'cover';
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
    this.peekOriginal = false;
    this.isPanning = false;
    this.panStartClientX = 0;
    this.panStartClientY = 0;
    this.panStartX = 0;
    this.panStartY = 0;
    this.convertedDataUrl = null;
    this.convertDebounce = null;

    // Tab 2: Magic Ideas (AI Freeform + Offline Mix-and-Match) elements & state
    this.ideaPrompt = document.getElementById('idea-prompt');
    this.ideaDrawBtn = document.getElementById('btn-idea-draw');
    this.ideaRemixBtn = document.getElementById('btn-idea-remix');
    this.aiSetupToggle = document.getElementById('btn-ai-setup-toggle');
    this.aiStatusBadge = document.getElementById('ai-status-badge');
    this.ideaAiStatus = document.getElementById('idea-ai-status');
    this.aiSetupDrawer = document.getElementById('ai-setup-drawer');
    this.aiProviderChips = document.getElementById('ai-provider-chips');
    this.aiProviderTip = document.getElementById('ai-provider-tip');
    this.aiCfAccount = document.getElementById('ai-cf-account');
    this.aiCfToken = document.getElementById('ai-cf-token');
    this.aiGeminiKey = document.getElementById('ai-gemini-key');
    this.aiGeminiModel = document.getElementById('ai-gemini-model');
    this.aiPollKey = document.getElementById('ai-poll-key');
    this.aiPollModel = document.getElementById('ai-poll-model');
    this.aiOpenAiUrl = document.getElementById('ai-openai-url');
    this.aiOpenAiKey = document.getElementById('ai-openai-key');
    this.aiOpenAiModel = document.getElementById('ai-openai-model');
    this.aiSaveBtn = document.getElementById('btn-ai-save');
    this.aiClearBtn = document.getElementById('btn-ai-clear');

    this.ideaPresetsWrap = document.getElementById('idea-presets');
    this.ideaHeroWrap = document.getElementById('idea-hero-chips');
    this.ideaBackdropWrap = document.getElementById('idea-backdrop-chips');
    this.ideaExtraWrap = document.getElementById('idea-extra-chips');
    this.ideaOfflineBuildBtn = document.getElementById('btn-idea-offline-build');
    this.ideaSimpleBtn = document.getElementById('idea-detail-simple');
    this.ideaStorybookBtn = document.getElementById('idea-detail-storybook');
    this.ideaDetailedBtn = document.getElementById('idea-detail-detailed');
    this.ideaTitle = document.getElementById('idea-title');
    this.ideaCategory = document.getElementById('idea-category');
    this.ideaPreviewImg = document.getElementById('idea-preview-img');
    this.ideaLoadingOverlay = document.getElementById('idea-loading-overlay');
    this.ideaLoadingText = document.getElementById('idea-loading-text');
    this.ideaCancelBtn = document.getElementById('btn-idea-cancel');
    this.ideaCleanupBar = document.getElementById('idea-cleanup-bar');
    this.ideaCleanBwBtn = document.getElementById('idea-clean-bw');
    this.ideaCleanColorBtn = document.getElementById('idea-clean-color');
    this.ideaCleanDarkness = document.getElementById('idea-clean-darkness');
    this.ideaCleanVal = document.getElementById('idea-clean-val');
    this.ideaCleanThicken = document.getElementById('idea-clean-thicken');
    this.ideaPeekRawBtn = document.getElementById('idea-peek-raw');
    this.saveIdeaBtn = document.getElementById('btn-save-idea');

    this.aiSettings = loadAiSettings();
    this.aiDraftProvider = this.aiSettings.provider;
    this.aiAbort = null;
    this.ideaCleanDebounce = null;

    this.ideaState = {
      hero: 'princess',
      companion: 'unicorn',
      backdrop: 'castle',
      extras: ['rainbow', 'butterflies'],
      detail: 'storybook',
      seed: 1,
      svg: '',
      rawAiDataUrl: null,
      cleanedDataUrl: null,
      cleanMode: 'bw-page',
      peekRaw: false
    };

    // Tab 3: Sketchpad elements
    this.drawCanvas = document.getElementById('parent-draw-canvas');
    this.drawCtx = this.drawCanvas.getContext('2d', { willReadFrequently: true });
    this.drawTitle = document.getElementById('pdraw-title');
    this.drawCategory = document.getElementById('pdraw-category');
    this.drawTool = 'pen';
    this.drawUndoStack = [];
    this.drawPalmGuard = new PalmGuard('smart');
    this.isDrawing = false;
    this.drawPointerId = null;
    this.drawPointerType = null;
    this.drawStartTime = 0;
    this.drawUndoPushed = false;
    this.lastPt = null;

    // Tab 4: Manage
    this.customList = document.getElementById('custom-pages-list');

    this._resetSketchpad();
    this._renderAiSetupControls();
    this._renderIdeaControls();
    this._refreshIdeaPreview(true);
    this._bindEvents();
  }

  isOpen() {
    return !this.studioModal.classList.contains('hidden') || !this.gateModal.classList.contains('hidden');
  }

  closeAll() {
    this._cancelHold();
    this.gateModal.classList.add('hidden');
    this.studioModal.classList.add('hidden');
  }

  openGate() {
    const a = 4 + Math.floor(Math.random() * 6);
    const b = 5 + Math.floor(Math.random() * 5);
    this.expectedSum = a + b;
    this.gateQuestion.textContent = `${a} + ${b} = ?`;
    this.gateAnswer.value = '';
    this.gateError.classList.add('hidden');
    this._cancelHold();
    this.gateModal.classList.remove('hidden');
  }

  openStudio() {
    this.gateModal.classList.add('hidden');
    this.studioModal.classList.remove('hidden');
    this._renderManageList();
  }

  _setImportControlsEnabled(enabled) {
    this.saveImportBtn.disabled = !enabled;
    this.rotateLeftBtn.disabled = !enabled;
    this.rotateRightBtn.disabled = !enabled;
    this.fitCoverBtn.disabled = !enabled;
    this.fitContainBtn.disabled = !enabled;
    this.peekBtn.disabled = !enabled;
    this.resetCropBtn.disabled = !enabled;
    this.dragHint.classList.toggle('hidden', !enabled);
  }

  _bindEvents() {
    document.getElementById('btn-close-gate').addEventListener('click', () => {
      this._cancelHold();
      this.gateModal.classList.add('hidden');
    });
    document.getElementById('btn-gate-submit').addEventListener('click', () => this._checkGateMath());
    this.gateAnswer.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this._checkGateMath();
    });

    this.holdBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this._startHold();
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((evt) => {
      this.holdBtn.addEventListener(evt, () => this._cancelHold());
    });

    document.getElementById('btn-close-parent').addEventListener('click', () => {
      this.studioModal.classList.add('hidden');
    });

    // Studio tabs
    this.studioModal.querySelectorAll('.studio-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        this.studioModal.querySelectorAll('.studio-tab').forEach((t) => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        this.studioModal.querySelectorAll('.studio-tab-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.id === `tab-${target}`);
        });
        if (target === 'manage') this._renderManageList();
      });
    });

    // ---------- Tab 1: Photo / Import ----------
    const applyLoadedCanvas = (canvas, defaultTitle, fromCamera, isSvg) => {
      this.srcCanvas = canvas;
      this.rotation = 0;
      this.fitMode = 'cover';
      this.zoom = 1;
      this.panX = 0;
      this.panY = 0;
      this.peekOriginal = false;
      this.zoomSlider.value = '100';
      this.zoomVal.textContent = '100%';
      this.fitCoverBtn.classList.add('active');
      this.fitContainBtn.classList.remove('active');
      this.peekBtn.classList.remove('active');

      // Default to Board Book / Color Photo mode for camera snaps or non-SVG uploads
      if (fromCamera || !isSvg) {
        this._setMode('color-photo');
      } else {
        this._setMode('bw-page');
      }

      this.previewHint.classList.add('hidden');
      this._setImportControlsEnabled(true);
      if (!this.importTitle.value.trim()) {
        this.importTitle.value = defaultTitle.slice(0, 32);
      }
      this._updatePreviewNow();
    };

    const loadImageDataUrl = (dataUrl, defaultTitle = 'Photo Drawing', fromCamera = true) => {
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || img.width || CANVAS_W;
        const h = img.naturalHeight || img.height || CANVAS_H;
        const maxDim = 1600;
        const sc = Math.min(1, maxDim / Math.max(w, h, 1));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * sc));
        c.height = Math.max(1, Math.round(h * sc));
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        applyLoadedCanvas(c, defaultTitle, fromCamera, false);
      };
      img.onerror = () => {
        this.previewHint.textContent = 'Could not read that photo. Try again!';
        this.previewHint.classList.remove('hidden');
      };
      img.src = dataUrl;
    };

    const handleFile = async (e, fromCamera) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        const canvas = await normalizeImageFile(file);
        const niceName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
        applyLoadedCanvas(
          canvas,
          fromCamera ? 'Photo Drawing' : (niceName || 'Imported Drawing'),
          fromCamera,
          String(file.type).includes('svg')
        );
      } catch {
        this.previewHint.textContent = 'Could not read that image. Try another photo!';
        this.previewHint.classList.remove('hidden');
      }
    };

    const snapBtn = document.getElementById('btn-snap-photo');
    let bypassingNativeCamera = false;
    if (snapBtn) {
      snapBtn.addEventListener('click', (e) => {
        if (bypassingNativeCamera) return;
        if (window.AndroidCamera && typeof window.AndroidCamera.takePhoto === 'function') {
          e.preventDefault();
          window.AndroidCamera.takePhoto();
        }
      });
    }
    window.__onAndroidPhotoCaptured = (dataUrl) => loadImageDataUrl(dataUrl, 'Photo Drawing', true);
    window.__onAndroidPhotoError = () => {
      bypassingNativeCamera = true;
      try {
        this.importCameraInput.click();
      } finally {
        bypassingNativeCamera = false;
      }
    };

    this.importFileInput.addEventListener('change', (e) => handleFile(e, false));
    this.importCameraInput.addEventListener('change', (e) => handleFile(e, true));

    this.modeColorBtn.addEventListener('click', () => {
      this._setMode('color-photo');
      this._updatePreviewNow();
    });
    this.modeSketchBtn.addEventListener('click', () => {
      this._setMode('paper-sketch');
      this._updatePreviewNow();
    });
    this.modeBwBtn.addEventListener('click', () => {
      this._setMode('bw-page');
      this._updatePreviewNow();
    });

    this.rotateLeftBtn.addEventListener('click', () => {
      this.rotation = (this.rotation + 270) % 360;
      this.panX = 0;
      this.panY = 0;
      this._updatePreviewNow();
    });
    this.rotateRightBtn.addEventListener('click', () => {
      this.rotation = (this.rotation + 90) % 360;
      this.panX = 0;
      this.panY = 0;
      this._updatePreviewNow();
    });
    this.fitCoverBtn.addEventListener('click', () => {
      this.fitMode = 'cover';
      this.panX = 0;
      this.panY = 0;
      this.fitCoverBtn.classList.add('active');
      this.fitContainBtn.classList.remove('active');
      this._updatePreviewNow();
    });
    this.fitContainBtn.addEventListener('click', () => {
      this.fitMode = 'contain';
      this.panX = 0;
      this.panY = 0;
      this.fitContainBtn.classList.add('active');
      this.fitCoverBtn.classList.remove('active');
      this._updatePreviewNow();
    });
    this.peekBtn.addEventListener('click', () => {
      this.peekOriginal = !this.peekOriginal;
      this.peekBtn.classList.toggle('active', this.peekOriginal);
      if (this.peekOriginal) {
        this._drawOriginalWithGrid();
      } else {
        this._updatePreviewNow();
      }
    });
    this.resetCropBtn.addEventListener('click', () => {
      this.rotation = 0;
      this.fitMode = 'cover';
      this.zoom = 1;
      this.panX = 0;
      this.panY = 0;
      this.peekOriginal = false;
      this.zoomSlider.value = '100';
      this.zoomVal.textContent = '100%';
      this.fitCoverBtn.classList.add('active');
      this.fitContainBtn.classList.remove('active');
      this.peekBtn.classList.remove('active');
      this._updatePreviewNow();
    });

    this.zoomSlider.addEventListener('input', () => {
      this.zoom = Number(this.zoomSlider.value) / 100;
      this.zoomVal.textContent = `${this.zoomSlider.value}%`;
      if (this.srcCanvas) {
        this._drawOriginalWithGrid();
        this._scheduleConvert();
      }
    });
    this.thresholdSlider.addEventListener('input', () => {
      this.thresholdVal.textContent = this.thresholdSlider.value;
      this._scheduleConvert();
    });
    this.thickenCheck.addEventListener('change', () => this._updatePreviewNow());

    // Drag directly on preview canvas to pan & frame the crop at 60fps
    this.previewCanvas.addEventListener('pointerdown', (e) => {
      if (!this.srcCanvas) return;
      e.preventDefault();
      this.previewCanvas.setPointerCapture?.(e.pointerId);
      this.isPanning = true;
      this.panStartClientX = e.clientX;
      this.panStartClientY = e.clientY;
      this.panStartX = this.panX;
      this.panStartY = this.panY;
      this._drawOriginalWithGrid();
    });
    this.previewCanvas.addEventListener('pointermove', (e) => {
      if (!this.isPanning || !this.srcCanvas) return;
      e.preventDefault();
      const rect = this.previewCanvas.getBoundingClientRect();
      const scaleX = CANVAS_W / Math.max(1, rect.width);
      const scaleY = CANVAS_H / Math.max(1, rect.height);
      this.panX = this.panStartX + (e.clientX - this.panStartClientX) * scaleX;
      this.panY = this.panStartY + (e.clientY - this.panStartClientY) * scaleY;
      const { clampedPanX, clampedPanY } = this._drawOriginalWithGrid();
      this.panX = clampedPanX;
      this.panY = clampedPanY;
    });
    const endPan = () => {
      if (!this.isPanning) return;
      this.isPanning = false;
      if (!this.peekOriginal) {
        this._updatePreviewNow();
      }
    };
    this.previewCanvas.addEventListener('pointerup', endPan);
    this.previewCanvas.addEventListener('pointercancel', endPan);

    this.saveImportBtn.addEventListener('click', async () => {
      if (!this.srcCanvas) return;
      // Ensure latest converted output is fresh even if peeking original
      if (!this.convertedDataUrl || this.peekOriginal) {
        const out = convertImageToColoringPage(this.srcCanvas, this._getConvertOptions());
        this.convertedDataUrl = out.toDataURL('image/png');
      }
      await saveCustomPage(
        this.importTitle.value || 'My Imported Page',
        this.convertedDataUrl,
        this.importCategory.value || 'custom'
      );
      sound.playSparkleSelect();
      this.importTitle.value = '';
      this.srcCanvas = null;
      this.convertedDataUrl = null;
      this.peekOriginal = false;
      this.peekBtn.classList.remove('active');
      this._setImportControlsEnabled(false);
      this.previewHint.classList.remove('hidden');
      const pctx = this.previewCanvas.getContext('2d');
      pctx.fillStyle = '#FFFFFF';
      pctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      await this._renderManageList();
      this.onPagesChanged?.();
      this.studioModal.classList.add('hidden');
    });

    // ---------- Tab 2: Magic Ideas (AI Freeform + Offline Mix-and-Match) ----------
    this.ideaDrawBtn.addEventListener('click', () => {
      this._handleIdeaGenerate(false);
    });
    this.ideaPrompt.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this._handleIdeaGenerate(false);
      }
    });
    this.ideaRemixBtn.addEventListener('click', () => {
      this._handleIdeaGenerate(true);
    });
    this.ideaCancelBtn.addEventListener('click', () => {
      if (this.aiAbort) {
        this.aiAbort.abort();
        this.aiAbort = null;
      }
      this._setIdeaLoading(false);
      this._setAiStatus('Canceled.', 'info');
    });

    this.aiSetupToggle.addEventListener('click', () => {
      const opening = this.aiSetupDrawer.classList.contains('hidden');
      this.aiSetupDrawer.classList.toggle('hidden', !opening);
      this.aiSetupToggle.setAttribute('aria-expanded', String(opening));
      if (opening) {
        this.aiDraftProvider = this.aiSettings.provider;
        this._syncAiSetupForm();
      }
    });

    this.aiSaveBtn.addEventListener('click', () => {
      this.aiSettings = saveAiSettings({
        provider: this.aiDraftProvider,
        cloudflareAccountId: this.aiCfAccount.value.trim(),
        cloudflareToken: this.aiCfToken.value.trim(),
        geminiApiKey: this.aiGeminiKey.value.trim(),
        geminiModel: this.aiGeminiModel.value,
        pollinationsApiKey: this.aiPollKey.value.trim(),
        pollinationsModel: this.aiPollModel.value.trim() || 'flux',
        openaiBaseUrl: this.aiOpenAiUrl.value.trim() || 'https://api.openai.com/v1',
        openaiApiKey: this.aiOpenAiKey.value.trim(),
        openaiModel: this.aiOpenAiModel.value.trim() || 'gpt-image-2.5'
      });
      this._updateAiBadge();
      this.aiSetupDrawer.classList.add('hidden');
      this.aiSetupToggle.setAttribute('aria-expanded', 'false');
      sound.playToggle(true);
      const prov = AI_PROVIDERS.find((p) => p.id === this.aiSettings.provider);
      if (this.aiSettings.provider === 'offline') {
        this._setAiStatus('Offline Mix-and-Match mode selected — no Wi-Fi needed!', 'success');
      } else if (isAiConfigured(this.aiSettings)) {
        this._setAiStatus(`${prov?.shortLabel || 'AI'} saved! Type any idea and tap Create with AI.`, 'success');
      } else {
        this._setAiStatus(`Saved ${prov?.shortLabel || 'AI'}, but an API key is still needed.`, 'error');
      }
    });

    this.aiClearBtn.addEventListener('click', () => {
      this.aiSettings = clearAiKeys();
      this._syncAiSetupForm();
      this._updateAiBadge();
      sound.playClear();
      this._setAiStatus('Saved API keys cleared from this device.', 'info');
    });

    const complexityBtns = [
      [this.ideaSimpleBtn, 'simple'],
      [this.ideaStorybookBtn, 'storybook'],
      [this.ideaDetailedBtn, 'detailed']
    ];
    complexityBtns.forEach(([btn, mode]) => {
      btn.addEventListener('click', () => {
        this.ideaState.detail = mode;
        complexityBtns.forEach(([b, m]) => b.classList.toggle('active', m === mode));
        if (!this.ideaState.rawAiDataUrl) {
          this._refreshIdeaPreview(false);
        }
      });
    });

    this.ideaOfflineBuildBtn.addEventListener('click', () => {
      const text = this.ideaPrompt.value.trim();
      if (text) {
        const parsed = parseIdeaPrompt(text);
        this.ideaState.hero = parsed.hero;
        this.ideaState.companion = parsed.companion;
        this.ideaState.backdrop = parsed.backdrop;
        this.ideaState.extras = parsed.extras;
        this._syncIdeaChipSelection();
      }
      this.ideaState.seed += 1;
      sound.playSparkleSelect();
      this._clearAiRasterState();
      this._refreshIdeaPreview(true);
      this._setAiStatus('Drew an offline mix-and-match scene!', 'success');
    });

    // Live AI raster cleanup controls (re-cleans cached rawAiDataUrl locally)
    this.ideaCleanBwBtn.addEventListener('click', () => {
      this.ideaState.cleanMode = 'bw-page';
      this.ideaState.peekRaw = false;
      this.ideaCleanBwBtn.classList.add('active');
      this.ideaCleanColorBtn.classList.remove('active');
      this.ideaPeekRawBtn.classList.remove('active');
      this._recleanAiRaster();
    });
    this.ideaCleanColorBtn.addEventListener('click', () => {
      this.ideaState.cleanMode = 'color-photo';
      this.ideaState.peekRaw = false;
      this.ideaCleanColorBtn.classList.add('active');
      this.ideaCleanBwBtn.classList.remove('active');
      this.ideaPeekRawBtn.classList.remove('active');
      this._recleanAiRaster();
    });
    this.ideaCleanDarkness.addEventListener('input', () => {
      this.ideaCleanVal.textContent = this.ideaCleanDarkness.value;
      clearTimeout(this.ideaCleanDebounce);
      this.ideaCleanDebounce = setTimeout(() => {
        if (!this.ideaState.peekRaw) this._recleanAiRaster();
      }, 100);
    });
    this.ideaCleanThicken.addEventListener('change', () => {
      if (!this.ideaState.peekRaw) this._recleanAiRaster();
    });
    this.ideaPeekRawBtn.addEventListener('click', () => {
      if (!this.ideaState.rawAiDataUrl) return;
      this.ideaState.peekRaw = !this.ideaState.peekRaw;
      this.ideaPeekRawBtn.classList.toggle('active', this.ideaState.peekRaw);
      this.ideaPreviewImg.src = this.ideaState.peekRaw
        ? this.ideaState.rawAiDataUrl
        : (this.ideaState.cleanedDataUrl || this.ideaState.rawAiDataUrl);
    });

    this.saveIdeaBtn.addEventListener('click', async () => {
      let dataUrl = null;
      if (this.ideaState.cleanedDataUrl) {
        dataUrl = this.ideaState.cleanedDataUrl;
      } else if (this.ideaState.svg) {
        dataUrl = await this._svgToPngDataUrl(this.ideaState.svg);
      }
      if (!dataUrl) return;
      await saveCustomPage(
        this.ideaTitle.value.trim() || 'Magic Idea Page',
        dataUrl,
        this.ideaCategory.value || 'custom'
      );
      sound.playSparkleSelect();
      await this._renderManageList();
      this.onPagesChanged?.();
      this.studioModal.classList.add('hidden');
    });

    // ---------- Tab 3: Sketchpad ----------
    const toolMap = [
      ['pdraw-pen', 'pen'],
      ['pdraw-bold', 'bold'],
      ['pdraw-eraser', 'eraser']
    ];
    toolMap.forEach(([id, mode]) => {
      document.getElementById(id).addEventListener('click', () => {
        this.drawTool = mode;
        toolMap.forEach(([oid]) => document.getElementById(oid).classList.toggle('active', oid === id));
      });
    });

    this.studioModal.querySelectorAll('.shape-stamp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._pushDrawUndo();
        this._stampShape(btn.dataset.shape);
        sound.playBrushStart();
      });
    });

    document.getElementById('pdraw-undo').addEventListener('click', () => {
      if (this.drawUndoStack.length === 0) return;
      this.drawCtx.putImageData(this.drawUndoStack.pop(), 0, 0);
      sound.playUndo();
    });
    document.getElementById('pdraw-clear').addEventListener('click', () => {
      this._pushDrawUndo();
      this.drawCtx.fillStyle = '#FFFFFF';
      this.drawCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      sound.playClear();
    });

    const activeDrawInfo = () => (
      this.isDrawing
        ? { pointerId: this.drawPointerId, pointerType: this.drawPointerType, startTime: this.drawStartTime }
        : null
    );
    const resetDrawState = () => {
      this.isDrawing = false;
      this.drawPointerId = null;
      this.drawPointerType = null;
      this.drawStartTime = 0;
      this.drawUndoPushed = false;
      this.lastPt = null;
    };
    const silentDrawRollback = () => {
      if (this.drawUndoStack.length > 0) {
        this.drawCtx.putImageData(this.drawUndoStack.pop(), 0, 0);
      }
      resetDrawState();
    };

    this.drawCanvas.addEventListener('pointerover', (e) => this.drawPalmGuard.onHoverMove(e));
    this.drawCanvas.addEventListener('pointerenter', (e) => this.drawPalmGuard.onHoverMove(e));
    this.drawCanvas.addEventListener('pointerdown', (e) => {
      const dec = this.drawPalmGuard.evaluateDown(e, activeDrawInfo());
      if (dec.cancelActiveTouch && this.isDrawing && this.drawPointerType === 'touch' && this.drawUndoPushed) {
        silentDrawRollback();
      }
      if (!dec.allow) return;
      if (dec.preemptTouch && this.isDrawing && this.drawPointerType === 'touch' && this.drawUndoPushed) {
        silentDrawRollback();
      }
      if (this.isDrawing) return;

      e.preventDefault();
      this.drawCanvas.setPointerCapture?.(e.pointerId);
      this.drawUndoPushed = this._pushDrawUndo();
      this.isDrawing = true;
      this.drawPointerId = e.pointerId;
      this.drawPointerType = e.pointerType || 'touch';
      this.drawStartTime = performance.now();
      this.lastPt = this._getDrawPt(e);
      this._drawLine(this.lastPt, this.lastPt);
    });
    this.drawCanvas.addEventListener('pointermove', (e) => {
      const moveDec = this.drawPalmGuard.evaluateMove(e, activeDrawInfo());
      if (moveDec.preemptTouch || moveDec.cancelAsPalm) {
        if (this.isDrawing && this.drawPointerType === 'touch' && this.drawUndoPushed) {
          silentDrawRollback();
        }
        return;
      }
      if (!this.isDrawing || e.pointerId !== this.drawPointerId) return;
      e.preventDefault();
      const pt = this._getDrawPt(e);
      this._drawLine(this.lastPt, pt);
      this.lastPt = pt;
    });
    this.drawCanvas.addEventListener('pointerup', (e) => {
      this.drawPalmGuard.onUpOrCancel(e);
      if (e.pointerId === this.drawPointerId) resetDrawState();
    });
    this.drawCanvas.addEventListener('pointercancel', (e) => {
      this.drawPalmGuard.onUpOrCancel(e);
      if (this.isDrawing && e.pointerId === this.drawPointerId) {
        if (this.drawPointerType === 'touch' && this.drawUndoPushed) {
          silentDrawRollback();
        } else {
          resetDrawState();
        }
      }
    });

    document.getElementById('btn-save-pdraw').addEventListener('click', async () => {
      const dataUrl = this.drawCanvas.toDataURL('image/png');
      await saveCustomPage(
        this.drawTitle.value || 'Parent Drawing',
        dataUrl,
        this.drawCategory.value || 'custom'
      );
      sound.playSparkleSelect();
      this.drawTitle.value = '';
      this._resetSketchpad();
      await this._renderManageList();
      this.onPagesChanged?.();
      this.studioModal.classList.add('hidden');
    });
  }

  _setMode(mode) {
    this.importMode = mode;
    this.modeColorBtn.classList.toggle('active', mode === 'color-photo');
    this.modeSketchBtn.classList.toggle('active', mode === 'paper-sketch');
    this.modeBwBtn.classList.toggle('active', mode === 'bw-page');
  }

  _getConvertOptions() {
    return {
      mode: this.importMode,
      darkness: Number(this.thresholdSlider.value),
      thicken: this.thickenCheck.checked,
      rotation: this.rotation,
      fitMode: this.fitMode,
      zoom: this.zoom,
      panX: this.panX,
      panY: this.panY
    };
  }

  _drawOriginalWithGrid() {
    const res = renderTransformedSource(this.srcCanvas, {
      rotation: this.rotation,
      fitMode: this.fitMode,
      zoom: this.zoom,
      panX: this.panX,
      panY: this.panY
    });
    const pctx = this.previewCanvas.getContext('2d');
    pctx.drawImage(res.canvas, 0, 0);

    // Subtle rule-of-thirds crop guide overlay
    pctx.save();
    pctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    pctx.lineWidth = 3;
    pctx.setLineDash([16, 12]);
    for (const f of [1 / 3, 2 / 3]) {
      pctx.beginPath();
      pctx.moveTo(CANVAS_W * f, 0);
      pctx.lineTo(CANVAS_W * f, CANVAS_H);
      pctx.stroke();
      pctx.beginPath();
      pctx.moveTo(0, CANVAS_H * f);
      pctx.lineTo(CANVAS_W, CANVAS_H * f);
      pctx.stroke();
    }
    pctx.restore();
    return res;
  }

  _scheduleConvert() {
    clearTimeout(this.convertDebounce);
    this.convertDebounce = setTimeout(() => {
      if (!this.peekOriginal && !this.isPanning) {
        this._updatePreviewNow();
      }
    }, 120);
  }

  _updatePreviewNow() {
    if (!this.srcCanvas) return;
    if (this.peekOriginal) {
      this._drawOriginalWithGrid();
      return;
    }
    const out = convertImageToColoringPage(this.srcCanvas, this._getConvertOptions());
    const pctx = this.previewCanvas.getContext('2d');
    pctx.drawImage(out, 0, 0);
    this.convertedDataUrl = out.toDataURL('image/png');
  }

  // ---------- Magic Idea Maker (AI Freeform + Offline Fallback) Helpers ----------
  _renderAiSetupControls() {
    this.aiProviderChips.innerHTML = '';
    for (const p of AI_PROVIDERS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-chip';
      btn.dataset.provider = p.id;
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        this.aiDraftProvider = p.id;
        this._syncAiProviderVisibility();
      });
      this.aiProviderChips.appendChild(btn);
    }

    this.aiGeminiModel.innerHTML = '';
    for (const m of GEMINI_MODELS) {
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = m.label;
      this.aiGeminiModel.appendChild(opt);
    }

    this._syncAiSetupForm();
    this._updateAiBadge();
  }

  _syncAiSetupForm() {
    this.aiCfAccount.value = this.aiSettings.cloudflareAccountId || '';
    this.aiCfToken.value = this.aiSettings.cloudflareToken || '';
    this.aiGeminiKey.value = this.aiSettings.geminiApiKey || '';
    this.aiGeminiModel.value = this.aiSettings.geminiModel || 'gemini-3.1-flash-image';
    this.aiPollKey.value = this.aiSettings.pollinationsApiKey || '';
    this.aiPollModel.value = this.aiSettings.pollinationsModel || 'flux';
    this.aiOpenAiUrl.value = this.aiSettings.openaiBaseUrl || 'https://api.openai.com/v1';
    this.aiOpenAiKey.value = this.aiSettings.openaiApiKey || '';
    this.aiOpenAiModel.value = this.aiSettings.openaiModel || 'gpt-image-2.5';
    this.aiDraftProvider = this.aiSettings.provider || 'cloudflare';
    this._syncAiProviderVisibility();
  }

  _syncAiProviderVisibility() {
    const pid = this.aiDraftProvider;
    this.aiProviderChips.querySelectorAll('.mode-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.provider === pid);
    });
    ['cloudflare', 'gemini', 'pollinations', 'openai'].forEach((id) => {
      const block = document.getElementById(`ai-fields-${id}`);
      if (block) block.classList.toggle('hidden', id !== pid);
    });
    const prov = AI_PROVIDERS.find((p) => p.id === pid);
    this.aiProviderTip.textContent = prov?.tip || '';
  }

  _updateAiBadge() {
    const badge = this.aiStatusBadge;
    if (this.aiSettings.provider === 'offline') {
      badge.textContent = 'Offline Mode';
      badge.className = 'ai-status-badge offline';
      this.ideaDrawBtn.textContent = '✨ Draw Offline';
      return;
    }
    if (isAiConfigured(this.aiSettings)) {
      const prov = AI_PROVIDERS.find((p) => p.id === this.aiSettings.provider);
      badge.textContent = `${prov?.shortLabel || 'AI'} Ready`;
      badge.className = 'ai-status-badge ready';
      this.ideaDrawBtn.textContent = '✨ Create with AI';
    } else {
      badge.textContent = 'Setup Free AI';
      badge.className = 'ai-status-badge needs';
      this.ideaDrawBtn.textContent = '✨ Create with AI';
    }
  }

  _setAiStatus(message, kind = 'info', actions = []) {
    if (!message) {
      this.ideaAiStatus.classList.add('hidden');
      this.ideaAiStatus.innerHTML = '';
      return;
    }
    this.ideaAiStatus.className = `idea-ai-status ${kind}`;
    this.ideaAiStatus.innerHTML = '';
    const text = document.createElement('span');
    text.textContent = message;
    this.ideaAiStatus.appendChild(text);
    for (const act of actions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-chip';
      btn.textContent = act.label;
      btn.addEventListener('click', act.onClick);
      this.ideaAiStatus.appendChild(btn);
    }
  }

  _setIdeaLoading(loading, label = 'Creating your custom coloring page...') {
    this.ideaLoadingText.textContent = label;
    this.ideaLoadingOverlay.classList.toggle('hidden', !loading);
    this.ideaDrawBtn.disabled = loading;
    this.ideaRemixBtn.disabled = loading;
    this.saveIdeaBtn.disabled = loading;
  }

  _clearAiRasterState() {
    this.ideaState.rawAiDataUrl = null;
    this.ideaState.cleanedDataUrl = null;
    this.ideaState.peekRaw = false;
    this.ideaPeekRawBtn.classList.remove('active');
    this.ideaCleanupBar.classList.add('hidden');
  }

  async _recleanAiRaster() {
    if (!this.ideaState.rawAiDataUrl) return;
    try {
      const cleaned = await cleanAiRasterToColoringPage(this.ideaState.rawAiDataUrl, {
        mode: this.ideaState.cleanMode,
        darkness: Number(this.ideaCleanDarkness.value) || 58,
        thicken: this.ideaCleanThicken.checked
      });
      this.ideaState.cleanedDataUrl = cleaned;
      if (!this.ideaState.peekRaw) {
        this.ideaPreviewImg.src = cleaned;
      }
    } catch {
      // keep existing preview
    }
  }

  _titleFromPrompt(prompt) {
    const cleaned = String(prompt || '')
      .replace(/^(a|an|the|draw|make)\s+/i, '')
      .replace(/[^\w\s&'-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return 'Magic Idea Page';
    const titled = cleaned
      .split(' ')
      .slice(0, 5)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
    return titled.slice(0, 36);
  }

  _runOfflineFallback(updateTitle = true) {
    const text = this.ideaPrompt.value.trim();
    if (text) {
      const parsed = parseIdeaPrompt(text);
      this.ideaState.hero = parsed.hero;
      this.ideaState.companion = parsed.companion;
      this.ideaState.backdrop = parsed.backdrop;
      this.ideaState.extras = parsed.extras;
      this._syncIdeaChipSelection();
    }
    this.ideaState.seed += 1;
    this._clearAiRasterState();
    this._refreshIdeaPreview(updateTitle);
    sound.playSparkleSelect();
  }

  async _handleIdeaGenerate(isRemix = false) {
    const promptText = this.ideaPrompt.value.trim();
    if (this.aiSettings.provider === 'offline') {
      this._runOfflineFallback(!isRemix);
      this._setAiStatus('Drew an offline mix-and-match scene!', 'success');
      return;
    }

    if (!isAiConfigured(this.aiSettings)) {
      this.aiSetupDrawer.classList.remove('hidden');
      this.aiSetupToggle.setAttribute('aria-expanded', 'true');
      this._syncAiSetupForm();
      this._setAiStatus(
        'Paste a free Cloudflare Workers AI or Gemini key in AI Setup to draw any prompt!',
        'info',
        [{
          label: 'Draw Offline Instead',
          onClick: () => {
            this._runOfflineFallback(true);
            this._setAiStatus('Drew an offline mix-and-match scene while AI is not set up.', 'info');
          }
        }]
      );
      return;
    }

    if (!promptText) {
      this._setAiStatus('Type what you want to draw first, or tap a yellow inspiration chip!', 'info');
      this.ideaPrompt.focus();
      return;
    }

    if (this.aiAbort) this.aiAbort.abort();
    const controller = new AbortController();
    this.aiAbort = controller;
    this.ideaState.seed = Math.floor(Math.random() * 999999) + 1;

    this._setAiStatus('');
    this._setIdeaLoading(true, isRemix ? 'Trying a fresh AI variation...' : 'Creating your custom coloring page...');
    try {
      const result = await generateAiColoringPage({
        prompt: promptText,
        complexity: this.ideaState.detail,
        seed: this.ideaState.seed,
        settings: this.aiSettings,
        signal: controller.signal
      });
      if (this.aiAbort !== controller) return;

      if (result.type === 'raster') {
        this.ideaState.rawAiDataUrl = result.rawDataUrl;
        this.ideaState.svg = '';
        this.ideaState.peekRaw = false;
        this.ideaPeekRawBtn.classList.remove('active');
        this.ideaCleanupBar.classList.remove('hidden');
        this.ideaLoadingText.textContent = 'Cleaning lines for Paint Bucket...';
        await this._recleanAiRaster();
        this.ideaTitle.value = this._titleFromPrompt(promptText);
        sound.playSparkleSelect();
        this._setAiStatus(`Created with ${result.providerLabel}! Ready to color.`, 'success');
      } else if (result.type === 'svg') {
        this._clearAiRasterState();
        this.ideaState.svg = result.svg;
        this.ideaPreviewImg.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(result.svg)}`;
        this.ideaTitle.value = this._titleFromPrompt(promptText);
        sound.playSparkleSelect();
        this._setAiStatus(`Created with ${result.providerLabel}!`, 'success');
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
      const actions = [];
      if (err?.suggestFreeSvg) {
        actions.push({
          label: 'Switch to Free Gemini AI-SVG & Retry',
          onClick: () => {
            this.aiSettings = saveAiSettings({ provider: 'gemini', geminiModel: 'gemini-3.8-flash' });
            this._syncAiSetupForm();
            this._updateAiBadge();
            this._handleIdeaGenerate(false);
          }
        });
      }
      actions.push({
        label: 'Draw Offline Instead',
        onClick: () => {
          this._runOfflineFallback(true);
          this._setAiStatus('Drew an offline mix-and-match fallback scene.', 'info');
        }
      });
      this._setAiStatus(err?.message || 'Could not generate image. Check Wi-Fi and key settings.', 'error', actions);
    } finally {
      if (this.aiAbort === controller) {
        this.aiAbort = null;
        this._setIdeaLoading(false);
      }
    }
  }

  _renderIdeaControls() {
    this.ideaPresetsWrap.innerHTML = '';
    for (const preset of AI_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-chip';
      btn.textContent = preset.label;
      btn.addEventListener('click', () => {
        this.ideaPrompt.value = preset.prompt;
        this.ideaCategory.value = preset.category || 'custom';
        this.ideaTitle.value = preset.label;
        sound.playSparkleSelect();
        if (this.aiSettings.provider !== 'offline' && isAiConfigured(this.aiSettings)) {
          this._handleIdeaGenerate(false);
        } else {
          const parsed = parseIdeaPrompt(preset.prompt);
          this.ideaState.hero = parsed.hero;
          this.ideaState.companion = parsed.companion;
          this.ideaState.backdrop = parsed.backdrop;
          this.ideaState.extras = parsed.extras;
          this.ideaState.seed += 1;
          this._syncIdeaChipSelection();
          this._clearAiRasterState();
          this._refreshIdeaPreview(false);
        }
      });
      this.ideaPresetsWrap.appendChild(btn);
    }

    this.ideaHeroWrap.innerHTML = '';
    for (const h of HERO_CHIPS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-chip idea-chip';
      btn.dataset.id = h.id;
      btn.textContent = h.label;
      btn.addEventListener('click', () => {
        this.ideaState.hero = h.id;
        this.ideaState.companion = null;
        this._syncIdeaChipSelection();
        this._clearAiRasterState();
        sound.playColorChime(1);
        this._refreshIdeaPreview(true);
      });
      this.ideaHeroWrap.appendChild(btn);
    }

    this.ideaBackdropWrap.innerHTML = '';
    for (const b of BACKDROP_CHIPS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-chip idea-chip';
      btn.dataset.id = b.id;
      btn.textContent = b.label;
      btn.addEventListener('click', () => {
        this.ideaState.backdrop = b.id;
        this._syncIdeaChipSelection();
        this._clearAiRasterState();
        sound.playColorChime(3);
        this._refreshIdeaPreview(true);
      });
      this.ideaBackdropWrap.appendChild(btn);
    }

    this.ideaExtraWrap.innerHTML = '';
    for (const ex of EXTRA_CHIPS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-chip idea-chip';
      btn.dataset.id = ex.id;
      btn.textContent = ex.label;
      btn.addEventListener('click', () => {
        const list = new Set(this.ideaState.extras);
        if (list.has(ex.id)) list.delete(ex.id);
        else list.add(ex.id);
        this.ideaState.extras = Array.from(list);
        this._syncIdeaChipSelection();
        this._clearAiRasterState();
        sound.playColorChime(5);
        this._refreshIdeaPreview(false);
      });
      this.ideaExtraWrap.appendChild(btn);
    }

    this._syncIdeaChipSelection();
  }

  _syncIdeaChipSelection() {
    this.ideaHeroWrap.querySelectorAll('.idea-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === this.ideaState.hero || el.dataset.id === this.ideaState.companion);
    });
    this.ideaBackdropWrap.querySelectorAll('.idea-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.id === this.ideaState.backdrop);
    });
    this.ideaExtraWrap.querySelectorAll('.idea-chip').forEach((el) => {
      el.classList.toggle('active', this.ideaState.extras.includes(el.dataset.id));
    });
  }

  _refreshIdeaPreview(updateTitle) {
    const res = generateIdeaSvg({
      hero: this.ideaState.hero,
      companion: this.ideaState.companion,
      backdrop: this.ideaState.backdrop,
      extras: this.ideaState.extras,
      detail: this.ideaState.detail === 'simple' ? 'simple' : 'detailed',
      seed: this.ideaState.seed
    });
    this.ideaState.svg = res.svg;
    this.ideaPreviewImg.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(res.svg)}`;
    if (updateTitle || !this.ideaTitle.value.trim()) {
      this.ideaTitle.value = res.suggestedTitle;
    }
  }

  _svgToPngDataUrl(svg) {
    return new Promise((resolve) => {
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = CANVAS_W;
        c.height = CANVAS_H;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        ctx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL('image/png'));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
      };
      img.src = url;
    });
  }

  // ---------- Parent Gate ----------
  _checkGateMath() {
    if (Number(this.gateAnswer.value) === this.expectedSum) {
      sound.playToggle(true);
      this.openStudio();
    } else {
      this.gateError.classList.remove('hidden');
      this.gateAnswer.value = '';
    }
  }

  _startHold() {
    this._cancelHold();
    this.holdStart = performance.now();
    const circumference = 276.46;
    const step = () => {
      const elapsed = performance.now() - this.holdStart;
      const pct = Math.min(1, elapsed / 2000);
      this.holdProgress.style.strokeDashoffset = String(circumference * (1 - pct));
      if (pct >= 1) {
        sound.playToggle(true);
        this.openStudio();
      } else {
        this.holdTimer = requestAnimationFrame(step);
      }
    };
    this.holdTimer = requestAnimationFrame(step);
  }

  _cancelHold() {
    if (this.holdTimer !== null) {
      cancelAnimationFrame(this.holdTimer);
      this.holdTimer = null;
    }
    this.holdProgress.style.strokeDashoffset = '276.46';
  }

  // ---------- Sketchpad ----------
  _resetSketchpad() {
    this.drawCtx.fillStyle = '#FFFFFF';
    this.drawCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    this.drawUndoStack = [];
  }

  _pushDrawUndo() {
    try {
      this.drawUndoStack.push(this.drawCtx.getImageData(0, 0, CANVAS_W, CANVAS_H));
      if (this.drawUndoStack.length > 10) this.drawUndoStack.shift();
      return true;
    } catch {
      // ignore
      return false;
    }
  }

  _getDrawPt(e) {
    const r = this.drawCanvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * CANVAS_W,
      y: ((e.clientY - r.top) / r.height) * CANVAS_H
    };
  }

  _drawLine(from, to) {
    const ctx = this.drawCtx;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (this.drawTool === 'eraser') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 34;
    } else if (this.drawTool === 'bold') {
      ctx.strokeStyle = '#1a1a2e';
      ctx.lineWidth = 14;
    } else {
      ctx.strokeStyle = '#1a1a2e';
      ctx.lineWidth = 8;
    }
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  }

  _stampShape(shape) {
    const ctx = this.drawCtx;
    const cx = CANVAS_W * 0.5;
    const cy = CANVAS_H * 0.5;
    ctx.save();
    ctx.strokeStyle = '#1a1a2e';
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 9;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(cx, cy, 175, 0, Math.PI * 2);
      ctx.stroke();
    } else if (shape === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? 190 : 88;
        if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (shape === 'heart') {
      const s = 175;
      ctx.beginPath();
      ctx.moveTo(cx, cy + s * 0.85);
      ctx.bezierCurveTo(cx - s * 1.35, cy + s * 0.05, cx - s * 0.95, cy - s * 0.95, cx, cy - s * 0.25);
      ctx.bezierCurveTo(cx + s * 0.95, cy - s * 0.95, cx + s * 1.35, cy + s * 0.05, cx, cy + s * 0.85);
      ctx.stroke();
    } else if (shape === 'rainbow') {
      [340, 290, 240, 190].forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy + 165, r, Math.PI, 0, false);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(cx - 340, cy + 165);
      ctx.lineTo(cx + 340, cy + 165);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- Manage Custom Pages ----------
  async _renderManageList() {
    const pages = await getAllCustomPages();
    this.customList.innerHTML = '';
    if (pages.length === 0) {
      this.customList.innerHTML = `<p class="helper-copy" style="grid-column:1/-1;text-align:center;padding:24px;">No custom pages added yet. Use <strong>Photo / Import</strong>, <strong>Magic Ideas</strong>, or <strong>Draw a Page</strong> to create your first drawing!</p>`;
      return;
    }

    for (const p of pages) {
      const card = document.createElement('div');
      card.className = 'custom-page-item';
      const img = document.createElement('img');
      img.src = p.lineArtDataUrl;
      img.alt = p.title;
      const footer = document.createElement('div');
      footer.className = 'custom-page-footer';
      const info = document.createElement('div');
      info.className = 'custom-page-info';
      const label = document.createElement('span');
      label.textContent = p.title;
      const catTag = document.createElement('small');
      catTag.textContent = CATEGORY_LABELS[p.category] || 'My Pages';
      info.append(label, catTag);
      const del = document.createElement('button');
      del.className = 'delete-mini-btn';
      del.type = 'button';
      del.textContent = 'Delete';
      del.addEventListener('click', async () => {
        await deleteCustomPage(p.id);
        await this._renderManageList();
        this.onPagesChanged?.();
      });
      footer.append(info, del);
      card.append(img, footer);
      this.customList.appendChild(card);
    }
  }
}
