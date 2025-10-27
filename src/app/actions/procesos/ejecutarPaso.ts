'use server'

import { getAuthUserContext, getCompanyData } from '@/lib/auth'
import { z } from 'zod'
import type { DynamicProcessInstance, DynamicProcessTemplateVersion } from '@/lib/types'

// In a real app, you would use this for stronger validation
const PasoDataSchema = z.record(z.any())

export async function ejecutarPasoProceso({
  procesoId,
  pasoData,
}: {
  procesoId: string
  pasoData: Record<string, any>
}) {
  const { uid, empresaId, rol } = await getAuthUserContext()
  if (!uid || !empresaId) throw new Error('Usuario no autenticado.')

  // 🔎 1. Obtener instancia del proceso (Simulated)
  const companyData = getCompanyData(empresaId)
  let proceso = companyData.DYNAMIC_PROCESS_INSTANCES.find(p => p.id === procesoId)

  if (!proceso) {
    throw new Error('Proceso no encontrado.')
  }
  const { currentStage, currentStep, templateId, templateVersion } = proceso

  // 🔎 2. Obtener plantilla versionada (Simulated)
  const plantillaData = companyData.PLANTILLAS_PROCESOS[templateId]
  if (!plantillaData) throw new Error('Plantilla base no encontrada.')
  
  const plantilla = plantillaData.versiones[templateVersion]
  if (!plantilla) throw new Error('Versión de plantilla de proceso no encontrada.')

  const etapaActual = plantilla.stages.find(s => s.order === currentStage);
  if (!etapaActual) throw new Error('Etapa actual no definida en la plantilla.')

  const pasoActual = etapaActual.steps[currentStep]
  if (!pasoActual) throw new Error('Paso actual no definido en esta versión.')
  
  // 🔐 3. Validar rol del usuario
  if (pasoActual.responsibleRole !== rol) {
    throw new Error(`No tienes permiso para ejecutar este paso. Rol requerido: ${pasoActual.responsibleRole}.`)
  }

  // ✅ 4. Validar campos requeridos
  for (const field of pasoActual.fields) {
    if (field.required && (pasoData[field.id] === undefined || pasoData[field.id] === null || pasoData[field.id] === '')) {
       // Allow 'false' for checkboxes
       if(field.type === 'checkbox' && pasoData[field.id] === false) {
           continue;
       }
       throw new Error(`Campo obligatorio faltante: ${field.label}`)
    }
  }

  // 🧠 5. Evaluar condiciones de salto (si hay)
  let nextStage = currentStage
  let nextStep = currentStep + 1

  if (pasoActual.conditions && pasoActual.conditions.length > 0) {
    for (const condition of pasoActual.conditions) {
      const fieldValue = pasoData[condition.fieldId]
      if (fieldValue === condition.expectedValue) {
        nextStage = condition.targetStage
        nextStep = condition.targetStep
        break
      }
    }
  } 
  
  // Avance normal de paso/etapa si no se cumplió ninguna condición de salto
  const nextStepNeedsToWrap = nextStage === currentStage && nextStep >= etapaActual.steps.length
  if (nextStepNeedsToWrap) {
    nextStep = 0
    nextStage = currentStage + 1
  }

  // 📝 6. Actualizar historial
  const nuevoHistorial = [
    ...(proceso.history || []),
    {
      userId: uid,
      rol,
      timestamp: new Date().toISOString(),
      stage: currentStage,
      step: currentStep,
      data: pasoData,
      details: `Paso '${pasoActual.title}' completado.`,
      action: 'paso_completado'
    },
  ]

  // ⚠️ 7. Verificar si finalizó el proceso
  const procesoFinalizado = nextStage >= plantilla.stages.length

  // 🔄 8. Actualizar proceso (Simulated)
  const updatedState: DynamicProcessInstance = {
    ...proceso,
    history: nuevoHistorial,
    formData: { ...proceso.formData, ...pasoData },
    ...(procesoFinalizado
      ? { estado: 'completado' as const, currentStage: nextStage, currentStep: nextStep }
      : { estado: 'en_progreso' as const, currentStage: nextStage, currentStep: nextStep }),
  }
  
  console.log("--- SIMULATING PROCESS STEP EXECUTION ---");
  console.log("Proceso ID:", procesoId);
  console.log("New State:", updatedState);
  console.log("--- END SIMULATION ---");

  // In a real app: await procesoRef.update(...)

  return { 
    success: true, 
    finalizado: procesoFinalizado,
    newState: updatedState // Sending new state back for simulation
  }
}
