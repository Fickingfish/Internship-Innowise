const STORAGE_KEY = 'bookCatalog:theme';

function normalizeTheme(value) {
  const v = String(value ?? '').toLowerCase();
  if (v === 'dark') return 'dark';
  return 'light';
}

export function createThemeStore(storage) {
  return {
    get() {
      return normalizeTheme(storage.getItem(STORAGE_KEY) || 'light');
    },
    set(theme) {
      const t = normalizeTheme(theme);
      storage.setItem(STORAGE_KEY, t);
      return t;
    },
    toggle() {
      const current = normalizeTheme(storage.getItem(STORAGE_KEY) || 'light');
      const next = current === 'dark' ? 'light' : 'dark';
      storage.setItem(STORAGE_KEY, next);
      return next;
    }
  };
}
