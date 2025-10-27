// Asistente IA para responder preguntas frecuentes de clientes.
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { FAQ_DATA } from '@/lib/data';
import type { FaqItem } from '@/lib/types';

// Esquemas de Entrada y Salida
const FaqAssistantInputSchema = z.object({
  question: z.string().describe('La pregunta del usuario.'),
});
export type FaqAssistantInput = z.infer<typeof FaqAssistantInputSchema>;

const FaqAssistantOutputSchema = z.object({
  answer: z.string().describe('La respuesta generada por la IA.'),
  sources: z
    .array(
      z.object({
        pregunta: z.string(),
        respuesta: z.string(),
      })
    )
    .describe('Las fuentes de FAQ utilizadas para generar la respuesta.'),
});
export type FaqAssistantOutput = z.infer<typeof FaqAssistantOutputSchema>;

// Herramienta para buscar en la base de conocimientos (FAQ)
const searchFaq = ai.defineTool(
  {
    name: 'searchFaq',
    description: 'Busca en la base de conocimientos de preguntas frecuentes (FAQ) para encontrar información relevante a la consulta del usuario.',
    inputSchema: z.object({
      query: z.string().describe('Términos de búsqueda para encontrar en las preguntas frecuentes.'),
    }),
    outputSchema: z.array(z.object({
        pregunta: z.string(),
        respuesta: z.string(),
    })),
  },
  async (input) => {
    console.log(`Buscando en FAQ con la consulta: ${input.query}`);
    // Simulación de búsqueda de texto completo
    const queryTerms = input.query.toLowerCase().split(/\s+/).filter(term => term.length > 2);
    const results = FAQ_DATA.filter(item => 
        queryTerms.some(term => 
            item.pregunta.toLowerCase().includes(term) ||
            item.respuesta.toLowerCase().includes(term) ||
            item.tags.some(tag => tag.toLowerCase().includes(term))
        )
    ).map(({ pregunta, respuesta }) => ({ pregunta, respuesta }));
    
    return results.slice(0, 3); // Devolver máximo 3 resultados para no saturar el prompt
  }
);

// Prompt para el asistente
const faqAssistantPrompt = ai.definePrompt({
  name: 'faqAssistantPrompt',
  input: { schema: FaqAssistantInputSchema },
  output: { schema: FaqAssistantOutputSchema },
  tools: [searchFaq],
  prompt: `Eres un asistente virtual de atención al cliente para Elevate ERP, una empresa de servicios para ascensores y escaleras mecánicas. Tu objetivo es responder a las preguntas de los clientes de forma clara y concisa utilizando la información de la base de conocimientos.

    Consulta la herramienta 'searchFaq' para encontrar información relevante.

    - Si encuentras información, úsala para construir una respuesta útil. Al final de tu respuesta, menciona que la información se basó en los artículos de ayuda. No inventes información.
    - Si no encuentras información relevante, responde amablemente que no has encontrado una respuesta en la base de conocimientos y sugiere al usuario que cree un ticket para que un humano le ayude.
    
    Pregunta del usuario:
    {{{question}}}
    `,
});

// Flujo principal
const faqAssistantFlow = ai.defineFlow(
  {
    name: 'faqAssistantFlow',
    inputSchema: FaqAssistantInputSchema,
    outputSchema: FaqAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await faqAssistantPrompt(input);
    return output!;
  }
);

// Función exportada para ser usada en acciones del servidor
export async function askFaqAssistant(input: FaqAssistantInput): Promise<FaqAssistantOutput> {
  return faqAssistantFlow(input);
}
