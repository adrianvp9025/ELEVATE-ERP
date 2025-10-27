'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, ShieldAlert, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MaintenanceInsights() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="text-primary" />
                    Información Predictiva de la IA
                </CardTitle>
                <CardDescription>Sugerencias generadas a partir del análisis de datos de tus equipos.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
                <Alert>
                    <ShieldAlert className="h-4 w-4" />
                    <AlertTitle>Alto Riesgo Detectado</AlertTitle>
                    <AlertDescription>
                        <p>El equipo <strong>Ascensor Principal - Torre A (eq-001)</strong> tiene una probabilidad del 78% de necesitar un cambio de rodamientos en los próximos 45 días.</p>
                        <Button size="sm" variant="link" className="p-0 h-auto mt-2">Crear campaña preventiva</Button>
                    </AlertDescription>
                </Alert>
                <Alert>
                    <Wrench className="h-4 w-4" />
                    <AlertTitle>Oportunidad de Mejora</AlertTitle>
                    <AlertDescription>
                        <p>Los equipos en la <strong>Zona Sur</strong> muestran un 30% más de desgaste en correas debido a la humedad. Se recomienda una campaña de revisión y lubricación.</p>
                         <Button size="sm" variant="link" className="p-0 h-auto mt-2">Ver equipos afectados</Button>
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    );
}
