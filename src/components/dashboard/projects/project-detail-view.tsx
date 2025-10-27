'use client';

import type { Proyecto } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CLIENTES, USUARIOS, ZONAS_DE_TRABAJO, REPORTES_TECNICOS } from '@/lib/data';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, MapPin, ClipboardList, Users, HardHat, FileText } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PhaseTimeline } from './phase-timeline';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

interface ProjectDetailViewProps {
  project: Proyecto;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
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

  const cliente = CLIENTES.find(c => c.id === project.clienteId);
  const supervisor = USUARIOS.find(u => u.id === project.asignadoPorId);
  const zona = ZONAS_DE_TRABAJO.find(z => z.id === project.zonaTrabajoId);
  const tecnicosAsignados = project.tecnicosAsignados.map(id => USUARIOS.find(u => u.id === id));
  const reportes = project.reportesRelacionados.map(id => REPORTES_TECNICOS.find(r => r.id === id));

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
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><HardHat className="h-5 w-5 mt-1 text-primary" /><div><strong>Supervisor:</strong><p>{supervisor?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><MapPin className="h-5 w-5 mt-1 text-primary" /><div><strong>Zona:</strong><p>{zona?.nombreZona}</p></div></div>
                        <div className="flex items-start gap-3"><ClipboardList className="h-5 w-5 mt-1 text-primary" /><div><strong>Tipo:</strong><p className="capitalize">{project.tipoServicio}</p></div></div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                         <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Inicio Estimado:</strong><p>{isClient ? format(parseISO(project.fechaInicioEstimada), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                         <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Fin Estimado:</strong><p>{isClient ? format(parseISO(project.fechaFinEstimada), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="fases" className="w-full">
                <TabsList>
                    <TabsTrigger value="fases">Fases del Proyecto</TabsTrigger>
                    <TabsTrigger value="tecnicos">Equipo Asignado</TabsTrigger>
                    <TabsTrigger value="reportes">Reportes</TabsTrigger>
                </TabsList>
                <TabsContent value="fases">
                    <Card>
                        <CardHeader><CardTitle>Cronograma de Fases</CardTitle></CardHeader>
                        <CardContent>
                            <PhaseTimeline fases={project.fases} />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="tecnicos">
                    <Card>
                        <CardHeader><CardTitle>Técnicos Asignados</CardTitle></CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {tecnicosAsignados.map(t => t && <li key={t.id} className="flex items-center gap-2"><User className="h-4 w-4"/>{t.nombre}</li>)}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="reportes">
                    <Card>
                        <CardHeader><CardTitle>Reportes Técnicos Vinculados</CardTitle></CardHeader>
                        <CardContent>
                           <ul className="space-y-3">
                                {reportes.map(r => r && (
                                    <li key={r.id} className="flex justify-between items-center p-2 rounded-md border">
                                        <div className="flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-primary" />
                                            <div>
                                                <p className="font-medium">Reporte #{r.id.split('-')[1]}</p>
                                                <p className="text-xs text-muted-foreground">{isClient ? format(parseISO(r.fechaCreacion), "PPP", { locale: es }) : <Skeleton className="h-3 w-20" />} - {r.descripcion.substring(0, 40)}...</p>
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={`/dashboard/reports/${r.id}`}>Ver</Link>
                                        </Button>
                                    </li>
                                ))}
                                {reportes.length === 0 && <p className="text-muted-foreground text-center">No hay reportes vinculados aún.</p>}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>

        <div className="space-y-6">
            {/* ProjectActions component would go here */}
            <Card>
                <CardHeader><CardTitle>Acciones</CardTitle></CardHeader>
                <CardContent><p className="text-muted-foreground text-sm">Próximamente: finalizar proyecto, cancelar, etc.</p></CardContent>
            </Card>
        </div>
    </div>
  );
}
