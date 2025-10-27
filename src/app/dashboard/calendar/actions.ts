'use server';
import { getCompanyData, getAuthUserContext } from '@/lib/auth';
import type { EstimateTaskDurationInput, EstimateTaskDurationOutput } from "@/ai/flows/estimate-task-duration";
import { estimateTaskDuration } from "@/ai/flows/estimate-task-duration";


export async function estimateDurationAction(input: Omit<EstimateTaskDurationInput, 'historicalData'>): Promise<{ data?: EstimateTaskDurationOutput; error?: string }> {
    try {
        if (!input.taskTitle || !input.taskType) {
            return { error: "El título y el tipo de tarea son requeridos para la estimación." };
        }
        
        const { empresaId } = await getAuthUserContext();
        if (!empresaId) {
            return { error: "No se pudo determinar la empresa del usuario." };
        }
        const { TAREAS_TECNICAS } = getCompanyData(empresaId);

        // Simulate finding relevant historical data
        const historicalData = TAREAS_TECNICAS.filter(t => t.durationMinutes && t.title.toLowerCase().includes(input.taskType.substring(0, 5)))
            .slice(0, 3)
            .map(t => ({
                title: t.title,
                actualDurationMinutes: t.durationMinutes!,
            }));
            
        const fullInput: EstimateTaskDurationInput = { ...input, historicalData };

        const result = await estimateTaskDuration(fullInput);
        return { data: result };

    } catch (e: any) {
        console.error('AI Estimation Error:', e);
        return { error: 'No se pudo obtener una estimación de la IA en este momento.' };
    }
}
