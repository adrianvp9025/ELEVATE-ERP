'use server'

import { getAuthUserContext, getCompanyData } from '@/lib/auth';
import type { DynamicProcessInstance, UserRole } from '@/lib/types'
import { v4 as uuid } from 'uuid'

// En una app real, la conexión a la base de datos se haría aquí.
// import { db } from '@/lib/firebase-admin'

export async function iniciarProcesoDesdePlantilla({
  templateId,
  origen,
  origenId,
}: {
  templateId: string
  origen: 'produccion' | 'instalacion' | 'mantenimiento' // Permite saber desde qué módulo se inició
  origenId: string // Por ejemplo, el ID de la orden de producción relacionada
}) {
  const { uid, empresaId, rol } = await getAuthUserContext()

  if (!uid || !empresaId) {
    throw new Error('Usuario no autenticado.')
  }
  
  const { PLANTILLAS_PROCESOS } = getCompanyData(empresaId);
  const template = PLANTILLAS_PROCESOS[templateId];

  if (!template) {
     throw new Error('No se encontró la plantilla de proceso.')
  }

  // Buscar la última versión publicada de la plantilla (simulado)
  const versiones = Object.entries(template.versiones).map(([key, value]) => ({...value, id: key}));
  // Sort descending by version number
  versiones.sort((a, b) => b.version - a.version);

  if (versiones.length === 0) {
    throw new Error('No se encontró ninguna versión publicada para esta plantilla.')
  }

  const latestVersion = versiones[0];
  const templateVersionKey = latestVersion.id;

  // Crear instancia del proceso
  const instanciaId = uuid()

  const instancia: DynamicProcessInstance = {
    id: instanciaId,
    templateId,
    templateVersion: templateVersionKey,
    estado: 'en_progreso',
    origen,
    origenId,
    iniciadoPor: uid,
    fechaInicio: new Date().toISOString(),
    fechaActualizacion: new Date().toISOString(),
    currentStage: 0,
    currentStep: 0,
    formData: {},
    history: [
      {
        timestamp: new Date().toISOString(),
        userId: uid,
        rol: rol || 'no_asignado' as UserRole,
        action: 'proceso_iniciado',
        details: `Iniciado desde ${origen} (ID: ${origenId}).`,
        stage: 0,
        step: 0,
      },
    ],
  }

  // Aquí iría la escritura a la base de datos
  // En este entorno simulado, no podemos modificar el estado global,
  // por lo que devolvemos un éxito y el frontend deberá actualizar su estado localmente.
  console.log("--- SIMULATING CREACIÓN DE INSTANCIA EN BACKEND ---");
  console.log("Instancia a crear:", instancia);
  console.log("--- FIN DE LA SIMULACIÓN ---");

  // En una app real: await db.collection(`empresas/${empresaId}/procesos`).doc(instanciaId).set(instancia)

  return {
    success: true,
    instanciaId,
    redirectUrl: `/dashboard/processes/instance/${instanciaId}`,
  }
}
