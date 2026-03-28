import type { Student } from '../types';
import { fetchClient } from './apiClient';

const GRADES = ['9th Grade', '10th Grade', '11th Grade', '12th Grade'] as const;

/** randomuser.me caps a single request at 5,000 results. */
export const RANDOMUSER_MAX_PER_REQUEST = 5000;

type RandomUserResponse = {
  results: Array<{
    login: { uuid: string };
    name: { first: string; last: string };
    email: string;
    location: { country: string };
    picture: { medium: string };
  }>;
};

function mapUserToStudent(user: RandomUserResponse['results'][number]): Student {
  const randomGrade = GRADES[Math.floor(Math.random() * GRADES.length)];
  const randomGPA = Number((Math.random() * 2 + 2).toFixed(2));

  return {
    id: user.login.uuid,
    firstName: user.name.first,
    lastName: user.name.last,
    email: user.email,
    country: user.location.country,
    avatar: user.picture.medium,
    grade: randomGrade,
    gpa: randomGPA,
  };
}

async function fetchRandomUserBatch(results: number): Promise<Student[]> {
  const safe = Math.min(Math.max(1, results), RANDOMUSER_MAX_PER_REQUEST);
  const data = await fetchClient<RandomUserResponse>(
    `https://randomuser.me/api/?results=${safe}&inc=login,name,email,location,picture&noinfo`,
  );
  return data.results.map(mapUserToStudent);
}

/**
 * Fetches student profiles from randomuser.me. For counts above 5,000, runs parallel batched requests
 * (suitable for virtualization demos up to 10k+ rows).
 */
export const fetchStudents = async (count: number = 1000): Promise<Student[]> => {
  const total = Math.max(1, Math.floor(count));
  const batches: Promise<Student[]>[] = [];
  let remaining = total;

  while (remaining > 0) {
    const chunk = Math.min(remaining, RANDOMUSER_MAX_PER_REQUEST);
    batches.push(fetchRandomUserBatch(chunk));
    remaining -= chunk;
  }

  const parts = await Promise.all(batches);
  return parts.flat();
};
