import type { Student, Subject, Mark, Attendance } from './types';
import { placeholderImages } from './placeholder-images.json';

export const students: Student[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    rollNo: 'S001',
    email: 'alice.j@school.edu',
    department: 'Computer Science',
    year: 2,
    avatar: placeholderImages.find(p => p.id === "1")?.imageUrl ?? '',
  },
  {
    id: '2',
    name: 'Bob Williams',
    rollNo: 'S002',
    email: 'bob.w@school.edu',
    department: 'Computer Science',
    year: 2,
    avatar: placeholderImages.find(p => p.id === "2")?.imageUrl ?? '',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    rollNo: 'S003',
    email: 'charlie.b@school.edu',
    department: 'Electrical Engineering',
    year: 3,
    avatar: placeholderImages.find(p => p.id === "3")?.imageUrl ?? '',
  },
  {
    id: '4',
    name: 'Diana Prince',
    rollNo: 'S004',
    email: 'diana.p@school.edu',
    department: 'Mechanical Engineering',
    year: 1,
    avatar: placeholderImages.find(p => p.id === "4")?.imageUrl ?? '',
  },
   {
    id: '5',
    name: 'Ethan Hunt',
    rollNo: 'S005',
    email: 'ethan.h@school.edu',
    department: 'Computer Science',
    year: 2,
    avatar: placeholderImages.find(p => p.id === "5")?.imageUrl ?? '',
  },
  {
    id: '6',
    name: 'Fiona Glenanne',
    rollNo: 'S006',
    email: 'fiona.g@school.edu',
    department: 'Computer Science',
    year: 2,
    avatar: placeholderImages.find(p => p.id === "6")?.imageUrl ?? '',
  },
];

export const subjects: Subject[] = [
  { id: 'CS101', name: 'Introduction to Programming', department: 'Computer Science', year: 1 },
  { id: 'CS201', name: 'Data Structures', department: 'Computer Science', year: 2 },
  { id: 'CS202', name: 'Algorithms', department: 'Computer Science', year: 2 },
  { id: 'EE301', name: 'Digital Circuits', department: 'Electrical Engineering', year: 3 },
  { id: 'ME101', name: 'Engineering Mechanics', department: 'Mechanical Engineering', year: 1 },
];

export const marks: Mark[] = [
  // Alice Johnson
  { studentId: '1', subjectId: 'CS201', internal: 85, external: 78 },
  { studentId: '1', subjectId: 'CS202', internal: 90, external: 82 },
  // Bob Williams
  { studentId: '2', subjectId: 'CS201', internal: 72, external: 65 },
  { studentId: '2', subjectId: 'CS202', internal: 68, external: 55 },
  // Charlie Brown
  { studentId: '3', subjectId: 'EE301', internal: 92, external: 88 },
  // Diana Prince
  { studentId: '4', subjectId: 'ME101', internal: 78, external: 70 },
  // Ethan Hunt - At risk
  { studentId: '5', subjectId: 'CS201', internal: 55, external: 45 },
  { studentid: '5', subjectId: 'CS202', internal: 60, external: 50 },
  // Fiona Glenanne
  { studentId: '6', subjectId: 'CS201', internal: 95, external: 92 },
  { studentId: '6', subjectId: 'CS202', internal: 88, external: 91 },
];

export const attendance: Attendance[] = [
  { studentId: '1', percentage: 95 },
  { studentId: '2', percentage: 80 },
  { studentId: '3', percentage: 98 },
  { studentId: '4', percentage: 85 },
  { studentId: '5', percentage: 70 }, // At risk
  { studentId: '6', percentage: 92 },
];
