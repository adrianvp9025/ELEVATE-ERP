import type { FaseProyecto, FaseEstado } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { CheckCircle, Circle, Loader, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface PhaseTimelineProps {
  fases: FaseProyecto[];
}

export function PhaseTimeline({ fases }: PhaseTimelineProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const getIcon = (status: FaseEstado) => {
    switch(status) {
        case 'completada': return <CheckCircle className="h-5 w-5 text-green-500" />;
        case 'en_progreso': return <Loader className="h-5 w-5 text-blue-500 animate-spin" />;
        case 'retrasada': return <Clock className="h-5 w-5 text-red-500" />;
        case 'pendiente': default: return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: FaseEstado) => {
    switch(status) {
        case 'completada': return 'border-green-500';
        case 'en_progreso': return 'border-blue-500';
        case 'retrasada': return 'border-red-500';
        case 'pendiente': default: return 'border-border';
    }
  }

  // Sort phases by order
  const sortedFases = [...fases].sort((a, b) => a.orden - b.orden);

  return (
    <div className="relative pl-6">
      <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-1/2 ml-3"></div>
      <div className="space-y-8">
        {sortedFases.map((fase) => (
          <div key={fase.id} className="relative flex items-start">
            <div className="absolute left-0 top-1 h-6 w-6 bg-background rounded-full flex items-center justify-center -translate-x-1/2">
                <div className="h-6 w-6 bg-background rounded-full flex items-center justify-center ring-4 ring-background">
                    {getIcon(fase.estado)}
                </div>
            </div>
            <div className={cn("pl-8 flex-1 border rounded-lg p-4", getStatusColor(fase.estado))}>
              <p className="text-sm font-semibold">{fase.titulo}</p>
              <p className="text-xs text-muted-foreground">
                {fase.descripcion}
              </p>
               <p className="text-xs text-muted-foreground mt-2">
                {isClient ? `${format(parseISO(fase.fechaInicioEstimada), "d MMM", { locale: es })} - ${format(parseISO(fase.fechaFinEstimada), "d MMM, yyyy", { locale: es })}` : <Skeleton className="h-3 w-32" />}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
