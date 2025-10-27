'use client';
import { useState, useEffect } from 'react';
import type { Node } from 'reactflow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { X, Plus, GripVertical, Trash2 } from 'lucide-react';
import type { DynamicProcessStage, DynamicProcessStep, DynamicFormField, UserRole, DynamicFormFieldType } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ROLES } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';

interface ConfigPanelProps {
  selectedNode: Node<DynamicProcessStage> | null;
  updateNodeData: (nodeId: string, data: Partial<DynamicProcessStage>) => void;
}

const fieldTypes: { value: DynamicFormFieldType; label: string }[] = [
    { value: 'text', label: 'Texto Corto' },
    { value: 'textarea', label: 'Texto Largo' },
    { value: 'number', label: 'Número' },
    { value: 'date', label: 'Fecha' },
    { value: 'checkbox', label: 'Checkbox' },
    { value: 'select', label: 'Selector' },
    { value: 'signature', label: 'Firma Digital' },
    { value: 'facial_validation', label: 'Validación Facial' },
    { value: 'image', label: 'Imagen/Evidencia' },
    { value: 'gps', label: 'Coordenadas GPS' },
];

export function ConfigPanel({ selectedNode, updateNodeData }: ConfigPanelProps) {
  const [stage, setStage] = useState<DynamicProcessStage | null>(null);

  useEffect(() => {
    if (selectedNode) {
      setStage(selectedNode.data);
    } else {
      setStage(null);
    }
  }, [selectedNode]);

  if (!selectedNode || !stage) {
    return (
      <aside className="w-96 bg-background border-l p-4">
        <h3 className="text-lg font-semibold">Configuración</h3>
        <p className="text-sm text-muted-foreground mt-2">Selecciona una etapa para editar sus propiedades.</p>
      </aside>
    );
  }

  const handleStageNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setStage(prev => prev ? { ...prev, title: newTitle } : null);
    updateNodeData(selectedNode.id, { title: newTitle });
  };
  
  const handleStepChange = (stepId: string, field: keyof DynamicProcessStep, value: any) => {
    const newSteps = stage.steps.map(step => 
      step.id === stepId ? { ...step, [field]: value } : step
    );
    setStage(prev => prev ? { ...prev, steps: newSteps } : null);
    updateNodeData(selectedNode.id, { steps: newSteps });
  }

  const handleFieldChange = (stepId: string, fieldId: string, property: keyof DynamicFormField, value: any) => {
    const newSteps = stage.steps.map(step => {
        if (step.id === stepId) {
            const newFields = step.fields.map(field => 
                field.id === fieldId ? { ...field, [property]: value } : field
            );
            return { ...step, fields: newFields };
        }
        return step;
    });
     setStage(prev => prev ? { ...prev, steps: newSteps } : null);
    updateNodeData(selectedNode.id, { steps: newSteps });
  };
  
  const addStep = () => {
    const newStep: DynamicProcessStep = {
        id: uuidv4(),
        title: 'Nuevo Paso',
        description: '',
        responsibleRole: 'tecnico',
        fields: []
    };
    const newSteps = [...stage.steps, newStep];
    setStage(prev => prev ? { ...prev, steps: newSteps } : null);
    updateNodeData(selectedNode.id, { steps: newSteps });
  }

  const removeStep = (stepId: string) => {
    const newSteps = stage.steps.filter(s => s.id !== stepId);
     setStage(prev => prev ? { ...prev, steps: newSteps } : null);
    updateNodeData(selectedNode.id, { steps: newSteps });
  }

  const addFieldToStep = (stepId: string) => {
    const newField: DynamicFormField = {
        id: uuidv4(),
        label: 'Nuevo Campo',
        type: 'text',
        required: false,
    };
    const newSteps = stage.steps.map(step => {
        if (step.id === stepId) {
            return { ...step, fields: [...step.fields, newField] };
        }
        return step;
    });
    setStage(prev => prev ? { ...prev, steps: newSteps } : null);
    updateNodeData(selectedNode.id, { steps: newSteps });
  }

  const removeFieldFromStep = (stepId: string, fieldId: string) => {
     const newSteps = stage.steps.map(step => {
        if (step.id === stepId) {
            return { ...step, fields: step.fields.filter(f => f.id !== fieldId) };
        }
        return step;
    });
    setStage(prev => prev ? { ...prev, steps: newSteps } : null);
    updateNodeData(selectedNode.id, { steps: newSteps });
  }


  return (
    <aside className="w-96 bg-background border-l">
        <ScrollArea className="h-full">
            <div className="p-4">
                <h3 className="text-lg font-semibold mb-1">Configuración de Etapa</h3>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="stage-name">Nombre de la Etapa</Label>
                        <Input id="stage-name" value={stage.title} onChange={handleStageNameChange} />
                    </div>

                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle className="text-base">Pasos de la Etapa</CardTitle>
                                    <CardDescription className="text-xs">Define las acciones a realizar.</CardDescription>
                                </div>
                                <Button size="sm" onClick={addStep}><Plus className="mr-2 h-4 w-4" />Añadir Paso</Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {stage.steps.map((step, index) => (
                                <Card key={step.id} className="bg-muted/50">
                                    <CardHeader className="p-3">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">Paso {index + 1}</span>
                                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeStep(step.id)}><X className="h-4 w-4" /></Button>
                                        </div>
                                         <Input value={step.title} onChange={e => handleStepChange(step.id, 'title', e.target.value)} className="text-base font-semibold border-0 shadow-none -ml-3 p-0 h-auto focus-visible:ring-0" />
                                    </CardHeader>
                                    <CardContent className="p-3 pt-0 space-y-4">
                                        <div>
                                            <Label className="text-xs">Rol Responsable</Label>
                                            <Select value={step.responsibleRole} onValueChange={value => handleStepChange(step.id, 'responsibleRole', value)}>
                                                <SelectTrigger><SelectValue /></SelectTrigger>
                                                <SelectContent>
                                                    {ROLES.filter(r => r.value !== 'no_asignado').map(role => <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                         <div>
                                            <Label className="text-xs">Campos del Formulario</Label>
                                            <div className="space-y-2 mt-2">
                                                {step.fields.map(field => (
                                                    <div key={field.id} className="p-2 border rounded-md bg-background space-y-2">
                                                        <div className="flex justify-between items-center">
                                                            <Input value={field.label} onChange={e => handleFieldChange(step.id, field.id, 'label', e.target.value)} className="h-8"/>
                                                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFieldFromStep(step.id, field.id)}><Trash2 className="h-4 w-4" /></Button>
                                                        </div>
                                                        <div className="flex gap-2 items-center">
                                                           <Select value={field.type} onValueChange={value => handleFieldChange(step.id, field.id, 'type', value)}>
                                                                <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
                                                                <SelectContent>{fieldTypes.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}</SelectContent>
                                                            </Select>
                                                             <div className="flex items-center space-x-2">
                                                                <Checkbox id={`req-${field.id}`} checked={field.required} onCheckedChange={checked => handleFieldChange(step.id, field.id, 'required', !!checked)}/>
                                                                <Label htmlFor={`req-${field.id}`} className="text-xs">Req.</Label>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                                <Button variant="outline" size="sm" className="w-full" onClick={() => addFieldToStep(step.id)}><Plus className="mr-2 h-4 w-4"/> Añadir Campo</Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </ScrollArea>
    </aside>
  );
}
