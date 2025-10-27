'use server';
/**
 * @fileOverview An AI agent to translate text between languages.
 *
 * - translateText - A function that handles the translation process.
 * - TranslateTextInput - The input type for the translateText function.
 * - TranslateTextOutput - The return type for the translateText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TranslateTextInputSchema = z.object({
  text: z.string().describe('The text to be translated.'),
  targetLang: z.string().describe('The target language for the translation (e.g., "English", "Spanish").'),
  sourceLang: z.string().optional().describe('The source language of the text (e.g., "Spanish"). If not provided, the model will try to detect it.'),
});

export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

const TranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});

export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;


const translatePrompt = ai.definePrompt({
  name: 'translatePrompt',
  input: { schema: TranslateTextInputSchema },
  output: { schema: TranslateTextOutputSchema },
  prompt: `Translate the following text to {{{targetLang}}}.
  {{#if sourceLang}}The source language is {{{sourceLang}}}.{{/if}}
  Maintain the original tone and formatting as much as possible.

  Text to translate:
  ---
  {{{text}}}
  ---
  `,
});

const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: TranslateTextInputSchema,
    outputSchema: TranslateTextOutputSchema,
  },
  async (input) => {
    const { output } = await translatePrompt(input);
    return output!;
  }
);


export async function translateText(input: TranslateTextInput): Promise<TranslateTextOutput> {
  return translateTextFlow(input);
}
