import type { Student } from '../types';
import { fetchClient } from './apiClient';

const GRADES = ['9th Grade', '10th Grade', '11th Grade', '12th Grade'];

// We map randomuser.me response to our Student model
export const fetchStudents = async (count: number = 1000): Promise<Student[]> => {
  const data = await fetchClient<any>(`https://randomuser.me/api/?results=${count}&inc=login,name,email,location,picture&noinfo`);
  
  return data.results.map((user: any) => {
    // Inject mock grades and GPAs since API doesn't have them
    const randomGrade = GRADES[Math.floor(Math.random() * GRADES.length)];
    const randomGPA = Number((Math.random() * 2 + 2).toFixed(2)); // Between 2.00 and 4.00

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
  });
};
