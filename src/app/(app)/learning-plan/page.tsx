'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Lightbulb, Book, GraduationCap, Sparkles } from 'lucide-react';
import {
  generatePersonalizedLearningPlan,
  PersonalizedLearningPlanOutput,
} from '@/ai/flows/personalized-learning-plan';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { PageHeader } from '@/components/page-header';

const formSchema = z.object({
  grades: z.string().min(1, 'Please enter student grades.'),
  attendance: z.string().min(1, 'Please enter student attendance.'),
  enrolledCourses: z.string().min(1, 'Please enter enrolled courses.'),
  studentGoals: z.string().min(1, 'Please enter student goals.'),
});

type LearningPlanFormValues = z.infer<typeof formSchema>;

export default function LearningPlanPage() {
  const [learningPlan, setLearningPlan] = useState<PersonalizedLearningPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<LearningPlanFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      grades: 'Math: A, Science: B+, History: A-',
      attendance: 'Math: 95%, Science: 88%, History: 98%',
      enrolledCourses: 'Math, Science, History, Art',
      studentGoals: 'Improve my science grade and explore computer science.',
    },
  });

  async function onSubmit(values: LearningPlanFormValues) {
    setIsLoading(true);
    setLearningPlan(null);
    try {
      const result = await generatePersonalizedLearningPlan(values);
      setLearningPlan(result);
    } catch (error) {
      console.error('Error generating learning plan:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate learning plan. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8">
      <PageHeader
        title="Personalized Learning Plan"
        description="Use AI to generate a tailored learning plan for a student."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Student Data</CardTitle>
            <CardDescription>
              Enter the student's information to generate a plan.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="grades"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Grades</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Math: A, Science: C" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="attendance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Attendance</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Math: 95%, Science: 75%" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="enrolledCourses"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Enrolled Courses</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Calculus, Physics" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="studentGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student Goals</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Improve grades, prepare for college" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                  )}
                  Generate Plan
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        <div className="lg:col-span-2">
          {isLoading && (
            <div className="flex h-full min-h-[500px] items-center justify-center rounded-lg border border-dashed">
                <div className="flex flex-col items-center gap-2 text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <h3 className="text-xl font-bold tracking-tight">Generating Plan...</h3>
                    <p className="text-sm text-muted-foreground">AI is analyzing the student's data.</p>
                </div>
            </div>
          )}

          {!isLoading && !learningPlan && (
            <div className="flex h-full min-h-[500px] items-center justify-center rounded-lg border border-dashed">
              <div className="flex flex-col items-center gap-2 text-center">
                <Lightbulb className="h-12 w-12 text-muted-foreground" />
                <h3 className="text-xl font-bold tracking-tight">
                  Your generated plan will appear here
                </h3>
                <p className="text-sm text-muted-foreground">
                  Fill out the form and click 'Generate Plan' to start.
                </p>
              </div>
            </div>
          )}
          
          {learningPlan && (
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Sparkles className="text-accent"/> Personalized Learning Plan</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground whitespace-pre-line">{learningPlan.learningPlan}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><GraduationCap className="text-accent" /> Suggested Courses</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground whitespace-pre-line">{learningPlan.suggestedCourses}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Book className="text-accent" /> Study Materials & Resources</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground whitespace-pre-line">{learningPlan.studyMaterials}</p>
                        <p className="text-muted-foreground whitespace-pre-line mt-4">{learningPlan.learningResources}</p>
                    </CardContent>
                </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
