export type Student = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  enrollmentDate: string;
};

export type Course = {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
};

export type Enrollment = {
  studentId: string;
  courseId: string;
  grade: 'A' | 'B' | 'C' | 'D' | 'F' | 'In Progress';
  attendance: number; // percentage
};
