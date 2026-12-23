// Offline IndexedDB storage for coloring progress, saved artwork gallery, and parent custom pages

const DB_NAME = 'SparkleColoringDB';
const DB_VERSION = 1;

let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('progress')) {
        db.createObjectStore('progress', { keyPath: 'pageId' });
      }
      if (!db.objectStoreNames.contains('gallery')) {
        db.createObjectStore('gallery', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('customPages')) {
        db.createObjectStore('customPages', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
  return dbPromise;
}

function runTx(storeName, mode, fn) {
  return openDb().then((db) => {
    if (!db) return null;
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      const store = tx.objectStore(storeName);
      const req = fn(store);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }).catch(() => null);
}

export async function saveProgress(pageId, dataUrl) {
  return runTx('progress', 'readwrite', (s) =>
    s.put({ pageId, dataUrl, updatedAt: Date.now() })
  );
}

export async function getProgress(pageId) {
  return runTx('progress', 'readonly', (s) => s.get(pageId));
}

export async function getAllProgress() {
  const rows = await runTx('progress', 'readonly', (s) => s.getAll());
  return Array.isArray(rows) ? rows : [];
}

export async function deleteProgress(pageId) {
  return runTx('progress', 'readwrite', (s) => s.delete(pageId));
}

export async function saveArtwork(entry) {
  const record = {
    id: entry.id || `art-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    pageId: entry.pageId,
    title: entry.title || 'My Drawing',
    dataUrl: entry.dataUrl,
    createdAt: Date.now()
  };
  await runTx('gallery', 'readwrite', (s) => s.put(record));
  return record;
}

export async function getAllArtwork() {
  const rows = await runTx('gallery', 'readonly', (s) => s.getAll());
  if (!Array.isArray(rows)) return [];
  return rows.sort((a, b) => b.createdAt - a.createdAt);
}

export async function deleteArtwork(id) {
  return runTx('gallery', 'readwrite', (s) => s.delete(id));
}

export async function saveCustomPage(title, lineArtDataUrl, category = 'custom') {
  const record = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: (title || 'My Custom Page').trim(),
    lineArtDataUrl,
    category: category || 'custom',
    createdAt: Date.now()
  };
  await runTx('customPages', 'readwrite', (s) => s.put(record));
  return record;
}

export async function getAllCustomPages() {
  const rows = await runTx('customPages', 'readonly', (s) => s.getAll());
  if (!Array.isArray(rows)) return [];
  return rows.sort((a, b) => b.createdAt - a.createdAt);
}

export async function deleteCustomPage(id) {
  await deleteProgress(id);
  return runTx('customPages', 'readwrite', (s) => s.delete(id));
}
