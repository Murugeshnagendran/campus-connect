import { students, subjects, marks, attendance } from '@/lib/data';
import { StudentDetailsClient } from './client';
import { notFound } from 'next/navigation';

export default function StudentDetailsPage({
  params,
}: {
  params: { studentId: string };
}) {
  const student = students.find((s) => s.id === params.studentId);

  if (!student) {
    notFound();
  }

  const studentMarks = marks.filter((m) => m.studentId === student.id);
  const studentAttendance = attendance.find((a) => a.studentId === student.id);

  // Show all subjects for the student's department and year, even if they don't have marks yet.
  const relevantSubjects = subjects.filter(s => s.department === student.department && s.year <= student.year);

  const performanceData = relevantSubjects.map((subject) => {
    const mark = studentMarks.find(m => m.subjectId === subject.id);
    return {
      subjectId: subject.id,
      subject: subject.name,
      internal: mark?.internal ?? 0,
      external: mark?.external ?? 0,
      total: (mark?.internal ?? 0) + (mark?.external ?? 0),
    };
  });
  
  return <StudentDetailsClient student={student} attendance={studentAttendance} performanceData={performanceData} />;
}
