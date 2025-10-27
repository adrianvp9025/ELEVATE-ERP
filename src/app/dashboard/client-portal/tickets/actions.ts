'use server';

import { askFaqAssistant, type FaqAssistantInput, type FaqAssistantOutput } from '@/ai/flows/faq-assistant';

export async function askAssistantAction(input: FaqAssistantInput): Promise<{ data?: FaqAssistantOutput; error?: string }> {
  try {
    if (!input.question || input.question.trim().length < 10) {
        return { error: 'Por favor, introduce una pregunta con más detalle.' };
    }
    const result = await askFaqAssistant(input);
    return { data: result };
  } catch (e: any) {
    console.error('AI Assistant Error:', e);
    return { error: 'No se pudo obtener una respuesta del asistente en este momento. Por favor, inténtalo de nuevo más tarde.' };
  }
}
