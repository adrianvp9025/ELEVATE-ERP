'use client';
import { useState } from 'react';
import type { DynamicProcessInstance, ProcessTemplateVersion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { DynamicFieldRenderer } from './dynamic-field-renderer';
import { Check, X, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ProcessStageStepper } from './process-stage-stepper';
import { ejecutarPasoProceso } from '@/app/actions/procesos/ejecutarPaso';
import { ProcessSummaryView } from './process-summary-view';


interface ProcessExecutionViewProps {
  instance: DynamicProcessInstance;
}

export function ProcessExecutionView({ instance: initialInstance }: ProcessExecutionViewProps) {
  const { toast } = useToast();
  const empresaId = getCurrentEmpresaId();
  const { PLANTILLAS_PROCESOS } = getCompanyData(empresaId);
  const [instance, setInstance] = useState(initialInstance);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const templateInfo = PLANTILLAS_PROCESOS[instance.templateId];
  const templateVersion: ProcessTemplateVersion | undefined = templateInfo?.versiones[instance.templateVersion];

  if (!templateInfo || !templateVersion) return <div>Plantilla de proceso o versión no encontrada.</div>;
  
  // Find current stage and step based on instance's progress
  const currentStageInfo = templateVersion.stages.find(s => s.order === instance.currentStage);
  const currentStep = currentStageInfo?.steps[instance.currentStep];

  const handleFieldValueChange = (fieldId: string, value: any) => {
    setInstance(prev => ({
      ...prev,
      formData: {
        ...prev.formData,
        [fieldId]: value,
      }
    }));
  };

  const handleSubmitStep = async () => {
    if (!currentStep) return;
    
    setIsSubmitting(true);
    try {
      // Collect data only for the fields in the current step
      const stepData = currentStep.fields.reduce((acc, field) => {
        if (instance.formData[field.id] !== undefined) {
          acc[field.id] = instance.formData[field.id];
        }
        return acc;
      }, {} as Record<string, any>);
      
      const result = await ejecutarPasoProceso({
        procesoId: instance.id,
        pasoData: stepData,
      });

      // The 'newState' is a simulation-only feature for instant UI updates.
      // In a real app, you would refetch the instance from the server.
      if (result.success && result.newState) { 
        toast({
          title: 'Paso Completado',
          description: result.finalizado ? '¡El proceso ha finalizado con éxito!' : 'Avanzando al siguiente paso.',
        });
        setInstance(result.newState);
      } else {
        throw new Error("Ocurrió un error inesperado en el servidor.");
      }
    } catch (error: any) {
       toast({
          variant: 'destructive',
          title: 'Error al ejecutar el paso',
          description: error.message,
        });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isProcessCompleted = instance.estado === 'completado';

  return (
    <Card>
        <CardHeader>
            <CardTitle>{templateInfo.name}</CardTitle>
            <CardDescription>Ejecutando proceso para la entidad <span className="font-mono">{instance.origenId}</span>.</CardDescription>
            <ProcessStageStepper stages={templateVersion.stages} currentStageOrder={instance.currentStage} />
        </CardHeader>
        <CardContent>
           {isProcessCompleted ? (
              <ProcessSummaryView instance={instance} templateVersion={templateVersion} />
           ) : (
             <Accordion type="multiple" defaultValue={[`stage-${currentStageInfo?.id}`]} className="w-full">
                {templateVersion.stages.map(stage => (
                    <AccordionItem key={stage.id} value={`stage-${stage.id}`} className={instance.currentStage > stage.order ? 'opacity-50' : ''}>
                        <AccordionTrigger className="text-lg font-semibold" disabled={instance.currentStage !== stage.order}>
                           <span className="text-muted-foreground mr-2">Etapa {stage.order + 1}:</span> {stage.title}
                        </AccordionTrigger>
                        <AccordionContent className="pl-4 pt-4 space-y-6">
                            {stage.steps.map((step, stepIndex) => (
                                <div key={step.id}>
                                    <h4 className="font-semibold">{step.title}</h4>
                                    <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                                    
                                    {instance.currentStage === stage.order && instance.currentStep === stepIndex ? (
                                      <div className="p-4 border rounded-lg bg-muted/30 space-y-4">
                                          {step.fields.map(field => (
                                            <DynamicFieldRenderer 
                                              key={field.id}
                                              field={field}
                                              value={instance.formData[field.id]}
                                              onChange={(value) => handleFieldValueChange(field.id, value)}
                                            />
                                          ))}
                                      </div>
                                    ) : (
                                      <div className="p-4 border-dashed border rounded-lg text-center text-muted-foreground text-sm">
                                        { instance.currentStage > stage.order || (instance.currentStage === stage.order && instance.currentStep > stepIndex)
                                          ? 'Paso completado.'
                                          : 'Este paso aún no está activo.'
                                        }
                                      </div>
                                    )}
                                </div>
                            ))}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
           )}
        </CardContent>
        {!isProcessCompleted && (
          <CardFooter className="flex justify-end gap-2">
              <Button variant="destructive"><X className="mr-2 h-4 w-4"/>Rechazar Etapa</Button>
              <Button onClick={handleSubmitStep} disabled={isSubmitting || !currentStep}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Check className="mr-2 h-4 w-4"/>}
                Aprobar y Continuar
              </Button>
          </CardFooter>
        )}
    </Card>
  );
}
