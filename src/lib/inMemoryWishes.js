import fs from 'fs';
import path from 'path';
import { sampleWishes } from './sampleWishes.js';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'wishes.json');

function ensureDataFile() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initialData = [...sampleWishes];
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    }
  } catch (err) {
    console.warn('Failed to ensure data directory/file:', err.message);
  }
}

function readWishesFromFile() {
  ensureDataFile();
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      if (content.trim()) {
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    }
  } catch (err) {
    console.warn('Error reading wishes from JSON file:', err.message);
  }
  return [...sampleWishes];
}

function writeWishesToFile(wishesArray) {
  ensureDataFile();
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(wishesArray, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Error writing wishes to JSON file:', err.message);
  }
}

function getStore() {
  if (!global.inMemoryWishesStore) {
    global.inMemoryWishesStore = new Map();
    const wishesFromFile = readWishesFromFile();
    wishesFromFile.forEach((w) => {
      if (w && w.slug) {
        global.inMemoryWishesStore.set(w.slug, w);
      }
    });
  }
  return global.inMemoryWishesStore;
}

export function saveInMemoryWish(wishData) {
  const store = getStore();
  const fullWish = {
    ...wishData,
    createdAt: wishData.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    views: wishData.views || 0,
  };
  store.set(wishData.slug, fullWish);
  
  // Persist to disk
  writeWishesToFile(Array.from(store.values()));
  return fullWish;
}

export function getInMemoryWish(slug) {
  const store = getStore();
  let wish = store.get(slug);

  if (!wish) {
    // Try re-reading from file in case another process wrote to it
    const fromDisk = readWishesFromFile();
    const diskWish = fromDisk.find((w) => w.slug === slug);
    if (diskWish) {
      store.set(slug, diskWish);
      wish = diskWish;
    }
  }

  if (!wish) {
    const sample = sampleWishes.find((w) => w.slug === slug);
    if (sample) {
      store.set(sample.slug, sample);
      wish = sample;
    }
  }

  if (wish) {
    wish.views = (wish.views || 0) + 1;
    writeWishesToFile(Array.from(store.values()));
    return wish;
  }

  return null;
}

export function getAllInMemoryWishes() {
  const store = getStore();
  return Array.from(store.values()).sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  );
}

export function updateInMemoryWish(slug, updateData) {
  const store = getStore();
  const existing = store.get(slug);
  if (existing) {
    const updated = {
      ...existing,
      ...updateData,
      updatedAt: new Date().toISOString(),
    };
    store.set(slug, updated);
    writeWishesToFile(Array.from(store.values()));
    return updated;
  }
  return null;
}

export function deleteInMemoryWish(slug) {
  const store = getStore();
  const deleted = store.delete(slug);
  if (deleted) {
    writeWishesToFile(Array.from(store.values()));
  }
  return deleted;
}

export function deleteAllInMemoryWishes() {
  const store = getStore();
  store.clear();
  writeWishesToFile([]);
}
