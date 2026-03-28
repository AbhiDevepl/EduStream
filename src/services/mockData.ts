import type { NewsItem, Holiday } from '../types';

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'National board pushes AI literacy across K–12 starting next academic year',
    description:
      'Guidelines outline safe classroom use of generative tools and mandatory faculty training blocks.',
    source: 'Education Weekly',
    url: 'https://example.com/news/1',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '2',
    title: 'EduStream-style dashboards see 40% faster principal response times in pilot districts',
    description:
      'Unified attendance, demographics, and resource views reduced escalations compared to siloed spreadsheets.',
    source: 'District Tech Review',
    url: 'https://example.com/news/2',
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: '3',
    title: 'STEM capital grants clear committee with bipartisan support',
    description:
      'Funds target lab modernization and after-school robotics in underserved zip codes.',
    source: 'Policy Brief',
    url: 'https://example.com/news/3',
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export const MOCK_HOLIDAYS: Holiday[] = [
  { id: 'h1', name: 'Spring Break', date: '2026-04-10', description: 'District closed; offices on reduced hours.' },
  { id: 'h2', name: 'Memorial Day', date: '2026-05-25', description: 'Federal holiday — no classes.' },
  { id: 'h3', name: 'Teacher Planning Day', date: '2026-06-05', description: 'Students off; professional development.' },
  { id: 'h4', name: 'Independence Day', date: '2026-07-04', description: 'District closed.' },
];
