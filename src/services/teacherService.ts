import type { Teacher } from '../types';
import { fetchClient } from './apiClient';

export const fetchTeachers = async (): Promise<Teacher[]> => {
  const data = await fetchClient<any[]>('https://jsonplaceholder.typicode.com/users');
  
  // JSONPlaceholder users don't have avatars, departments, so we mock those
  const departments = ['Mathematics', 'Science', 'English', 'History', 'Physical Education'];

  return data.map((user, index) => ({
    id: user.id.toString(),
    name: user.name,
    email: user.email,
    department: departments[index % departments.length],
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`,
  }));
};
