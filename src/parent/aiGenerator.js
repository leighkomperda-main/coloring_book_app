// Multi-provider AI coloring page generator with native Android HTTPS bridge (zero CORS issues),
// strict kid-friendly bold-outline prompting, automatic raster line cleanup, and safe SVG sanitizer.

import { CANVAS_W, CANVAS_H } from '../engine/regionEngine.js';
import { convertImageToColoringPage } from './imageConverter.js';

const STORAGE_KEY = 'sparkle_ai_settings_v1';

export const AI_PROVIDERS = [
  {
    id: 'cloudflare',
    label: 'Cloudflare (FREE)',
    shortLabel: 'Cloudflare Free',
    needsKey: true,
    tip: 'Free ~150+ pages/day with no credit card! Sign up at dash.cloudflare.com → AI → Workers AI → copy Account ID & create a Workers AI API Token.'
  },
  {
    id: 'gemini',
    label: 'Google Gemini',
    shortLabel: 'Gemini AI',
    needsKey: true,
    tip: 'Get a key at aistudio.google.com/apikey. Tip: "Gemini 3.8 Flash (Free AI-SVG)" works on the free tier; Nano Banana image models need Gemini billing enabled.'
  },
  {
    id: 'pollinations',
    label: 'Pollinations',
    shortLabel: 'Pollinations',
    needsKey: true,
    tip: 'Get a key at enter.pollinations.ai to generate custom Flux coloring pages over Wi-Fi.'
  },
  {
    id: 'openai',
    label: 'OpenAI / Custom',
    shortLabel: 'OpenAI',
    needsKey: true,
    tip: 'Works with OpenAI (platform.openai.com/api-keys) or any OpenAI-compatible /images/generations endpoint.'
  },
  {
    id: 'offline',
    label: 'Offline Only',
    shortLabel: 'Offline Maker',
    needsKey: false,
    tip: 'Zero Wi-Fi or API key needed — uses the built-in mix-and-match scene composer below.'
  }
];

export const GEMINI_MODELS = [
  { id: 'gemini-3.1-flash-image', label: 'Nano Banana 2 (Image — Paid)' },
  { id: 'gemini-3.1-flash-lite-image', label: 'Nano Banana 2 Lite (Cheapest Image)' },
  { id: 'gemini-nano-banana-3', label: 'Nano Banana 3 (Best Image — Paid)' },
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash (FREE AI-SVG)' }
];

const DEFAULT_SETTINGS = {
  provider: 'cloudflare',
  cloudflareAccountId: '',
  cloudflareToken: '',
  geminiApiKey: '',
  geminiModel: 'gemini-3.1-flash-image',
  pollinationsApiKey: '',
  pollinationsModel: 'flux',
  openaiBaseUrl: 'https://api.openai.com/v1',
  openaiApiKey: '',
  openaiModel: 'gpt-image-2.5'
};

export function loadAiSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SETTINGS, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveAiSettings(patch) {
  const next = { ...loadAiSettings(), ...patch };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
  return next;
}

export function clearAiKeys() {
  const cur = loadAiSettings();
  return saveAiSettings({
    cloudflareAccountId: '',
    cloudflareToken: '',
    geminiApiKey: '',
    pollinationsApiKey: '',
    openaiApiKey: '',
    provider: cur.provider
  });
}

export function isAiConfigured(settings = loadAiSettings()) {
  switch (settings.provider) {
    case 'cloudflare':
      return Boolean(settings.cloudflareAccountId?.trim() && settings.cloudflareToken?.trim());
    case 'gemini':
      return Boolean(settings.geminiApiKey?.trim());
    case 'pollinations':
      return Boolean(settings.pollinationsApiKey?.trim());
    case 'openai':
      return Boolean(settings.openaiApiKey?.trim() && settings.openaiBaseUrl?.trim());
    case 'offline':
    default:
      return false;
  }
}

export function buildColoringPrompt(userPrompt, complexity = 'storybook') {
  const cleanUser = String(userPrompt || '').trim();
  const detailMap = {
    simple: 'simple bold extra-thick lines with large open fillable spaces, cute cheerful shapes ideal for young children ages 4 to 6',
    storybook: 'expressive charming storybook scene with delightful character details, outfits, and fun background props',
    detailed: 'richly detailed intricate storybook illustration filled with botanicals, decorative patterns, costumes, and many distinct closed regions to color'
  };
  const detailText = detailMap[complexity] || detailMap.storybook;
  return [
    'Black and white children\'s coloring book page illustration',
    'clean crisp uniform solid black ink outlines on a pure flat white paper background',
    'all shapes completely closed with clean connected contours ready for digital paint-bucket fill',
    detailText,
    'wholesome kid-friendly family-safe scene',
    'NO shading, NO gray tones, NO gradients, NO crosshatching, NO solid black filled shadows, NO text, NO letters, NO numbers, NO watermarks, full horizontal landscape composition',
    `Subject: ${cleanUser}`
  ].join(', ');
}

// ---------- Native Android HTTPS Bridge + Browser Fetch ----------
const pendingNativeRequests = new Map();
let nativeReqCounter = 0;

if (typeof window !== 'undefined') {
  window.__onAndroidHttpResponse = (reqId, payloadJson) => {
    const entry = pendingNativeRequests.get(reqId);
    if (!entry) return;
    pendingNativeRequests.delete(reqId);
    try {
      const payload = typeof payloadJson === 'string' ? JSON.parse(payloadJson) : payloadJson;
      entry.resolve(payload);
    } catch (err) {
      entry.reject(err);
    }
  };
}

function base64ToUint8Array(b64) {
  const bin = atob(b64 || '');
  const len = bin.length;
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

function uint8ArrayToBase64(bytes) {
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

async function nativeAwareFetch(url, { method = 'GET', headers = {}, body = null, signal = null } = {}) {
  if (typeof window !== 'undefined' && window.AndroidHttp && typeof window.AndroidHttp.request === 'function') {
    const reqId = `http_${Date.now()}_${++nativeReqCounter}`;
    const payload = await new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException('Request canceled', 'AbortError'));
        return;
      }
      const onAbort = () => {
        pendingNativeRequests.delete(reqId);
        reject(new DOMException('Request canceled', 'AbortError'));
      };
      signal?.addEventListener('abort', onAbort, { once: true });
      pendingNativeRequests.set(reqId, {
        resolve: (res) => {
          signal?.removeEventListener('abort', onAbort);
          resolve(res);
        },
        reject: (err) => {
          signal?.removeEventListener('abort', onAbort);
          reject(err);
        }
      });
      try {
        window.AndroidHttp.request(reqId, url, method, JSON.stringify(headers || {}), body || '');
      } catch (err) {
        pendingNativeRequests.delete(reqId);
        signal?.removeEventListener('abort', onAbort);
        reject(err);
      }
    });

    if (payload.status === 0 && payload.error) {
      throw new Error(payload.error);
    }
    const b64 = payload.bodyBase64 || '';
    const bytes = b64 ? base64ToUint8Array(b64) : new Uint8Array(0);
    return {
      ok: Boolean(payload.ok),
      status: Number(payload.status) || 0,
      contentType: String(payload.contentType || ''),
      bytes,
      base64: b64,
      text: () => new TextDecoder().decode(bytes),
      json: () => JSON.parse(new TextDecoder().decode(bytes))
    };
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body || undefined,
    signal: signal || undefined
  });
  const ab = await res.arrayBuffer();
  const bytes = new Uint8Array(ab);
  return {
    ok: res.ok,
    status: res.status,
    contentType: res.headers.get('content-type') || '',
    bytes,
    base64: uint8ArrayToBase64(bytes),
    text: () => new TextDecoder().decode(bytes),
    json: () => JSON.parse(new TextDecoder().decode(bytes))
  };
}

// ---------- Safe SVG Sanitizer for Gemini Free AI-SVG ----------
export function sanitizeAiSvg(rawText) {
  const txt = String(rawText || '');
  const match = txt.match(/<svg[\s\S]*?<\/svg>/i);
  if (!match) {
    throw new Error('The AI did not return a valid SVG drawing. Try again!');
  }
  const svgSnippet = match[0];

  // Use DOMParser when available (browser), plus regex fallback for Node verification
  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgSnippet, 'image/svg+xml');
    const parserErr = doc.querySelector('parsererror');
    const root = doc.documentElement;
    if (parserErr || !root || root.tagName.toLowerCase() !== 'svg') {
      throw new Error('The AI SVG had a formatting issue. Please try drawing it again!');
    }

    // Remove unsafe or non-coloring elements
    root.querySelectorAll('script, foreignObject, image, text, tspan, style, animate, animateTransform, set, a, iframe').forEach((el) => el.remove());

    // Strip event handlers & external URLs
    const allEls = [root, ...root.querySelectorAll('*')];
    for (const el of allEls) {
      for (const attr of Array.from(el.attributes)) {
        const name = attr.name.toLowerCase();
        const val = attr.value || '';
        if (name.startsWith('on') || name === 'href' || name === 'xlink:href' || /javascript:|https?:|data:/i.test(val)) {
          el.removeAttribute(attr.name);
        }
      }
    }

    root.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    root.setAttribute('viewBox', '0 0 1200 840');
    root.setAttribute('width', '1200');
    root.setAttribute('height', '840');

    // Ensure pure white background + closed rounded border
    const bg = doc.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('x', '0');
    bg.setAttribute('y', '0');
    bg.setAttribute('width', '1200');
    bg.setAttribute('height', '840');
    bg.setAttribute('fill', '#FFFFFF');
    bg.setAttribute('stroke', 'none');
    root.insertBefore(bg, root.firstChild);

    const frame = doc.createElementNS('http://www.w3.org/2000/svg', 'rect');
    frame.setAttribute('x', '14');
    frame.setAttribute('y', '14');
    frame.setAttribute('width', '1172');
    frame.setAttribute('height', '812');
    frame.setAttribute('rx', '22');
    frame.setAttribute('fill', 'none');
    frame.setAttribute('stroke', '#1a1a2e');
    frame.setAttribute('stroke-width', '6');
    root.appendChild(frame);

    return new XMLSerializer().serializeToString(root);
  }

  // Node fallback sanitizer (used by verify-pages.mjs)
  let clean = svgSnippet
    .replace(/<(script|foreignObject|image|text|tspan|style|animate|animateTransform|set|iframe)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|foreignObject|image|text|tspan|style|animate|animateTransform|set|iframe)\b[^>]*\/?>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s+(?:xlink:)?href\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  if (!/viewBox="/i.test(clean)) {
    clean = clean.replace(/<svg\b/i, '<svg viewBox="0 0 1200 840" width="1200" height="840"');
  }
  return clean;
}

// ---------- Provider Implementations ----------
async function generateCloudflare({ prompt, complexity, seed, settings, signal }) {
  const accountId = settings.cloudflareAccountId.trim();
  const token = settings.cloudflareToken.trim();
  const url = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/@cf/black-forest-labs/flux-1-schnell`;
  const res = await nativeAwareFetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      prompt: buildColoringPrompt(prompt, complexity),
      steps: complexity === 'detailed' ? 8 : 6,
      seed: Number(seed) || Math.floor(Math.random() * 999999)
    }),
    signal
  });

  if (!res.ok) {
    let msg = `Cloudflare error (${res.status})`;
    try {
      const errJson = res.json();
      const firstErr = errJson?.errors?.[0]?.message;
      if (firstErr) msg = `Cloudflare: ${firstErr}`;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }
  const json = res.json();
  const b64 = json?.result?.image;
  if (!b64) {
    throw new Error('Cloudflare returned no image. Check your Account ID and Workers AI token.');
  }
  return {
    type: 'raster',
    rawDataUrl: `data:image/jpeg;base64,${b64}`,
    providerLabel: 'Cloudflare FLUX (Free)'
  };
}

async function generateGemini({ prompt, complexity, settings, signal }) {
  const apiKey = settings.geminiApiKey.trim();
  const model = settings.geminiModel || 'gemini-3.1-flash-image';

  // Free-tier text model -> AI-generated SVG line art
  if (model === 'gemini-3.8-flash') {
    const svgPrompt = [
      `Create a charming, kid-friendly black-and-white children's coloring book page as a single standalone SVG for: "${prompt}".`,
      complexity === 'detailed'
        ? 'Make it richly detailed with many fun closed shapes, patterns, foliage, outfits, and storybook background props.'
        : complexity === 'simple'
          ? 'Keep shapes bold, large, simple, and easy for a 5-year-old to tap-fill.'
          : 'Make it an expressive storybook scene with cute characters and a fun background.',
      'STRICT RULES:',
      '- Output ONLY valid <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840">...</svg> with no markdown commentary.',
      '- Use fill="#FFFFFF", stroke="#1a1a2e", stroke-width="6", stroke-linecap="round", stroke-linejoin="round".',
      '- Use ONLY closed shapes (path, circle, ellipse, rect, polygon) so digital paint-bucket fill stays inside each region.',
      '- NO shading, NO gradients, NO gray fills, NO text/letters/numbers, NO scripts, NO images.'
    ].join('\n');

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent`;
    const res = await nativeAwareFetch(url, {
      method: 'POST',
      headers: {
        'x-goog-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: svgPrompt }] }],
        generationConfig: { temperature: 0.7 }
      }),
      signal
    });

    if (!res.ok) {
      let msg = `Gemini error (${res.status})`;
      try {
        msg = `Gemini: ${res.json()?.error?.message || msg}`;
      } catch {
        // ignore
      }
      throw new Error(msg);
    }
    const data = res.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const text = parts.filter((p) => !p.thought && p.text).map((p) => p.text).join('\n');
    const svg = sanitizeAiSvg(text);
    return {
      type: 'svg',
      svg,
      providerLabel: 'Gemini Free AI-SVG'
    };
  }

  // Gemini / Nano Banana native image generation
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await nativeAwareFetch(url, {
    method: 'POST',
    headers: {
      'x-goog-api-key': apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildColoringPrompt(prompt, complexity) }] }],
      generationConfig: {
        responseModalities: ['IMAGE'],
        imageConfig: {
          aspectRatio: '3:2',
          imageSize: '1K'
        }
      }
    }),
    signal
  });

  if (!res.ok) {
    let detail = `Gemini error (${res.status})`;
    try {
      detail = res.json()?.error?.message || detail;
    } catch {
      // ignore
    }
    const err = new Error(`Gemini: ${detail}`);
    if (res.status === 403 || res.status === 429 || /billing|quota|free.?tier|limit: 0/i.test(detail)) {
      err.suggestFreeSvg = true;
    }
    throw err;
  }

  const data = res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  // CRITICAL: Gemini 3 image models return interim thought images before the final image.
  // Always select the LAST non-thought image part!
  const finalImages = parts.filter((p) => !p.thought && (p.inlineData || p.inline_data));
  const picked = finalImages[finalImages.length - 1];
  const inline = picked?.inlineData || picked?.inline_data;
  const b64 = inline?.data;
  const mime = inline?.mimeType || inline?.mime_type || 'image/png';
  if (!b64) {
    throw new Error('Gemini did not return an image. Try a simpler wholesome prompt or switch models.');
  }
  return {
    type: 'raster',
    rawDataUrl: `data:${mime};base64,${b64}`,
    providerLabel: `Gemini (${model})`
  };
}

async function generatePollinations({ prompt, complexity, seed, settings, signal }) {
  const apiKey = settings.pollinationsApiKey?.trim() || '';
  const model = settings.pollinationsModel?.trim() || 'flux';
  const fullPrompt = buildColoringPrompt(prompt, complexity);
  const url = `https://gen.pollinations.ai/image/${encodeURIComponent(fullPrompt)}?model=${encodeURIComponent(model)}&width=1200&height=840&nologo=true&seed=${Number(seed) || Math.floor(Math.random() * 999999)}`;
  const headers = {};
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const res = await nativeAwareFetch(url, { method: 'GET', headers, signal });
  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new Error('Pollinations requires a valid API key from enter.pollinations.ai.');
    }
    throw new Error(`Pollinations error (${res.status}). Check your key or try another provider.`);
  }
  const mime = (res.contentType || 'image/jpeg').split(';')[0].trim();
  if (!mime.startsWith('image/')) {
    throw new Error('Pollinations returned an unexpected response. Try again or check your key balance.');
  }
  return {
    type: 'raster',
    rawDataUrl: `data:${mime};base64,${res.base64}`,
    providerLabel: 'Pollinations AI'
  };
}

async function generateOpenAi({ prompt, complexity, settings, signal }) {
  const baseUrl = (settings.openaiBaseUrl || 'https://api.openai.com/v1').trim().replace(/\/+$/, '');
  const apiKey = settings.openaiApiKey.trim();
  const model = (settings.openaiModel || 'gpt-image-2.5').trim();
  const fullPrompt = buildColoringPrompt(prompt, complexity);
  const endpoint = `${baseUrl}/images/generations`;

  const callOnce = async (size) => nativeAwareFetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ model, prompt: fullPrompt, size, n: 1 }),
    signal
  });

  let res = await callOnce('1536x1024');
  if (!res.ok && res.status === 400) {
    const errText = res.text();
    if (/size|1536x1024/i.test(errText)) {
      res = await callOnce('1024x1024');
    } else {
      let msg = `API error (${res.status})`;
      try {
        msg = JSON.parse(errText)?.error?.message || msg;
      } catch {
        // ignore
      }
      throw new Error(msg);
    }
  }

  if (!res.ok) {
    let msg = `API error (${res.status})`;
    try {
      msg = res.json()?.error?.message || msg;
    } catch {
      // ignore
    }
    throw new Error(msg);
  }

  const json = res.json();
  const item = json?.data?.[0];
  if (item?.b64_json) {
    return {
      type: 'raster',
      rawDataUrl: `data:image/png;base64,${item.b64_json}`,
      providerLabel: `OpenAI (${model})`
    };
  }
  if (item?.url) {
    const imgRes = await nativeAwareFetch(item.url, { method: 'GET', signal });
    if (!imgRes.ok) {
      throw new Error('Could not download the generated image URL.');
    }
    const mime = (imgRes.contentType || 'image/png').split(';')[0].trim();
    return {
      type: 'raster',
      rawDataUrl: `data:${mime};base64,${imgRes.base64}`,
      providerLabel: `OpenAI (${model})`
    };
  }
  throw new Error('The image API returned no image data.');
}

export async function generateAiColoringPage({ prompt, complexity = 'storybook', seed = 1, settings = loadAiSettings(), signal = null }) {
  const trimmed = String(prompt || '').trim();
  if (!trimmed) {
    throw new Error('Type what you would like to draw first!');
  }
  if (!isAiConfigured(settings)) {
    const err = new Error('Add a free AI key in AI Setup above, or switch to Offline Only.');
    err.needsSetup = true;
    throw err;
  }

  switch (settings.provider) {
    case 'cloudflare':
      return generateCloudflare({ prompt: trimmed, complexity, seed, settings, signal });
    case 'gemini':
      return generateGemini({ prompt: trimmed, complexity, settings, signal });
    case 'pollinations':
      return generatePollinations({ prompt: trimmed, complexity, seed, settings, signal });
    case 'openai':
      return generateOpenAi({ prompt: trimmed, complexity, settings, signal });
    default: {
      const err = new Error('Offline mode is selected.');
      err.needsSetup = true;
      throw err;
    }
  }
}

// ---------- Automatic Coloring-Page Cleanup ----------
function loadDataUrlImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = dataUrl;
  });
}

export async function cleanAiRasterToColoringPage(rawDataUrl, { mode = 'bw-page', darkness = 58, thicken = true } = {}) {
  const img = await loadDataUrlImage(rawDataUrl);
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = CANVAS_W;
  srcCanvas.height = CANVAS_H;
  const sctx = srcCanvas.getContext('2d');
  sctx.fillStyle = '#FFFFFF';
  sctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  const iw = img.naturalWidth || img.width || CANVAS_W;
  const ih = img.naturalHeight || img.height || CANVAS_H;
  const sc = Math.max(CANVAS_W / iw, CANVAS_H / ih);
  const dw = iw * sc;
  const dh = ih * sc;
  sctx.drawImage(img, (CANVAS_W - dw) * 0.5, (CANVAS_H - dh) * 0.5, dw, dh);

  const outCanvas = convertImageToColoringPage(srcCanvas, {
    mode,
    darkness,
    thicken,
    rotation: 0,
    fitMode: 'cover',
    zoom: 1,
    panX: 0,
    panY: 0
  });

  // Stroke crisp rounded border so edge flood-fills stay neatly sealed
  const ctx = outCanvas.getContext('2d');
  ctx.save();
  ctx.strokeStyle = '#1a1a2e';
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(14, 14, CANVAS_W - 28, CANVAS_H - 28, 22);
  } else {
    ctx.rect(14, 14, CANVAS_W - 28, CANVAS_H - 28);
  }
  ctx.stroke();
  ctx.restore();

  return outCanvas.toDataURL('image/png');
}
