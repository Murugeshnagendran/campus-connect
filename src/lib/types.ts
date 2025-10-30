export type Student = {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  department: string;
  year: number;
  avatar?: string;
};

export type Subject = {
  id: string;
  name:string;
  department: string;
  year: number;
};

export type Mark = {
  studentId: string;
  subjectId: string;
  internal: number;
  external: number;
};

export type Attendance = {
  studentId: string;
  percentage: number;
};
