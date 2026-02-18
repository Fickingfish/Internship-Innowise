const API_BASE = 'https://openlibrary.org';

function toArray(value) {
  return Array.isArray(value) ? value : [];
}

function pickBook(doc) {
  return {
    key: doc?.key ?? '',
    title: doc?.title ?? 'Untitled',
    author_name: toArray(doc?.author_name),
    first_publish_year: doc?.first_publish_year ?? null,
    cover_i: doc?.cover_i ?? null
  };
}


//Searches books via Open Library Search API.
export async function searchBooks({ query, author }) {
  const params = new URLSearchParams();
  params.set('q', String(query ?? '').trim());
  if (String(author ?? '').trim()) {
    params.set('author', String(author).trim());
  }

  const url = `${API_BASE}/search.json?${params.toString()}`;
  const res = await fetch(url, { method: 'GET' });
  if (!res.ok) {
    throw new Error(`Open Library error: ${res.status}`);
  }

  const data = await res.json();
  const docs = Array.isArray(data?.docs) ? data.docs : [];

  //Filter out invalid keys; key is required for favorites identity
  return docs.map(pickBook).filter((b) => b.key);
}