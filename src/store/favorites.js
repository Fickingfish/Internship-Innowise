import { toArray } from '../utils/helpers.js';

const STORAGE_KEY = 'bookCatalog:favorites';

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function normalizeBook(book) {
  return {
    key: String(book?.key ?? ''),
    title: String(book?.title ?? ''),
    author_name: toArray(book?.author_name).map(String),
    first_publish_year: book?.first_publish_year ?? null,
    cover_i: book?.cover_i ?? null
  };
}

export function createFavoritesStore(storage) {
  let cache = null;

  function readAll() {
    if (cache !== null) return cache;

    const raw = storage.getItem(STORAGE_KEY);
    const parsed = safeJsonParse(raw, []);
    const books = toArray(parsed).map(normalizeBook).filter((b) => b.key);

    // Ensure uniqueness by key
    const map = new Map();
    for (const b of books) map.set(b.key, b);
    cache = Array.from(map.values());
    return Array.from(map.values());
  }

  function writeAll(books) {
    storage.setItem(STORAGE_KEY, JSON.stringify(books));
    cache = books;
  }

  return {
    getAll() {
      return readAll();
    },
    getKeySet() {
      return new Set(readAll().map((b) => b.key));
    },
    has(key) {
      const k = String(key ?? '');
      return readAll().some((b) => b.key === k);
    },
    add(book) {
      const b = normalizeBook(book);
      if (!b.key) return;
      const all = readAll();
      if (all.some((x) => x.key === b.key)) return;
      all.unshift(b);
      writeAll(all);
    },
    remove(key) {
      const k = String(key ?? '');
      const all = readAll().filter((b) => b.key !== k);
      writeAll(all);
    }
  };
}