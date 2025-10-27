'use client';

import type { Proyecto } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, Users, HardHat, FileText, MessageSquare } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { PhaseTimeline } from '../projects/phase-timeline';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ProjectDetailViewClientProps {
  project: Proyecto;
}

export function ProjectDetailViewClient({ project }: ProjectDetailViewClientProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'finalizado': return 'default';
      case 'en_progreso': return 'secondary';
      case 'cancelado': return 'destructive';
      case 'planificacion': default: return 'outline';
    }
  };

  const getStatusText = (status: string) => {
    const map: { [key: string]: string } = {
        planificacion: 'Planificación',
        en_progreso: 'En Progreso',
        finalizado: 'Finalizado',
        cancelado: 'Cancelado',
        pendiente: 'Pendiente'
    };
    return map[status];
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <CardTitle className="text-2xl">{project.nombre}</CardTitle>
                            <CardDescription>
                                Proyecto #{project.id.toUpperCase()}
                            </CardDescription>
                        </div>
                        <Badge variant={getStatusBadgeVariant(project.estado)} className="text-base capitalize">
                            {getStatusText(project.estado)}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 text-sm">
                    <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-muted-foreground">Progreso General</span>
                            <span className="font-semibold">{project.progreso}%</span>
                        </div>
                        <Progress value={project.progreso} className="h-3" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                         <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Inicio Estimado:</strong><p>{isClient ? format(parseISO(project.fechaInicioEstimada), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                         <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Fin Estimado:</strong><p>{isClient ? format(parseISO(project.fechaFinEstimada), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                    </div>
                     <Separator />
                     <div>
                        <h4 className="font-semibold mb-4 flex items-center gap-2"><HardHat className="h-5 w-5" /> Fases del Proyecto</h4>
                        <PhaseTimeline fases={project.fases} />
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5" /> Contactar al Supervisor</CardTitle>
                    <CardDescription>Envía un mensaje o comentario sobre el proyecto.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea placeholder="Escribe tu mensaje aquí..." rows={4} />
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Enviar Mensaje</Button>
                </CardFooter>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Documentación</CardTitle>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" className="w-full" disabled>Descargar Resumen (PDF)</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
