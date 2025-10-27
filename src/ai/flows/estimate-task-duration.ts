'use server';
/**
 * @fileOverview An AI agent to estimate the duration of technical tasks.
 *
 * - estimateTaskDuration - A function that handles the task duration estimation process.
 * - EstimateTaskDurationInput - The input type for the estimateTaskDuration function.
 * - EstimateTaskDurationOutput - The return type for the estimateTaskDuration function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { CalendarEventType } from '@/lib/types';

const EstimateTaskDurationInputSchema = z.object({
  taskTitle: z.string().describe('The title or brief description of the task.'),
  taskType: z.string().describe('The type of task, e.g., "mantenimiento", "instalacion", "reparacion".'),
  equipmentType: z.string().optional().describe('The type of equipment, e.g., "ascensor", "escalera_mecanica".'),
  technicianExperienceLevel: z.enum(['junior', 'mid', 'senior']).optional().describe('The experience level of the assigned technician.'),
  historicalData: z.array(z.object({
    title: z.string(),
    actualDurationMinutes: z.number(),
  })).optional().describe('Examples of similar past tasks and their actual durations.'),
});

export type EstimateTaskDurationInput = z.infer<typeof EstimateTaskDurationInputSchema>;

const EstimateTaskDurationOutputSchema = z.object({
  estimatedMinutes: z
    .number()
    .describe('The estimated duration for the task in minutes.'),
  reasoning: z
    .string()
    .describe('A brief explanation for why this duration was estimated.'),
});

export type EstimateTaskDurationOutput = z.infer<typeof EstimateTaskDurationOutputSchema>;

export async function estimateTaskDuration(input: EstimateTaskDurationInput): Promise<EstimateTaskDurationOutput> {
  return estimateTaskDurationFlow(input);
}

const estimateTaskDurationPrompt = ai.definePrompt({
  name: 'estimateTaskDurationPrompt',
  input: { schema: EstimateTaskDurationInputSchema },
  output: { schema: EstimateTaskDurationOutputSchema },
  prompt: `Eres un experto planificador de operaciones para una empresa de servicios de ascensores. Tu tarea es estimar la duración de una tarea técnica basándote en la información proporcionada.

  Considera los siguientes factores:
  - Título y tipo de tarea: Las reparaciones complejas toman más tiempo que las inspecciones de rutina.
  - Tipo de equipo: Las escaleras mecánicas pueden requerir más tiempo que los ascensores residenciales.
  - Experiencia del técnico: Un técnico senior podría ser más rápido.
  - Datos históricos: Usa las duraciones de tareas similares como una guía fuerte.

  Tarea a estimar:
  - Título: {{{taskTitle}}}
  - Tipo de Tarea: {{{taskType}}}
  {{#if equipmentType}}- Tipo de Equipo: {{{equipmentType}}}{{/if}}
  {{#if technicianExperienceLevel}}- Experiencia del Técnico: {{{technicianExperienceLevel}}}{{/if}}

  {{#if historicalData}}
  Datos históricos de tareas similares:
  {{#each historicalData}}
  - "{{this.title}}": {{this.actualDurationMinutes}} minutos.
  {{/each}}
  {{/if}}

  Proporciona tu mejor estimación en minutos y una breve justificación. La estimación debe ser un múltiplo de 15 minutos (ej. 60, 75, 90).`,
});

const estimateTaskDurationFlow = ai.defineFlow(
  {
    name: 'estimateTaskDurationFlow',
    inputSchema: EstimateTaskDurationInputSchema,
    outputSchema: EstimateTaskDurationOutputSchema,
  },
  async (input) => {
    const { output } = await estimateTaskDurationPrompt(input);
    return output!;
  }
);