'use server';

import { suggestOptimalRoute, type SuggestOptimalRouteInput, type SuggestOptimalRouteOutput } from '@/ai/flows/suggest-optimal-route';

export async function suggestOptimalRouteAction(input: SuggestOptimalRouteInput): Promise<{ data?: SuggestOptimalRouteOutput; error?: string }> {
  try {
    if (input.tasks.length === 0 || input.technicians.length === 0) {
      return { error: 'Se requieren tareas y técnicos para generar una sugerencia.' };
    }
    const result = await suggestOptimalRoute(input);
    return { data: result };
  } catch (e: any) {
    console.error('AI Route Suggestion Error:', e);
    return { error: 'No se pudo obtener una sugerencia de la IA en este momento.' };
  }
}
