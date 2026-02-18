import { searchBooks } from './api/openLibrary.js';
import { createFavoritesStore } from './store/favorites.js';
import { createThemeStore } from './store/theme.js';
import { debounce } from './utils/debounce.js';
import { renderBooksGrid, setStatus, setMeta } from './ui/render.js';

const STATUS = {
  idle: 'idle',
  loading: 'loading',
  error: 'error'
};

function normalizeQuery(value) {
  return String(value ?? '').trim();
}

function toLower(value) {
  return String(value ?? '').toLowerCase();
}

function isIncluded(haystack, needle) {
  return toLower(haystack).includes(toLower(needle));
}

export function createApp(doc) {
  const queryInput = doc.getElementById('queryInput');
  const authorInput = doc.getElementById('authorInput');
  const searchBtn = doc.getElementById('searchBtn');
  const liveSearchToggle = doc.getElementById('liveSearchToggle');

  const resultsEl = doc.getElementById('results');
  const favoritesEl = doc.getElementById('favorites');
  const statusEl = doc.getElementById('status');
  const resultsMetaEl = doc.getElementById('resultsMeta');
  const favoritesMetaEl = doc.getElementById('favoritesMeta');

  const themeToggle = doc.getElementById('themeToggle');

  const favoritesStore = createFavoritesStore(window.localStorage);
  const themeStore = createThemeStore(window.localStorage);

  const state = {
    status: STATUS.idle,
    lastQuery: '',
    lastAuthor: '',
    books: [],
    favorites: favoritesStore.getAll(),
    theme: themeStore.get()
  };

  function applyTheme(theme) {
    doc.body.dataset.theme = theme;
    const icon = themeToggle?.querySelector('img');
    if (icon) {
      icon.src = theme === 'dark' ? 'assets/sun.svg' : 'assets/moon.svg';
    }
  }

  function updateFavoritesUI() {
    const favorites = favoritesStore.getAll();
    state.favorites = favorites;
    setMeta(favoritesMetaEl, favorites.length ? `${favorites.length} saved` : 'No favorites yet');

    renderBooksGrid({
      root: favoritesEl,
      books: favorites,
      favoritesSet: favoritesStore.getKeySet(),
      mode: 'favorites',
      onToggleFavorite: handleToggleFavorite
    });
  }

  function updateResultsUI() {
    const keySet = favoritesStore.getKeySet();

    const authorFilter = normalizeQuery(authorInput.value);
    const filtered =
      authorFilter.length === 0
        ? state.books
        : state.books.filter((b) => {
            const authors = (b.author_name ?? []).join(', ');
            return isIncluded(authors, authorFilter);
          });

    setMeta(resultsMetaEl, filtered.length ? `${filtered.length} shown` : '');

    renderBooksGrid({
      root: resultsEl,
      books: filtered,
      favoritesSet: keySet,
      mode: 'results',
      onToggleFavorite: handleToggleFavorite
    });
  }

  function handleToggleFavorite(book) {
    if (favoritesStore.has(book.key)) {
      favoritesStore.remove(book.key);
    } else {
      favoritesStore.add(book);
    }

    updateFavoritesUI();
    updateResultsUI();
  }

  function validateInputs() {
    const q = normalizeQuery(queryInput.value);
    if (!q) {
      setStatus(statusEl, 'Введите запрос', 'warn');
      state.status = STATUS.idle;
      return { ok: false };
    }
    return { ok: true, q };
  }

  async function runSearch() {
    const { ok, q } = validateInputs();
    if (!ok) return;

    const author = normalizeQuery(authorInput.value);

    state.status = STATUS.loading;
    setStatus(statusEl, 'Loading...', 'info');
    resultsEl.innerHTML = '';
    setMeta(resultsMetaEl, '');

    try {
      const books = await searchBooks({ query: q, author });
      state.books = books;
      state.lastQuery = q;
      state.lastAuthor = author;

      if (!books.length) {
        setStatus(statusEl, 'Ничего не найдено', 'warn');
      } else {
        setStatus(statusEl, '', 'info');
      }

      updateResultsUI();
    } catch (err) {
      //Network error / API error
      state.status = STATUS.error;
      state.books = [];
      resultsEl.innerHTML = '';
      setMeta(resultsMetaEl, '');
      setStatus(statusEl, 'Ошибка сети', 'error');
      //eslint-disable-next-line no-console
      console.error(err);
    }
  }

  const runSearchDebounced = debounce(() => {
    if (!liveSearchToggle.checked) return;
    runSearch();
  }, 400);

  //Initial UI
  applyTheme(state.theme);
  updateFavoritesUI();
  setStatus(statusEl, 'Введите запрос', 'muted');

  //Events
  searchBtn?.addEventListener('click', () => runSearch());
  queryInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runSearch();
  });

  queryInput?.addEventListener('input', () => runSearchDebounced());
  authorInput?.addEventListener('input', () => {
    //Author affects both API query and local results filtering
    runSearchDebounced();
    updateResultsUI();
  });

  liveSearchToggle?.addEventListener('change', () => {
    if (liveSearchToggle.checked) runSearchDebounced();
  });

  themeToggle?.addEventListener('click', () => {
    const next = themeStore.toggle();
    state.theme = next;
    applyTheme(next);
  });
}