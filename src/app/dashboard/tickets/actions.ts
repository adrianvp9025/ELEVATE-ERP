'use server';

import { suggestTicketReply, type SuggestTicketReplyInput, type SuggestTicketReplyOutput } from '@/ai/flows/suggest-ticket-reply';
import { analyzeCustomerSentiment, type AnalyzeCustomerSentimentInput, type AnalyzeCustomerSentimentOutput } from '@/ai/flows/analyze-customer-sentiment';


export async function suggestReplyAction(input: SuggestTicketReplyInput): Promise<{ data?: SuggestTicketReplyOutput; error?: string }> {
  try {
    if (!input.ticketDescription) {
        return { error: 'La descripción del ticket es necesaria para sugerir una respuesta.' };
    }
    const result = await suggestTicketReply(input);
    return { data: result };
  } catch (e: any) {
    console.error('AI Suggestion Error:', e);
    return { error: 'No se pudo obtener una sugerencia de la IA en este momento.' };
  }
}

export async function analyzeSentimentAction(input: AnalyzeCustomerSentimentInput): Promise<{ data?: AnalyzeCustomerSentimentOutput; error?: string }> {
  try {
    if (!input.text || input.text.trim().length < 5) {
        return { error: 'El texto del cliente es demasiado corto para analizarlo.' };
    }
    const result = await analyzeCustomerSentiment(input);
    return { data: result };
  } catch (e: any) {
    console.error('AI Sentiment Analysis Error:', e);
    return { error: 'No se pudo obtener un análisis de la IA en este momento.' };
  }
}
