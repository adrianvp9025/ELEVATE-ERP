import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ProcessExecutionView } from '@/components/dashboard/processes/process-execution-view';


export default function ProcessInstancePage({ params }: { params: { instanceId: string } }) {
  const empresaId = getCurrentEmpresaId();
  const { DYNAMIC_PROCESS_INSTANCES } = getCompanyData(empresaId);
  const instance = DYNAMIC_PROCESS_INSTANCES.find(p => p.id === params.instanceId);

  // Simulación para la demo: si la instancia no existe (porque acaba de ser creada en una acción de servidor que no modifica el estado global), la creamos al vuelo.
  const finalInstance = instance || {
        id: params.instanceId,
        templateId: 'proc-qc-01',
        templateVersion: 'v1',
        estado: 'en_progreso',
        origen: 'produccion',
        origenId: 'op-001',
        iniciadoPor: 'user-2',
        fechaInicio: new Date().toISOString(),
        fechaActualizacion: new Date().toISOString(),
        currentStage: 0,
        currentStep: 0,
        formData: {},
        history: [
          {
            timestamp: new Date().toISOString(),
            userId: 'user-2',
            action: 'proceso_iniciado',
            details: `Iniciado desde producción (ID: op-001).`
          }
        ],
    };


  if (!finalInstance) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-2xl font-bold">Instancia de Proceso no encontrada</h1>
            <p className="text-muted-foreground">La instancia que buscas no existe o ha sido eliminada.</p>
            <Button asChild className="mt-4">
                <Link href="/dashboard/processes">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Volver a Procesos
                </Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-6">
        <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/processes">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al listado
            </Link>
        </Button>
      <ProcessExecutionView instance={finalInstance} />
    </div>
  );
}
