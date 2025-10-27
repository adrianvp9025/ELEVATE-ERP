'use server';
/**
 * @fileOverview An AI agent to analyze customer sentiment from text.
 *
 * - analyzeCustomerSentiment - A function that analyzes sentiment and extracts keywords.
 * - AnalyzeCustomerSentimentInput - The input type for the function.
 * - AnalyzeCustomerSentimentOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const AnalyzeCustomerSentimentInputSchema = z.object({
  text: z.string().describe('The customer message to be analyzed.'),
});
export type AnalyzeCustomerSentimentInput = z.infer<typeof AnalyzeCustomerSentimentInputSchema>;

export const AnalyzeCustomerSentimentOutputSchema = z.object({
  sentiment: z
    .enum(['positivo', 'negativo', 'neutro'])
    .describe('The overall sentiment of the text.'),
  keywords: z
    .array(z.string())
    .describe('A list of 1-3 keywords that summarize the main topics of the text.'),
  reasoning: z.string().describe("A brief, one-sentence explanation for the sentiment classification.")
});
export type AnalyzeCustomerSentimentOutput = z.infer<typeof AnalyzeCustomerSentimentOutputSchema>;

export async function analyzeCustomerSentiment(input: AnalyzeCustomerSentimentInput): Promise<AnalyzeCustomerSentimentOutput> {
  return analyzeCustomerSentimentFlow(input);
}

const analyzeSentimentPrompt = ai.definePrompt({
  name: 'analyzeCustomerSentimentPrompt',
  input: { schema: AnalyzeCustomerSentimentInputSchema },
  output: { schema: AnalyzeCustomerSentimentOutputSchema },
  prompt: `Analiza el siguiente mensaje de un cliente para determinar el sentimiento (positivo, negativo o neutro). Extrae de 1 a 3 palabras clave que resuman los temas principales. Proporciona una breve justificación de una frase para la clasificación del sentimiento. El mensaje está en español.

  Mensaje del cliente:
  ---
  {{{text}}}
  ---
  `,
});

const analyzeCustomerSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeCustomerSentimentFlow',
    inputSchema: AnalyzeCustomerSentimentInputSchema,
    outputSchema: AnalyzeCustomerSentimentOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeSentimentPrompt(input);
    return output!;
  }
);
