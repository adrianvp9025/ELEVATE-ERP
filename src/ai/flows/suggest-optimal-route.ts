'use server';
/**
 * @fileOverview An AI agent that suggests optimal routes for technicians.
 *
 * - suggestOptimalRoute - A function that handles the route suggestion process.
 * - SuggestOptimalRouteInput - The input type for the suggestOptimalRoute function.
 * - SuggestOptimalRouteOutput - The return type for the suggestOptimalRoute function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TaskInfoSchema = z.object({
  id: z.string(),
  title: z.string(),
  location: z.string().describe("Address or coordinates of the task."),
  estimatedDurationMinutes: z.number().describe("Estimated time required for the task on site.")
});

const TechnicianInfoSchema = z.object({
  id: z.string(),
  name: z.string(),
  startLocation: z.string().describe("Starting location for the day, e.g., 'Almacén Principal' or home address.")
});

const SuggestOptimalRouteInputSchema = z.object({
  tasks: z.array(TaskInfoSchema).describe('List of unassigned tasks for the day.'),
  technicians: z.array(TechnicianInfoSchema).describe('List of available technicians.'),
  constraints: z.array(z.string()).optional().describe('Optional constraints like "Prioritize high-value clients" or "Lucia Fernandez cannot work past 5 PM".'),
});

export type SuggestOptimalRouteInput = z.infer<typeof SuggestOptimalRouteInputSchema>;

const RouteSchema = z.object({
  technicianId: z.string(),
  taskIds: z.array(z.string()).describe("Ordered list of task IDs assigned to this technician."),
  totalEstimatedDurationMinutes: z.number().describe("Total estimated time for this route, including travel and tasks."),
  reasoning: z.string().describe("Brief explanation of why this route is optimal.")
});

const SuggestOptimalRouteOutputSchema = z.object({
  optimizedRoutes: z.array(RouteSchema).describe("An array of optimized routes, one for each technician."),
});

export type SuggestOptimalRouteOutput = z.infer<typeof SuggestOptimalRouteOutputSchema>;

export async function suggestOptimalRoute(input: SuggestOptimalRouteInput): Promise<SuggestOptimalRouteOutput> {
  return suggestOptimalRouteFlow(input);
}

const suggestRoutePrompt = ai.definePrompt({
  name: 'suggestRoutePrompt',
  input: { schema: SuggestOptimalRouteInputSchema },
  output: { schema: SuggestOptimalRouteOutputSchema },
  prompt: `You are an expert logistics planner for Elevate ERP, a company specializing in elevator and escalator services. Your task is to create the most efficient daily routes for a team of technicians.

  Goal: Assign all unassigned tasks to the available technicians, minimizing total travel time and balancing workload.

  Consider the following:
  - Each technician's starting location.
  - The location of each task.
  - The estimated duration of each task.
  - Any provided constraints.

  Unassigned Tasks:
  {{#each tasks}}
  - Task {{this.id}}: {{this.title}} at {{this.location}} (Est. {{this.estimatedDurationMinutes}} min)
  {{/each}}

  Available Technicians:
  {{#each technicians}}
  - Tech {{this.id}}: {{this.name}}, starts at {{this.startLocation}}
  {{/each}}

  {{#if constraints}}
  Constraints:
  {{#each constraints}}
  - {{this}}
  {{/each}}
  {{/if}}

  Based on this information, generate an optimized route plan. For each route, provide the technician's ID, an ordered list of task IDs, the total estimated duration for the entire route (tasks + travel), and a brief reasoning for your choice. Assume standard travel times between locations within the same city.`,
});

const suggestOptimalRouteFlow = ai.defineFlow(
  {
    name: 'suggestOptimalRouteFlow',
    inputSchema: SuggestOptimalRouteInputSchema,
    outputSchema: SuggestOptimalRouteOutputSchema,
  },
  async (input) => {
    const { output } = await suggestRoutePrompt(input);
    return output!;
  }
);
