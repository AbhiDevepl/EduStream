export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  avatar: string;
  grade: string;
  gpa: number;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  department: string;
  avatar: string;
}

export interface CountryDemographic {
  name: string;
  code: string;
  flag: string;
  currency: string;
  population: number;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  source: string;
  url: string;
  publishedAt: string;
}

export interface Holiday {
  id: string;
  name: string;
  date: string;
  description: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverId?: number;
  available: boolean;
}
