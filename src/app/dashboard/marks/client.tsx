'use client';

import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { students, subjects, marks } from '@/lib/data';
import type { Student, Subject, Mark } from '@/lib/types';
import { Save } from 'lucide-react';

type StudentMarks = {
  studentId: string;
  name: string;
  rollNo: string;
  internal: number;
  external: number;
};

export function MarksEntryClient() {
  const [selectedSubjectId, setSelectedSubjectId] = React.useState<string>('');
  const [selectedYear, setSelectedYear] = React.useState<number | null>(null);
  const [studentMarks, setStudentMarks] = React.useState<StudentMarks[]>([]);
  const { toast } = useToast();

  const handleSubjectAndYearChange = (subjectId: string, year: number) => {
    setSelectedSubjectId(subjectId);
    setSelectedYear(year);

    const subject = subjects.find(s => s.id === subjectId);
    if (!subject) return;

    const relevantStudents = students.filter(
      (student) => student.department === subject.department && student.year === year
    );

    const marksData = relevantStudents.map((student) => {
      const existingMark = marks.find(
        (m) => m.studentId === student.id && m.subjectId === subjectId
      );
      return {
        studentId: student.id,
        name: student.name,
        rollNo: student.rollNo,
        internal: existingMark?.internal ?? 0,
        external: existingMark?.external ?? 0,
      };
    });
    setStudentMarks(marksData);
  };

  const handleMarkChange = (studentId: string, markType: 'internal' | 'external', value: number) => {
    setStudentMarks((prevMarks) =>
      prevMarks.map((sm) =>
        sm.studentId === studentId ? { ...sm, [markType]: value } : sm
      )
    );
  };

  const handleSaveChanges = () => {
    // In a real app, this would be an API call to a backend to save the marks.
    // For this demo, we're updating the mock data in memory.
    studentMarks.forEach((sm) => {
      const markIndex = marks.findIndex(
        (m) => m.studentId === sm.studentId && m.subjectId === selectedSubjectId
      );
      if (markIndex !== -1) {
        marks[markIndex].internal = sm.internal;
        marks[markIndex].external = sm.external;
      } else {
        marks.push({
          studentId: sm.studentId,
          subjectId: selectedSubjectId,
          internal: sm.internal,
          external: sm.external,
        });
      }
    });

    toast({
      title: 'Marks Saved',
      description: 'The student marks have been successfully updated.',
    });
  };
  
  const years = [...new Set(subjects.map(s => s.year))].sort();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
            <Select
                onValueChange={(value) => {
                    const subject = subjects.find(s => s.id === value);
                    if (subject) {
                        handleSubjectAndYearChange(subject.id, subject.year);
                    }
                }}
                value={selectedSubjectId}
            >
                <SelectTrigger>
                <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                    {subject.name} ({subject.department} - Year {subject.year})
                    </SelectItem>
                ))}
                </SelectContent>
            </Select>
        </div>
      </div>

      {selectedSubjectId && studentMarks.length > 0 && (
        <div>
            <div className="rounded-md border mt-4">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Roll No.</TableHead>
                    <TableHead>Student Name</TableHead>
                    <TableHead className="text-center">Internal Marks</TableHead>
                    <TableHead className="text-center">External Marks</TableHead>
                    <TableHead className="text-center">Total</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {studentMarks.map((sm) => (
                    <TableRow key={sm.studentId}>
                    <TableCell>{sm.rollNo}</TableCell>
                    <TableCell className="font-medium">{sm.name}</TableCell>
                    <TableCell>
                        <Input
                        type="number"
                        value={sm.internal}
                        onChange={(e) => handleMarkChange(sm.studentId, 'internal', Number(e.target.value))}
                        className="w-24 h-8 mx-auto text-center"
                        />
                    </TableCell>
                    <TableCell>
                        <Input
                        type="number"
                        value={sm.external}
                        onChange={(e) => handleMarkChange(sm.studentId, 'external', Number(e.target.value))}
                        className="w-24 h-8 mx-auto text-center"
                        />
                    </TableCell>
                    <TableCell className="text-center font-bold">
                        {sm.internal + sm.external}
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </div>
            <div className="mt-4 flex justify-end">
                <Button onClick={handleSaveChanges}>
                    <Save className="mr-2 h-4 w-4" />
                    Save All Changes
                </Button>
            </div>
        </div>
      )}

      {!selectedSubjectId && (
        <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg mt-4">
            <p>Please select a subject to start entering marks.</p>
        </div>
      )}
    </div>
  );
}
