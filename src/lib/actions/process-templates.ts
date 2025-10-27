'use server';

import type { ProcessTemplateVersion } from "@/lib/types";

// Simulates saving a new version of a process template
export async function saveProcessTemplateVersion(
  templateId: string,
  newVersionKey: string,
  templateData: Omit<ProcessTemplateVersion, 'version' | 'createdAt' | 'createdBy'>,
  empresaId: string,
  userId: string,
) {
  console.log('--- SIMULATING TEMPLATE SAVE ---');
  console.log('Empresa ID:', empresaId);
  console.log('Template ID:', templateId);
  console.log('New Version Key:', newVersionKey);

  const nextVersionNum = parseInt(newVersionKey.replace('v', ''), 10);
  const versionedData: ProcessTemplateVersion = {
    ...templateData,
    version: nextVersionNum,
    createdAt: new Date().toISOString(),
    createdBy: userId,
  };

  console.log('Template Data with version:', JSON.stringify(versionedData, null, 2));
  console.log('--- END SIMULATION ---');
  
  // In a real application, you would write this to Firestore:
  // const templateRef = db.collection(`empresas/${empresaId}/plantillasProcesos/${templateId}/versiones`).doc(newVersionKey);
  // await templateRef.set(versionedData);

  return { success: true, message: `Versión ${newVersionKey} de la plantilla guardada (simulado).` };
}
