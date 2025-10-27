'use server';
/**
 * @fileOverview An AI agent that suggests replies for customer support tickets.
 *
 * - suggestTicketReply - A function that handles the reply suggestion process.
 * - SuggestTicketReplyInput - The input type for the suggestTicketReply function.
 * - SuggestTicketReplyOutput - The return type for the suggestTicketReply function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestTicketReplyInputSchema = z.object({
  ticketTitle: z.string().describe('The title of the support ticket.'),
  ticketDescription: z.string().describe('The full description of the issue provided by the customer.'),
  customerName: z.string().describe('The name of the customer who created the ticket.'),
  ticketHistory: z.array(z.object({
    action: z.string(),
    user: z.string(),
    date: z.string(),
  })).optional().describe('The history of actions taken on the ticket so far.'),
});

export type SuggestTicketReplyInput = z.infer<typeof SuggestTicketReplyInputSchema>;

const SuggestTicketReplyOutputSchema = z.object({
  suggestedReplies: z.array(z.object({
    tone: z.string().describe('The tone of the reply, e.g., "Empathetic & Understanding", "Direct & Technical", "Quick & Action-Oriented".'),
    text: z.string().describe('The suggested reply text.'),
  })).describe('An array of 3 distinct suggested replies for the support ticket.'),
});

export type SuggestTicketReplyOutput = z.infer<typeof SuggestTicketReplyOutputSchema>;

export async function suggestTicketReply(input: SuggestTicketReplyInput): Promise<SuggestTicketReplyOutput> {
  return suggestTicketReplyFlow(input);
}

const suggestReplyPrompt = ai.definePrompt({
  name: 'suggestReplyPrompt',
  input: { schema: SuggestTicketReplyInputSchema },
  output: { schema: SuggestTicketReplyOutputSchema },
  prompt: `You are an expert customer support agent for Elevate ERP, a company specializing in elevator and escalator services. Your task is to generate 3 distinct, helpful, and professional replies to a customer support ticket.

Each reply must have a different tone. Examples of tones include "Empathetic & Understanding", "Direct & Technical", "Quick & Action-Oriented".

Address the customer, {{{customerName}}}, directly and politely. Use the provided ticket information to craft your replies.

Ticket Information:
- Title: {{{ticketTitle}}}
- Customer's Description: {{{ticketDescription}}}
{{#if ticketHistory}}
- History:
{{#each ticketHistory}}
  - {{this.date}}: {{this.action}} by {{this.user}}
{{/each}}
{{/if}}

Generate three concise and effective replies.`,
});

const suggestTicketReplyFlow = ai.defineFlow(
  {
    name: 'suggestTicketReplyFlow',
    inputSchema: SuggestTicketReplyInputSchema,
    outputSchema: SuggestTicketReplyOutputSchema,
  },
  async (input) => {
    const { output } = await suggestReplyPrompt(input);
    return output!;
  }
);
