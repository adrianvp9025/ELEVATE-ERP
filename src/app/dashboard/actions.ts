'use server';

import { summarizeTechnicalReport, type SummarizeTechnicalReportInput } from '@/ai/flows/summarize-technical-reports';
import { translateText, type TranslateTextInput, type TranslateTextOutput } from '@/ai/flows/translate-text';

export async function summarizeReportAction(input: SummarizeTechnicalReportInput): Promise<{ summary?: string; error?: string }> {
  try {
    if (!input.report || input.report.trim().length < 20) {
        return { error: 'El informe proporcionado es demasiado corto para resumirlo eficazmente. Por favor, proporciona más detalles.' };
    }
    const result = await summarizeTechnicalReport(input);
    return { summary: result.summary };
  } catch (e: any) {
    console.error('Summarization Error:', e);
    // Provide a more user-friendly error message
    return { error: 'No se pudo generar el resumen debido a un problema técnico. Por favor, inténtalo de nuevo más tarde.' };
  }
}


export async function translateTextAction(input: TranslateTextInput): Promise<{ data?: TranslateTextOutput; error?: string }> {
    try {
        if (!input.text || !input.targetLang) {
            return { error: "El texto y el idioma de destino son requeridos." };
        }
        const result = await translateText(input);
        return { data: result };
    } catch (e: any) {
        console.error('Translation Error:', e);
        return { error: 'No se pudo traducir el texto en este momento. Por favor, inténtalo de nuevo más tarde.' };
    }
}
