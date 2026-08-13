// In-memory wishes store fallback for dev mode, network outages, or unauthenticated DB connections

import { sampleWishes } from './sampleWishes';

if (!global.inMemoryWishesStore) {
  global.inMemoryWishesStore = new Map();
  sampleWishes.forEach((w) => {
    global.inMemoryWishesStore.set(w.slug, w);
  });
}

export function saveInMemoryWish(wishData) {
  if (!global.inMemoryWishesStore) {
    global.inMemoryWishesStore = new Map();
  }
  const fullWish = {
    ...wishData,
    createdAt: wishData.createdAt || new Date().toISOString(),
    views: wishData.views || 0,
  };
  global.inMemoryWishesStore.set(wishData.slug, fullWish);
  return fullWish;
}

export function getInMemoryWish(slug) {
  if (!global.inMemoryWishesStore) {
    global.inMemoryWishesStore = new Map();
    sampleWishes.forEach((w) => {
      global.inMemoryWishesStore.set(w.slug, w);
    });
  }

  const wish = global.inMemoryWishesStore.get(slug) || sampleWishes.find((w) => w.slug === slug);
  if (wish) {
    wish.views = (wish.views || 0) + 1;
    return wish;
  }
  return null;
}

export function getAllInMemoryWishes() {
  if (!global.inMemoryWishesStore) {
    global.inMemoryWishesStore = new Map();
    sampleWishes.forEach((w) => {
      global.inMemoryWishesStore.set(w.slug, w);
    });
  }
  return Array.from(global.inMemoryWishesStore.values());
}

export function updateInMemoryWish(slug, updateData) {
  if (!global.inMemoryWishesStore) {
    global.inMemoryWishesStore = new Map();
    sampleWishes.forEach((w) => {
      global.inMemoryWishesStore.set(w.slug, w);
    });
  }
  const existing = global.inMemoryWishesStore.get(slug);
  if (existing) {
    const updated = { ...existing, ...updateData };
    global.inMemoryWishesStore.set(slug, updated);
    return updated;
  }
  return null;
}

export function deleteInMemoryWish(slug) {
  if (!global.inMemoryWishesStore) {
    global.inMemoryWishesStore = new Map();
    sampleWishes.forEach((w) => {
      global.inMemoryWishesStore.set(w.slug, w);
    });
  }
  return global.inMemoryWishesStore.delete(slug);
}

export function deleteAllInMemoryWishes() {
  if (!global.inMemoryWishesStore) {
    global.inMemoryWishesStore = new Map();
  } else {
    global.inMemoryWishesStore.clear();
  }
}

