import type { Book } from '../types';
import { fetchClient } from './apiClient';

type OpenLibrarySearch = {
  docs?: Array<{
    key?: string;
    title?: string;
    author_name?: string[];
    cover_i?: number;
  }>;
};

const FALLBACK: Book[] = [
  { id: 'fallback-1', title: 'Calculus: Early Transcendentals', author: 'James Stewart', available: true },
  { id: 'fallback-2', title: 'Biology: The Unity and Diversity of Life', author: 'Cecie Starr', available: false },
];

function mapDoc(doc: OpenLibrarySearch['docs'][number], index: number): Book {
  return {
    id: doc.key ?? `ol-${index}`,
    title: doc.title ?? 'Unknown title',
    author: doc.author_name?.[0] ?? 'Unknown',
    coverId: doc.cover_i,
    available: index % 3 !== 2,
  };
}

/** Dynamic Open Library search; availability is simulated (catalog has no live circulation). */
export async function fetchLibraryBooks(query = 'education textbooks', limit = 8): Promise<Book[]> {
  const q = encodeURIComponent(query.trim() || 'education');
  try {
    const data = await fetchClient<OpenLibrarySearch>(
      `https://openlibrary.org/search.json?q=${q}&limit=${limit}`
    );
    if (data.docs?.length) {
      return data.docs.map((d, i) => mapDoc(d, i));
    }
  } catch {
    /* fallback */
  }
  return FALLBACK;
}
