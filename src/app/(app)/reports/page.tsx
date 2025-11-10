import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, Pie, PieChart, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts";
import { courses, enrollments } from "@/lib/data";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

const enrollmentByCourse = courses.map(course => ({
  name: course.code,
  students: enrollments.filter(e => e.courseId === course.id).length,
}));

const gradeDistribution = ["A", "B", "C", "D", "F"].map(grade => ({
  name: `Grade ${grade}`,
  value: enrollments.filter(e => e.grade === grade).length,
}));

const averageAttendanceByCourse = courses.map(course => {
  const courseEnrollments = enrollments.filter(e => e.courseId === course.id);
  const totalAttendance = courseEnrollments.reduce((acc, e) => acc + e.attendance, 0);
  const average = courseEnrollments.length > 0 ? totalAttendance / courseEnrollments.length : 0;
  return {
    name: course.code,
    attendance: average,
  };
});

export default function ReportsPage() {
  return (
    <div className="grid gap-8">
      <PageHeader
        title="Reports"
        description="Analyze student performance and enrollment statistics."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Enrollment Statistics</CardTitle>
            <CardDescription>Number of students per course.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[300px] w-full">
              <ResponsiveContainer>
                <BarChart data={enrollmentByCourse}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Bar dataKey="students" fill="var(--color-primary)" radius={8} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Overall Grade Distribution</CardTitle>
            <CardDescription>Distribution of grades across all students.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer config={{}} className="h-[300px] w-full">
              <ResponsiveContainer>
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={gradeDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    labelLine={false}
                  >
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Average Attendance</CardTitle>
          <CardDescription>Average attendance percentage per course.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-[350px] w-full">
             <ResponsiveContainer>
                <BarChart data={averageAttendanceByCourse}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis unit="%" tickLine={false} axisLine={false} domain={[0, 100]} />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Bar dataKey="attendance" fill="var(--color-accent)" radius={8} />
                </BarChart>
              </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
