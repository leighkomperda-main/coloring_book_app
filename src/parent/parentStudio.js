// Parent Gate + 3-tab Parent Studio (Import/Photo cleanup, Draw-a-Page sketchpad, Manage Pages)

import { CANVAS_W, CANVAS_H } from '../engine/regionEngine.js';
import { convertImageToColoringPage } from './imageConverter.js';
import { saveCustomPage, getAllCustomPages, deleteCustomPage } from '../storage/artStorage.js';
import { sound } from '../audio/soundEngine.js';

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

    // Studio elements
    this.studioModal = document.getElementById('parent-studio-modal');
    this.importFileInput = document.getElementById('import-file-input');
    this.importCameraInput = document.getElementById('import-camera-input');
    this.modeDigitalBtn = document.getElementById('mode-digital');
    this.modePhotoBtn = document.getElementById('mode-photo');
    this.thresholdSlider = document.getElementById('import-threshold');
    this.thickenCheck = document.getElementById('import-thicken');
    this.importTitle = document.getElementById('import-title');
    this.saveImportBtn = document.getElementById('btn-save-import');
    this.previewCanvas = document.getElementById('import-preview-canvas');
    this.previewHint = document.getElementById('import-empty-hint');

    this.loadedImg = null;
    this.importMode = 'digital';
    this.convertedDataUrl = null;

    // Sketchpad elements
    this.drawCanvas = document.getElementById('parent-draw-canvas');
    this.drawCtx = this.drawCanvas.getContext('2d', { willReadFrequently: true });
    this.drawTitle = document.getElementById('pdraw-title');
    this.drawTool = 'pen';
    this.drawUndoStack = [];
    this.isDrawing = false;
    this.lastPt = null;

    this.customList = document.getElementById('custom-pages-list');

    this._resetSketchpad();
    this._bindEvents();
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

  _bindEvents() {
    document.getElementById('btn-close-gate').addEventListener('click', () => {
      this._cancelHold();
      this.gateModal.classList.add('hidden');
    });
    document.getElementById('btn-gate-submit').addEventListener('click', () => this._checkGateMath());
    this.gateAnswer.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this._checkGateMath();
    });

    // 2-second hold ring alternative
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

    // Tabs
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

    // Import / Photo controls
    const onFileChange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          this.loadedImg = img;
          this.previewHint.classList.add('hidden');
          this.saveImportBtn.disabled = false;
          if (!this.importTitle.value.trim()) {
            this.importTitle.value = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').slice(0, 32);
          }
          this._updatePreview();
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    };
    this.importFileInput.addEventListener('change', onFileChange);
    this.importCameraInput.addEventListener('change', onFileChange);

    this.modeDigitalBtn.addEventListener('click', () => {
      this.importMode = 'digital';
      this.modeDigitalBtn.classList.add('active');
      this.modePhotoBtn.classList.remove('active');
      this._updatePreview();
    });
    this.modePhotoBtn.addEventListener('click', () => {
      this.importMode = 'photo';
      this.modePhotoBtn.classList.add('active');
      this.modeDigitalBtn.classList.remove('active');
      this._updatePreview();
    });
    this.thresholdSlider.addEventListener('input', () => this._updatePreview());
    this.thickenCheck.addEventListener('change', () => this._updatePreview());

    this.saveImportBtn.addEventListener('click', async () => {
      if (!this.convertedDataUrl) return;
      await saveCustomPage(this.importTitle.value || 'My Imported Page', this.convertedDataUrl);
      sound.playSparkleSelect();
      this.importTitle.value = '';
      this.loadedImg = null;
      this.convertedDataUrl = null;
      this.saveImportBtn.disabled = true;
      this.previewHint.classList.remove('hidden');
      const pctx = this.previewCanvas.getContext('2d');
      pctx.fillStyle = '#FFFFFF';
      pctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      await this._renderManageList();
      this.onPagesChanged?.();
      this.studioModal.classList.add('hidden');
    });

    // Sketchpad tools
    const toolMap = [
      ['pdraw-pen', 'pen'],
      ['pdraw-bold', 'bold'],
      ['pdraw-eraser', 'eraser']
    ];
    toolMap.forEach(([id, mode]) => {
      document.getElementById(id).addEventListener('click', (e) => {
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

    this.drawCanvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.drawCanvas.setPointerCapture?.(e.pointerId);
      this._pushDrawUndo();
      this.isDrawing = true;
      this.lastPt = this._getDrawPt(e);
      this._drawLine(this.lastPt, this.lastPt);
    });
    this.drawCanvas.addEventListener('pointermove', (e) => {
      if (!this.isDrawing) return;
      e.preventDefault();
      const pt = this._getDrawPt(e);
      this._drawLine(this.lastPt, pt);
      this.lastPt = pt;
    });
    const endDraw = () => {
      this.isDrawing = false;
      this.lastPt = null;
    };
    this.drawCanvas.addEventListener('pointerup', endDraw);
    this.drawCanvas.addEventListener('pointercancel', endDraw);

    document.getElementById('btn-save-pdraw').addEventListener('click', async () => {
      const dataUrl = this.drawCanvas.toDataURL('image/png');
      await saveCustomPage(this.drawTitle.value || 'Parent Drawing', dataUrl);
      sound.playSparkleSelect();
      this.drawTitle.value = '';
      this._resetSketchpad();
      await this._renderManageList();
      this.onPagesChanged?.();
      this.studioModal.classList.add('hidden');
    });
  }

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

  _updatePreview() {
    if (!this.loadedImg) return;
    const out = convertImageToColoringPage(this.loadedImg, {
      mode: this.importMode,
      darkness: Number(this.thresholdSlider.value),
      thicken: this.thickenCheck.checked
    });
    const pctx = this.previewCanvas.getContext('2d');
    pctx.drawImage(out, 0, 0);
    this.convertedDataUrl = out.toDataURL('image/png');
  }

  _resetSketchpad() {
    this.drawCtx.fillStyle = '#FFFFFF';
    this.drawCtx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    this.drawUndoStack = [];
  }

  _pushDrawUndo() {
    try {
      this.drawUndoStack.push(this.drawCtx.getImageData(0, 0, CANVAS_W, CANVAS_H));
      if (this.drawUndoStack.length > 10) this.drawUndoStack.shift();
    } catch {
      // ignore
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

  async _renderManageList() {
    const pages = await getAllCustomPages();
    this.customList.innerHTML = '';
    if (pages.length === 0) {
      this.customList.innerHTML = `<p class="helper-copy" style="grid-column:1/-1;text-align:center;padding:24px;">No custom pages added yet. Use "Import / Photo" or "Draw a Page" to create your first drawing!</p>`;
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
      const label = document.createElement('span');
      label.textContent = p.title;
      const del = document.createElement('button');
      del.className = 'delete-mini-btn';
      del.type = 'button';
      del.textContent = 'Delete';
      del.addEventListener('click', async () => {
        await deleteCustomPage(p.id);
        await this._renderManageList();
        this.onPagesChanged?.();
      });
      footer.append(label, del);
      card.append(img, footer);
      this.customList.appendChild(card);
    }
  }
}
