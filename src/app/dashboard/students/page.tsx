
'use client';

import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { students as initialStudents } from '@/lib/data';
import { columns } from './columns';
import { DataTable } from './data-table';
import React from 'react';
import { StudentForm } from './student-form';
import type { Student } from '@/lib/types';

export default function StudentsPage() {
  const [students, setStudents] = React.useState(initialStudents);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [selectedStudent, setSelectedStudent] = React.useState<Student | undefined>(undefined);

  const handleAddStudent = () => {
    setSelectedStudent(undefined);
    setIsFormOpen(true);
  };

  const handleEditStudent = (student: Student) => {
    setSelectedStudent(student);
    setIsFormOpen(true);
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents(students.filter(s => s.id !== studentId));
  };
  
  const handleFormSubmit = (studentData: Student) => {
    if (selectedStudent) {
      // Update existing student
      setStudents(students.map(s => s.id === selectedStudent.id ? {...s, ...studentData} : s));
    } else {
      // Add new student
      const newStudent = { ...studentData, id: (students.length + 1).toString(), avatar: `https://picsum.photos/seed/${studentData.name}/100/100`};
      setStudents([...students, newStudent]);
    }
    setSelectedStudent(undefined);
    setIsFormOpen(false);
  };


  return (
    <>
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle className="font-headline">Students</CardTitle>
                <CardDescription>
                Manage student profiles, view performance, and track progress.
                </CardDescription>
            </div>
            <Button size="sm" className="gap-1" onClick={handleAddStudent}>
                <PlusCircle className="h-4 w-4" />
                Add Student
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <DataTable 
            columns={columns({ onEdit: handleEditStudent, onDelete: handleDeleteStudent })} 
            data={students} 
        />
      </CardContent>
    </Card>
    <StudentForm 
        isOpen={isFormOpen}
        onOpenChange={(isOpen) => {
            if (!isOpen) {
                setSelectedStudent(undefined);
            }
            setIsFormOpen(isOpen);
        }}
        student={selectedStudent}
        onSubmit={handleFormSubmit}
    />
    </>
  );
}
