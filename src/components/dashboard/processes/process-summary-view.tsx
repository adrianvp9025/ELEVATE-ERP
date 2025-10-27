'use client';

import type { DynamicProcessInstance, ProcessTemplateVersion, DynamicFormField, User } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { CheckCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { SignatureDisplayCard } from '@/components/dashboard/reports/signature-display-card';
import { FacialValidationDisplayCard } from '@/components/dashboard/reports/facial-validation-display-card';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ProcessSummaryViewProps {
  instance: DynamicProcessInstance;
  templateVersion: ProcessTemplateVersion;
}

const FieldValueDisplay = ({ field, value, user }: { field: DynamicFormField; value: any; user: User | undefined }) => {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);
    
    switch (field.type) {
        case 'signature':
            return value ? <SignatureDisplayCard signatureData={value} signerName={user?.nombre || ''} role={user?.rol || ''} /> : <p className="text-sm text-muted-foreground">Firma no proporcionada.</p>;
        case 'facial_validation':
            return value ? <FacialValidationDisplayCard validationData={value} signerName={user?.nombre || ''} role={user?.rol || ''} /> : <p className="text-sm text-muted-foreground">Validación no proporcionada.</p>;
        case 'image':
            const imageUrl = typeof value === 'string' ? value : 'https://placehold.co/300x200.png';
            return (
                <div className="space-y-2">
                    <Label>{field.label}</Label>
                    <Image src={imageUrl} alt={field.label} width={300} height={200} className="rounded-md object-cover border" data-ai-hint="technical evidence" />
                </div>
            );
        case 'checkbox':
            return (
                <div className="flex items-center gap-2">
                    <Checkbox id={`${field.id}-display`} checked={!!value} disabled />
                    <Label htmlFor={`${field.id}-display`} className="text-sm font-medium">{field.label}</Label>
                </div>
            );
        case 'gps':
            return (
                 <div className="flex justify-between items-center text-sm">
                    <Label>{field.label}:</Label>
                    <span className="text-muted-foreground">
                        {value?.lat ? `Lat: ${value.lat.toFixed(4)}, Lng: ${value.lng.toFixed(4)}` : 'No capturado'}
                    </span>
                 </div>
            )
        default:
            return (
                <div className="flex justify-between items-center text-sm">
                    <Label>{field.label}:</Label>
                    <span className="text-muted-foreground">{String(value)}</span>
                </div>
            );
    }
}

export function ProcessSummaryView({ instance, templateVersion }: ProcessSummaryViewProps) {
    const { USUARIOS } = getCompanyData(getCurrentEmpresaId());
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const completedSteps = instance.history.filter(h => h.action === 'paso_completado');

    return (
        <div className="space-y-6">
            <Alert variant="default" className="border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800">
                <CheckCircle className="h-4 w-4 !text-green-600" />
                <AlertTitle className="text-green-800 dark:text-green-300 font-semibold">Proceso Completado</AlertTitle>
                <AlertDescription className="text-green-700 dark:text-green-400">
                    Este flujo de trabajo ha finalizado con éxito. A continuación se muestra un resumen de los datos recopilados.
                </AlertDescription>
            </Alert>

            {completedSteps.map((historyEntry, index) => {
                const stage = templateVersion.stages.find(s => s.order === historyEntry.stage);
                const step = stage?.steps.find(s => s.id === stage.steps[historyEntry.step]?.id);
                const user = USUARIOS.find(u => u.id === historyEntry.userId);
                
                if (!step || !historyEntry.data) return null;

                return (
                    <Card key={index} className="bg-muted/30">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-base">{stage?.title}: {step.title}</CardTitle>
                            <CardDescription>
                                Completado por {user?.nombre || 'Desconocido'} el {isClient ? format(parseISO(historyEntry.timestamp), 'PPP, p', { locale: es }) : <Skeleton className="h-4 w-32" />}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Separator />
                            {Object.entries(historyEntry.data).map(([fieldId, value]) => {
                                const fieldDef = step.fields.find(f => f.id === fieldId);
                                if (!fieldDef) return null;
                                return <FieldValueDisplay key={fieldId} field={fieldDef} value={value} user={user} />;
                            })}
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
