'use server';

/**
 * @fileOverview Personalized Learning Plan AI agent.
 *
 * - generatePersonalizedLearningPlan - A function that generates a personalized learning plan.
 * - PersonalizedLearningPlanInput - The input type for the generatePersonalizedLearningPlan function.
 * - PersonalizedLearningPlanOutput - The return type for the generatePersonalizedLearningPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPlanInputSchema = z.object({
  grades: z.string().describe('The student\'s grades for each course.'),
  attendance: z.string().describe('The student\'s attendance record for each course.'),
  enrolledCourses: z.string().describe('The list of courses the student is currently enrolled in.'),
  studentGoals: z.string().describe('The student\'s academic goals.'),
});
export type PersonalizedLearningPlanInput = z.infer<
  typeof PersonalizedLearningPlanInputSchema
>;

const PersonalizedLearningPlanOutputSchema = z.object({
  learningPlan: z.string().describe('The personalized learning plan for the student.'),
  suggestedCourses: z
    .string()
    .describe('A list of courses that are suggested for the student.'),
  studyMaterials: z
    .string()
    .describe('A list of study materials that are suggested for the student.'),
  learningResources: z
    .string()
    .describe('A list of learning resources that are suggested for the student.'),
});
export type PersonalizedLearningPlanOutput = z.infer<
  typeof PersonalizedLearningPlanOutputSchema
>;

export async function generatePersonalizedLearningPlan(
  input: PersonalizedLearningPlanInput
): Promise<PersonalizedLearningPlanOutput> {
  return personalizedLearningPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPlanPrompt',
  input: {schema: PersonalizedLearningPlanInputSchema},
  output: {schema: PersonalizedLearningPlanOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized learning plans for students.

  Analyze the student's data (grades, attendance, enrolled courses) and their goals to create a personalized learning plan.
  Suggest relevant courses, study materials, and learning resources tailored to the student's needs and goals.

  Grades: {{{grades}}}
  Attendance: {{{attendance}}}
  Enrolled Courses: {{{enrolledCourses}}}
  Student Goals: {{{studentGoals}}}

  Based on this information, generate a personalized learning plan, suggest relevant courses, study materials, and learning resources.

  Here's the personalized learning plan in detail:
  `, // Added a more descriptive and detailed prompt
});

const personalizedLearningPlanFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPlanFlow',
    inputSchema: PersonalizedLearningPlanInputSchema,
    outputSchema: PersonalizedLearningPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
