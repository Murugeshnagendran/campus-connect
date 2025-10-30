'use client';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { generateStudentPerformanceSummary } from '@/ai/flows/generate-student-performance-summary';
import { Input } from '@/components/ui/input';
import type { Student, Attendance } from '@/lib/types';
import { formatGrade } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  BrainCircuit,
  Calendar,
  GraduationCap,
  Mail,
  RefreshCw,
  User,
  Save,
  Pencil,
} from 'lucide-react';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

type PerformanceData = {
  subjectId: string;
  subject: string;
  internal: number;
  external: number;
  total: number;
};

interface StudentDetailsClientProps {
  student: Student;
  attendance?: Attendance;
  performanceData: PerformanceData[];
}

export function StudentDetailsClient({
  student: initialStudent,
  attendance: initialAttendance,
  performanceData: initialPerformanceData,
}: StudentDetailsClientProps) {
  const [student, setStudent] = React.useState(initialStudent);
  const [attendance, setAttendance] = React.useState(initialAttendance);
  const [performanceData, setPerformanceData] = React.useState(initialPerformanceData);

  const [summary, setSummary] = React.useState('');
  const [isLoadingSummary, setIsLoadingSummary] = React.useState(false);
  const [isEditing, setIsEditing] = React.useState(false);
  const { toast } = useToast();

  const handleAttendanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPercentage = Number(e.target.value);
    setAttendance(prev => ({...prev!, studentId: student.id, percentage: newPercentage}));
  };

  const handleMarksChange = (subjectId: string, markType: 'internal' | 'external', value: number) => {
    setPerformanceData(prevData => prevData.map(p => {
      if (p.subjectId === subjectId) {
        const updatedPerf = { ...p, [markType]: value };
        updatedPerf.total = updatedPerf.internal + updatedPerf.external;
        return updatedPerf;
      }
      return p;
    }));
  };

  const handleSaveChanges = () => {
    // Here you would typically make an API call to save the data.
    // For this demo, we'll just show a toast message.
    console.log("Saving data:", { attendance, performanceData });
    toast({
      title: 'Changes Saved',
      description: "The student's records have been updated.",
    });
    setIsEditing(false);
  };


  const handleGenerateSummary = async () => {
    setIsLoadingSummary(true);
    setSummary('');

    try {
      const marksRecord: Record<string, { internal: number; external: number }> = {};
      performanceData.forEach(p => {
        marksRecord[p.subject] = { internal: p.internal, external: p.external };
      });

      const input = {
        studentName: student.name,
        studentId: student.id,
        academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`,
        subjects: performanceData.map(p => p.subject),
        marks: marksRecord,
        attendancePercentage: attendance?.percentage ?? 0,
      }

      const result = await generateStudentPerformanceSummary(input);
      setSummary(result.summary);
    } catch (error) {
      console.error('Failed to generate summary:', error);
      toast({
        title: 'Error',
        description: 'Could not generate AI summary. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingSummary(false);
    }
  };


  return (
    <div className="grid gap-4 md:gap-8">
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback className="text-2xl">
                {student.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-3xl font-headline">
                {student.name}
              </CardTitle>
              <CardDescription className="text-base">
                {student.rollNo}
              </CardDescription>
            </div>
          </div>
          <div className="grid grid-cols-2 md:flex gap-2 text-sm text-muted-foreground w-full md:w-auto">
             <div className="flex items-center gap-2"> <Mail className="w-4 h-4"/> {student.email} </div>
             <div className="flex items-center gap-2"> <GraduationCap className="w-4 h-4"/> {student.department}</div>
             <div className="flex items-center gap-2"> <User className="w-4 h-4"/> Year {student.year}</div>
             <div className="flex items-center gap-2"> <Calendar className="w-4 h-4"/> Attendance: 
                {isEditing ? (
                    <Input type="number" value={attendance?.percentage ?? 0} onChange={handleAttendanceChange} className="w-20 h-8" />
                ) : (
                    <span className="font-semibold text-foreground">{attendance?.percentage ?? 'N/A'}%</span>
                )}
             </div>
          </div>
        </CardHeader>
        <CardContent>
            {isEditing ? (
                 <Button onClick={handleSaveChanges} size="sm">
                    <Save className="mr-2 h-4 w-4" /> Save Changes
                </Button>
            ) : (
                <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                    <Pencil className="mr-2 h-4 w-4" /> Edit Records
                </Button>
            )}
        </CardContent>
      </Card>
      <Tabs defaultValue="marks">
        <TabsList>
          <TabsTrigger value="marks">Marks</TabsTrigger>
          <TabsTrigger value="performance">Performance Graph</TabsTrigger>
          <TabsTrigger value="ai_summary">AI Summary</TabsTrigger>
        </TabsList>
        <TabsContent value="marks">
          <Card>
            <CardHeader>
              <CardTitle>Marksheet</CardTitle>
              <CardDescription>
                Detailed marks for each subject.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead className="text-center">Internal</TableHead>
                    <TableHead className="text-center">External</TableHead>
                    <TableHead className="text-center">Total</TableHead>
                    <TableHead className="text-right">Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {performanceData.map((perf) => (
                    <TableRow key={perf.subjectId}>
                      <TableCell className="font-medium">
                        {perf.subject}
                      </TableCell>
                      <TableCell className="text-center">
                        {isEditing ? (
                            <Input type="number" value={perf.internal} onChange={(e) => handleMarksChange(perf.subjectId, 'internal', Number(e.target.value))} className="w-20 h-8 mx-auto" />
                        ) : perf.internal}
                      </TableCell>
                      <TableCell className="text-center">
                        {isEditing ? (
                            <Input type="number" value={perf.external} onChange={(e) => handleMarksChange(perf.subjectId, 'external', Number(e.target.value))} className="w-20 h-8 mx-auto" />
                        ) : perf.external}
                      </TableCell>
                      <TableCell className="text-center font-bold">
                        {perf.total}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant={perf.total < 60 ? "destructive" : "secondary"}>{formatGrade(perf.total)}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Graph</CardTitle>
              <CardDescription>
                Total marks visualization across subjects.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={performanceData}>
                  <XAxis
                    dataKey="subject"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <Tooltip
                    cursor={{ fill: 'hsla(var(--primary), 0.1)' }}
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      borderColor: 'hsl(var(--border))',
                    }}
                  />
                  <Bar
                    dataKey="total"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="ai_summary">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                AI Performance Summary
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGenerateSummary}
                  disabled={isLoadingSummary}
                >
                  <RefreshCw
                    className={`mr-2 h-4 w-4 ${
                      isLoadingSummary ? 'animate-spin' : ''
                    }`}
                  />
                  Generate
                </Button>
              </CardTitle>
              <CardDescription>
                An AI-generated summary of the student's performance,
                strengths, and weaknesses.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none p-6 border rounded-lg bg-muted/30 min-h-[200px]">
                {isLoadingSummary && (
                   <div className="space-y-2">
                     <Skeleton className="h-4 w-4/5" />
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-3/5" />
                     <Skeleton className="h-4 w-4/5" />
                   </div>
                )}
                {summary ? (
                    summary.split('\n').map((line, index) => <p key={index}>{line}</p>)
                ) : !isLoadingSummary ? (
                  <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full min-h-[150px]">
                    <BrainCircuit className="w-12 h-12 mb-4" />
                    <p className="font-medium">
                      Click 'Generate' to get an AI-powered performance analysis.
                    </p>
                  </div>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
