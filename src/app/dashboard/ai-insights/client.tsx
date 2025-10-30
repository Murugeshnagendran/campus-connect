"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AlertCircle, RefreshCw, Sparkles, UserCheck } from 'lucide-react';
import { identifyAtRiskStudents, IdentifyAtRiskStudentsOutput } from '@/ai/flows/identify-at-risk-students';
import { students, marks, attendance } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function AIInsightsClient() {
    const [atRiskStudents, setAtRiskStudents] = React.useState<IdentifyAtRiskStudentsOutput['atRiskStudents']>([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [analysisDone, setAnalysisDone] = React.useState(false);
    const { toast } = useToast();

    const handleIdentify = async () => {
        setIsLoading(true);
        setAtRiskStudents([]);
        try {
            const studentRecords = students.map(student => {
                const studentMarks = marks.filter(m => m.studentId === student.id);
                const studentAttendance = attendance.find(a => a.studentId === student.id);
                const grades = studentMarks.map(m => ({ total: m.internal + m.external }));
                return {
                    name: student.name,
                    rollNumber: student.rollNo,
                    grades: grades,
                    attendance: studentAttendance?.percentage
                }
            })

            const result = await identifyAtRiskStudents({ studentRecords: JSON.stringify(studentRecords) });
            setAtRiskStudents(result.atRiskStudents);
        } catch (error) {
            console.error(error);
            toast({
                title: 'Error',
                description: 'Could not run AI analysis. Please try again.',
                variant: 'destructive',
              });
        } finally {
            setIsLoading(false);
            setAnalysisDone(true);
        }
    };

  return (
    <div className="space-y-6">
      <div>
        <Button onClick={handleIdentify} disabled={isLoading} size="lg">
          <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          {isLoading ? 'Analyzing Data...' : 'Identify At-Risk Students'}
        </Button>
      </div>

      {isLoading && (
        <div className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
        </div>
      )}

      {!isLoading && analysisDone && (
        atRiskStudents.length > 0 ? (
          <div>
            <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle className="font-headline">Analysis Complete</AlertTitle>
                <AlertDescription>
                    Found {atRiskStudents.length} student(s) who may need additional support.
                </AlertDescription>
            </Alert>
            <div className="mt-4 rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Reason for Concern</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {atRiskStudents.map((student, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell>{student.rollNumber}</TableCell>
                      <TableCell>{student.reason}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        ) : (
            <Alert variant="default" className="bg-primary/10 border-primary/20">
                <UserCheck className="h-4 w-4 text-primary" />
                <AlertTitle className="font-headline text-primary">All Clear!</AlertTitle>
                <AlertDescription className="text-primary/80">
                    The AI analysis did not identify any students as at-risk based on the current data.
                </AlertDescription>
            </Alert>
        )
      )}

      {!isLoading && !analysisDone && (
        <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg">
            <Sparkles className="mx-auto h-12 w-12" />
            <h3 className="mt-4 text-lg font-medium">Ready for analysis</h3>
            <p>Click the button to let our AI assistant analyze student data and highlight those who might need attention.</p>
        </div>
      )}
    </div>
  );
}
