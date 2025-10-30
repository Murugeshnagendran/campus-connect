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

  const performanceData = studentMarks.map((mark) => {
    const subject = subjects.find((s) => s.id === mark.subjectId);
    return {
      subject: subject?.name ?? 'Unknown',
      internal: mark.internal,
      external: mark.external,
      total: mark.internal + mark.external,
    };
  });
  
  return <StudentDetailsClient student={student} attendance={studentAttendance} performanceData={performanceData} />;
}
