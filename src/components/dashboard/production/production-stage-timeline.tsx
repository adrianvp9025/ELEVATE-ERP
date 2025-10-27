'use client';
import type { EtapaProduccion, EstadoProduccionEtapa } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { CheckCircle, Circle, Loader, Clock, Truck, Factory, ShieldCheck, Beaker } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ProductionStageTimelineProps {
  stages: EtapaProduccion[];
}

export function ProductionStageTimeline({ stages }: ProductionStageTimelineProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getIcon = (status: EstadoProduccionEtapa, type: EtapaProduccion['tipo']) => {
    if (status === 'completada') return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (status === 'en_progreso') return <Loader className="h-5 w-5 text-blue-500 animate-spin" />;
    if (status === 'retrasada') return <Clock className="h-5 w-5 text-red-500" />;
    
    switch(type) {
        case 'diseno': return <Factory className="h-5 w-5 text-muted-foreground" />;
        case 'ensamblaje': return <Factory className="h-5 w-5 text-muted-foreground" />;
        case 'pruebas': return <Beaker className="h-5 w-5 text-muted-foreground" />;
        case 'calidad': return <ShieldCheck className="h-5 w-5 text-muted-foreground" />;
        case 'entrega': return <Truck className="h-5 w-5 text-muted-foreground" />;
        default: return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: EstadoProduccionEtapa) => {
    switch(status) {
        case 'completada': return 'border-green-500';
        case 'en_progreso': return 'border-blue-500';
        case 'retrasada': return 'border-red-500';
        case 'pendiente': default: return 'border-border';
    }
  }

  // Sort stages by order
  const sortedStages = [...stages].sort((a, b) => a.orden - b.orden);

  return (
    <Card>
        <CardHeader>
            <CardTitle>Fases de Producción</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="relative pl-6">
                <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-1/2 ml-3"></div>
                <div className="space-y-8">
                    {sortedStages.map((stage) => (
                    <div key={stage.id} className="relative flex items-start">
                        <div className="absolute left-0 top-1 h-6 w-6 bg-background rounded-full flex items-center justify-center -translate-x-1/2">
                            <div className="h-6 w-6 bg-background rounded-full flex items-center justify-center ring-4 ring-background">
                                {getIcon(stage.estado, stage.tipo)}
                            </div>
                        </div>
                        <div className={cn("pl-8 flex-1 border rounded-lg p-4", getStatusColor(stage.estado))}>
                        <p className="text-sm font-semibold">{stage.titulo}</p>
                        <p className="text-xs text-muted-foreground">
                            {stage.descripcion}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                            {isClient ? `${format(parseISO(stage.fechaInicioEstimada), "d MMM", { locale: es })} - ${format(parseISO(stage.fechaFinEstimada), "d MMM, yyyy", { locale: es })}` : <Skeleton className="h-4 w-32" />}
                        </p>
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        </CardContent>
    </Card>
  );
}
