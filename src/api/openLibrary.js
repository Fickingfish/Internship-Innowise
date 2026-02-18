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
  const q = String(query ?? '').trim();
  const authorValue = String(author ?? '').trim();

  async function runSingleSearch(qValue) {
    const params = new URLSearchParams();
    params.set('q', qValue);
    if (authorValue) {
      // Optional server-side author filter
      params.set('author', authorValue);
    }
    // Keep payload smaller
    params.set('limit', '40');

    const url = `${API_BASE}/search.json?${params.toString()}`;
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) {
      throw new Error(`Open Library error: ${res.status}`);
    }

    const data = await res.json();
    const docs = Array.isArray(data?.docs) ? data.docs : [];
    return docs;
  }

  // First try with full query
  let docs = await runSingleSearch(q);

  // Fallback: if nothing found and query is long, try a shorter prefix
  if ((!docs || docs.length === 0) && q.length > 3) {
    const fallback = q.slice(0, 3);
    docs = await runSingleSearch(fallback);
  }

  // Filter out invalid keys; key is required for favorites identity
  return docs.map(pickBook).filter((b) => b.key);
}