import type { NewsItem, Holiday, Book } from '../types';
import { fetchClient } from './apiClient';

// Mocked Education News
export const fetchNews = async (): Promise<NewsItem[]> => {
  return [
    {
      id: '1',
      title: 'New AI integration announced for public schools starting next fall',
      description: 'The national education board has issued a directive to include AI literacy in standard curriculums.',
      source: 'Education Weekly',
      url: '#',
      publishedAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: '2',
      title: 'EduStream platform reaches 5,000 schools globally',
      description: 'The premier SaaS application has changed how administrators oversee staff and student metrics.',
      source: 'TechCrunch',
      url: '#',
      publishedAt: new Date(Date.now() - 7200000).toISOString()
    },
    {
      id: '3',
      title: 'Budget increases for local STEM programs expected to pass',
      description: 'A 15% increase in funding will allow schools to purchase updated laboratory equipment.',
      source: 'Local Times',
      url: '#',
      publishedAt: new Date(Date.now() - 86400000).toISOString()
    }
  ];
};

// Mocked Calendarific API Holidays
export const fetchHolidays = async (): Promise<Holiday[]> => {
  return [
    { id: 'h1', name: 'Spring Break', date: '2026-04-10', description: 'School closed for a week' },
    { id: 'h2', name: 'Memorial Day', date: '2026-05-25', description: 'Federal Holiday' },
    { id: 'h3', name: 'Teacher Planning Day', date: '2026-06-05', description: 'No classes for students' },
  ];
};

// OpenLibrary API integration (fetching Harry Potter books as mock for library widget)
export const fetchLibraryStatus = async (): Promise<Book[]> => {
  try {
    const data = await fetchClient<any>('https://openlibrary.org/search.json?q=harry+potter&limit=5');
    return data.docs.map((doc: any, index: number) => ({
      id: doc.key,
      title: doc.title,
      author: doc.author_name ? doc.author_name[0] : 'Unknown',
      coverId: doc.cover_i,
      available: index % 2 === 0, // Mock half of them as available
    }));
  } catch (err) {
    console.error('Library fetch failed, returning static mock:', err);
    return [
      { id: 'b1', title: 'Calculus Early Transcendentals', author: 'James Stewart', available: true },
      { id: 'b2', title: 'Biology: The Unity and Diversity of Life', author: 'Cecie Starr', available: false },
    ];
  }
};
