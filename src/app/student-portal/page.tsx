'use client'

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
  } from '@/components/ui/avatar';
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
  import { students, subjects, marks, attendance } from '@/lib/data';
  import { formatGrade } from '@/lib/utils';
  import { Badge } from '@/components/ui/badge';
  import { Calendar, GraduationCap, Percent, User } from 'lucide-react';
  
  export default function StudentPortalPage() {
    // Mocking a logged-in student
    const student = students.find((s) => s.id === '2');
    if (!student) return <div>Student not found</div>;
  
    const studentMarks = marks.filter((m) => m.studentId === student.id);
    const studentAttendance = attendance.find((a) => a.studentId === student.id);
  
    const performanceData = studentMarks.map((mark) => {
      const subject = subjects.find((s) => s.id === mark.subjectId);
      const total = mark.internal + mark.external;
      return {
        subject: subject?.name ?? 'Unknown',
        total: total,
        grade: formatGrade(total),
      };
    });
  
    const totalMarks = performanceData.reduce((acc, curr) => acc + curr.total, 0);
    const overallPercentage = (totalMarks / (performanceData.length * 100)) * 100;
  
    return (
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src={student.avatar} alt={student.name} />
              <AvatarFallback className="text-3xl">{student.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-headline font-bold">{student.name}</h1>
              <p className="text-muted-foreground text-lg">{student.rollNo}</p>
            </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-8 mb-8">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Department</CardTitle>
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">{student.department}</div>
                    <p className="text-xs text-muted-foreground">Year {student.year}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Overall Percentage</CardTitle>
                    <Percent className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">{overallPercentage.toFixed(2)}%</div>
                    <p className="text-xs text-muted-foreground">Grade: {formatGrade(overallPercentage)}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-lg font-bold">{studentAttendance?.percentage}%</div>
                    <p className="text-xs text-muted-foreground">Across all subjects</p>
                </CardContent>
            </Card>
        </div>
  
        <Tabs defaultValue="marks" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="marks">Marksheet</TabsTrigger>
                <TabsTrigger value="performance">Performance Graph</TabsTrigger>
            </TabsList>
            <TabsContent value="marks">
            <Card>
                <CardHeader>
                    <CardTitle>Subject Marks</CardTitle>
                    <CardDescription>
                    Your marks across all subjects for the current semester.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Subject</TableHead>
                        <TableHead className="text-center">Total Marks</TableHead>
                        <TableHead className="text-right">Grade</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {performanceData.map((perf) => (
                        <TableRow key={perf.subject}>
                            <TableCell className="font-medium">{perf.subject}</TableCell>
                            <TableCell className="text-center font-bold">{perf.total}</TableCell>
                            <TableCell className="text-right">
                                <Badge variant={perf.total < 60 ? "destructive" : "default"}>{perf.grade}</Badge>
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
                    <CardTitle>Performance Trend</CardTitle>
                    <CardDescription>
                    Your performance visualization across subjects.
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
                        domain={[0, 100]}
                        />
                         <Tooltip
                            cursor={{ fill: 'hsla(var(--primary), 0.1)' }}
                            contentStyle={{
                            backgroundColor: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))',
                            }}
                        />
                        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
            </TabsContent>
      </Tabs>
      </div>
    );
  }
  