const COVER_BASE = 'https://covers.openlibrary.org/b/id/';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function safeText(value, fallback = '') {
  const v = String(value ?? '').trim();
  return v || fallback;
}

function formatAuthors(list) {
  if (!Array.isArray(list) || list.length === 0) return 'Unknown author';
  return list.join(', ');
}

function formatYear(year) {
  if (!year) return '—';
  return String(year);
}

function getCoverUrl(coverId) {
  if (!coverId) return null;
  return `${COVER_BASE}${coverId}.jpg`;
}

function createCover(coverId) {
  const url = getCoverUrl(coverId);
  if (!url) {
    const placeholder = el('div', 'cover cover--placeholder');
    placeholder.textContent = 'No cover';
    return placeholder;
  }

  const img = el('img', 'cover');
  img.loading = 'lazy';
  img.decoding = 'async';
  img.alt = '';
  img.src = url;
  img.addEventListener('error', () => {
    // Fallback when cover URL is broken
    const placeholder = el('div', 'cover cover--placeholder', 'No cover');
    img.replaceWith(placeholder);
  });
  return img;
}

function createBookCard({ book, isFavorite, mode, onToggleFavorite }) {
  const card = el('article', 'card');

  const media = el('div', 'card__media');
  media.appendChild(createCover(book.cover_i));

  const body = el('div', 'card__body');
  const title = el('h3', 'card__title', safeText(book.title, 'Untitled'));
  const meta = el('div', 'card__meta');
  const authors = el('div', 'card__authors', formatAuthors(book.author_name));
  const year = el('div', 'card__year', `Year: ${formatYear(book.first_publish_year)}`);
  meta.append(authors, year);

  const actions = el('div', 'card__actions');

  const btn = el('button', 'btn btn--small');
  btn.type = 'button';
  btn.dataset.key = book.key;
  btn.textContent =
    mode === 'favorites' ? 'Remove' : isFavorite ? 'In favorites' : 'Add to favorites';
  btn.disabled = mode !== 'favorites' && isFavorite;

  btn.addEventListener('click', () => onToggleFavorite(book));

  actions.appendChild(btn);

  body.append(title, meta, actions);
  card.append(media, body);

  return card;
}

export function renderBooksGrid({ root, books, favoritesSet, mode, onToggleFavorite }) {
  root.innerHTML = '';

  if (!books || books.length === 0) {
    const empty = el('div', 'empty');
    empty.textContent = mode === 'favorites' ? 'No favorites yet' : 'No results';
    root.appendChild(empty);
    return;
  }

  // Add special class for favorites grid
  if (mode === 'favorites') {
    root.classList.add('grid--favorites');
  } else {
    root.classList.remove('grid--favorites');
  }

  const frag = document.createDocumentFragment();
  for (const book of books) {
    const isFav = favoritesSet?.has?.(book.key) ?? false;
    frag.appendChild(createBookCard({ book, isFavorite: isFav, mode, onToggleFavorite }));
  }
  root.appendChild(frag);
}

export function setStatus(root, text, tone = 'info') {
  root.textContent = text || '';
  root.dataset.tone = tone;
}

export function setMeta(root, text) {
  root.textContent = text || '';
}