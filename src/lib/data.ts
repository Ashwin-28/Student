import type { Student, Course, Enrollment } from './types';

export const students: Student[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', avatar: 'https://picsum.photos/seed/student-1/100/100', enrollmentDate: '2023-09-01' },
  { id: '2', name: 'Bob Williams', email: 'bob@example.com', avatar: 'https://picsum.photos/seed/student-2/100/100', enrollmentDate: '2023-09-01' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', avatar: 'https://picsum.photos/seed/student-3/100/100', enrollmentDate: '2023-09-02' },
  { id: '4', name: 'Diana Miller', email: 'diana@example.com', avatar: 'https://picsum.photos/seed/student-4/100/100', enrollmentDate: '2023-09-03' },
  { id: '5', name: 'Ethan Davis', email: 'ethan@example.com', avatar: 'https://picsum.photos/seed/student-5/100/100', enrollmentDate: '2023-09-03' },
  { id: '6', name: 'Fiona Garcia', email: 'fiona@example.com', avatar: 'https://picsum.photos/seed/student-6/100/100', enrollmentDate: '2023-09-04' },
];

export const courses: Course[] = [
  { id: 'C001', code: 'CS101', name: 'Introduction to Computer Science', description: 'Fundamentals of programming and computer science.', credits: 3 },
  { id: 'C002', code: 'MA202', name: 'Calculus II', description: 'Advanced topics in differential and integral calculus.', credits: 4 },
  { id: 'C003', code: 'PY101', name: 'General Physics I', description: 'Mechanics, heat, and sound.', credits: 4 },
  { id: 'C004', code: 'EN105', name: 'English Composition', description: 'Developing writing skills for academic and professional contexts.', credits: 3 },
  { id: 'C005', code: 'HI210', name: 'World History', description: 'A survey of world history from ancient civilizations to the modern era.', credits: 3 },
];

export const enrollments: Enrollment[] = [
  { studentId: '1', courseId: 'C001', grade: 'A', attendance: 95 },
  { studentId: '1', courseId: 'C002', grade: 'B', attendance: 92 },
  { studentId: '2', courseId: 'C001', grade: 'B', attendance: 88 },
  { studentId: '2', courseId: 'C003', grade: 'C', attendance: 90 },
  { studentId: '3', courseId: 'C004', grade: 'A', attendance: 98 },
  { studentId: '3', courseId: 'C005', grade: 'B', attendance: 91 },
  { studentId: '4', courseId: 'C001', grade: 'C', attendance: 85 },
  { studentId: '4', courseId: 'C002', grade: 'B', attendance: 93 },
  { studentId: '4', courseId: 'C003', grade: 'In Progress', attendance: 89 },
  { studentId: '5', courseId: 'C001', grade: 'A', attendance: 99 },
  { studentId: '5', courseId: 'C004', grade: 'In Progress', attendance: 94 },
  { studentId: '6', courseId: 'C005', grade: 'B', attendance: 96 },
];
