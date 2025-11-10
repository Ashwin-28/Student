'use client';

import {
  Activity,
  BookOpen,
  Users,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart as RechartsBarChart, Line, LineChart as RechartsLineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { courses, students, enrollments } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const gradePointMap: { [key: string]: number } = { A: 4, B: 3, C: 2, D: 1, F: 0 };
const validGrades = enrollments.filter(e => e.grade !== 'In Progress');
const totalGpa = validGrades.reduce((acc, e) => acc + (gradePointMap[e.grade] || 0), 0);
const averageGpa = validGrades.length > 0 ? (totalGpa / validGrades.length).toFixed(2) : '0.00';

const enrollmentByCourse = courses.map(course => ({
  name: course.code,
  enrollments: enrollments.filter(e => e.courseId === course.id).length,
}));

const gradeDistribution = Object.keys(gradePointMap).map(grade => ({
  grade,
  count: enrollments.filter(e => e.grade === grade).length,
}));

export default function Dashboard() {
  return (
    <div className="grid gap-8">
      <PageHeader title="Dashboard" description="Welcome to your student management dashboard." />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Students
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
            <p className="text-xs text-muted-foreground">
              Currently active students
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Courses
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.length}</div>
            <p className="text-xs text-muted-foreground">
              Courses available for enrollment
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average GPA</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageGpa}</div>
            <p className="text-xs text-muted-foreground">
              Across all graded students
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Enrollments
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{enrollments.length}</div>
            <p className="text-xs text-muted-foreground">
              Student course seats filled
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Enrollment by Course</CardTitle>
            <CardDescription>
              Number of students enrolled in each course.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                  <RechartsBarChart data={enrollmentByCourse} margin={{ top: 20, right: 20, bottom: 20, left: -10 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis allowDecimals={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="enrollments" fill="var(--color-primary)" radius={4} />
                  </RechartsBarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
            <CardDescription>
              Distribution of grades across all courses.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <RechartsLineChart data={gradeDistribution} margin={{ top: 20, right: 20, bottom: 20, left: -10 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="grade" />
                      <YAxis allowDecimals={false} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="count" stroke="var(--color-primary)" strokeWidth={2} />
                  </RechartsLineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Attendance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enrollments.slice(0, 5).map((enrollment) => {
                const student = students.find(s => s.id === enrollment.studentId);
                const course = courses.find(c => c.id === enrollment.courseId);
                return (
                  <TableRow key={`${enrollment.studentId}-${enrollment.courseId}`}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={student?.avatar} alt={student?.name} data-ai-hint="person" />
                          <AvatarFallback>{student?.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{student?.name}</div>
                          <div className="text-sm text-muted-foreground">{student?.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{course?.name}</TableCell>
                    <TableCell>{enrollment.grade}</TableCell>
                    <TableCell>{enrollment.attendance}%</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
