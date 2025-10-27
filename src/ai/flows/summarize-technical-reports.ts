// Summarize the technical reports with GenAI to quickly provide key insights to clients.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTechnicalReportInputSchema = z.object({
  report: z
    .string()
    .describe('The technical report to summarize.'),
});

export type SummarizeTechnicalReportInput = z.infer<typeof SummarizeTechnicalReportInputSchema>;

const SummarizeTechnicalReportOutputSchema = z.object({
  summary: z.string().describe('The summary of the technical report.'),
});

export type SummarizeTechnicalReportOutput = z.infer<typeof SummarizeTechnicalReportOutputSchema>;

export async function summarizeTechnicalReport(input: SummarizeTechnicalReportInput): Promise<SummarizeTechnicalReportOutput> {
  return summarizeTechnicalReportFlow(input);
}

const summarizeTechnicalReportPrompt = ai.definePrompt({
  name: 'summarizeTechnicalReportPrompt',
  input: {schema: SummarizeTechnicalReportInputSchema},
  output: {schema: SummarizeTechnicalReportOutputSchema},
  prompt: `Resume el siguiente informe técnico en unas pocas frases cortas adecuadas para la comunicación con los clientes.\n\nInforme Técnico:\n{{{report}}}`,
});

const summarizeTechnicalReportFlow = ai.defineFlow(
  {
    name: 'summarizeTechnicalReportFlow',
    inputSchema: SummarizeTechnicalReportInputSchema,
    outputSchema: SummarizeTechnicalReportOutputSchema,
  },
  async input => {
    const {output} = await summarizeTechnicalReportPrompt(input);
    return output!;
  }
);
