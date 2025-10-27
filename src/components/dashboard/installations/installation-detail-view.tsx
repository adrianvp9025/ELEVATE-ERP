'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { OrdenInstalacion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DB_DATA } from '@/lib/data';
import { getCurrentEmpresaId } from '@/lib/auth';
import { User, ClipboardList, Package, HardHat, File, ShieldCheck, CheckCircle, PenTool, ClipboardEdit, Loader2, PlusCircle, ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { InstallationStageTimeline } from './installation-stage-timeline';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { iniciarProcesoDesdePlantilla } from '@/app/actions/procesos/iniciarProcesoDesdePlantilla';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';

interface InstallationDetailViewProps {
  order: OrdenInstalacion;
}

export function InstallationDetailView({ order }: InstallationDetailViewProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isStartingProcess, setIsStartingProcess] = useState(false);
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, USUARIOS, PROYECTOS, ORDENES_PRODUCCION, DYNAMIC_PROCESS_INSTANCES } = DB_DATA[empresaId];
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
    
  const getStatusBadgeVariant = (status: OrdenInstalacion['estado']) => {
    switch (status) {
      case 'completada': return 'default';
      case 'en_ejecucion': case 'auditoria': return 'secondary';
      case 'cancelada': return 'destructive';
      case 'pendiente': default: return 'outline';
    }
  };

  const getStatusText = (status: OrdenInstalacion['estado']) => {
    const map: Record<OrdenInstalacion['estado'], string> = {
        pendiente: 'Pendiente',
        en_ejecucion: 'En Ejecución',
        auditoria: 'En Auditoría',
        completada: 'Completada',
        cancelada: 'Cancelada',
    };
    return map[status];
  };

  const cliente = CLIENTES.find(c => c.id === order.clienteId);
  const responsable = USUARIOS.find(u => u.id === order.responsableId);
  const proyecto = PROYECTOS.find(p => p.id === order.proyectoId);
  const ordenProduccion = ORDENES_PRODUCCION.find(op => op.id === order.ordenProduccionId);
  
  const linkedAudits = DYNAMIC_PROCESS_INSTANCES.filter(p => p.origen === 'instalacion' && p.origenId === order.id);

  const handleGenerateFirstMaintenance = () => {
    toast({
        title: 'Acción Simulada',
        description: `Se ha generado la primera orden de mantenimiento preventivo para el equipo ${order.equipoId}.`,
    });
  }
  
  const handleStartAuditProcess = async () => {
    setIsStartingProcess(true);
    try {
      const result = await iniciarProcesoDesdePlantilla({
        templateId: 'proc-install-audit-01', // Plantilla de auditoría de instalación
        origen: 'instalacion',
        origenId: order.id,
      });

      if (result.success && result.redirectUrl) {
        toast({ title: 'Proceso de Auditoría Iniciado', description: 'Redirigiendo...' });
        router.push(result.redirectUrl);
      } else {
        throw new Error('No se pudo iniciar el proceso de auditoría.');
      }
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
    } finally {
      setIsStartingProcess(false);
    }
  };


  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <CardTitle className="text-2xl">{order.nombre}</CardTitle>
                            <CardDescription>
                                Orden de Instalación #{order.id.toUpperCase()}
                            </CardDescription>
                        </div>
                        <Badge variant={getStatusBadgeVariant(order.estado)} className="text-base capitalize">
                            {getStatusText(order.estado)}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 text-sm">
                    <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-muted-foreground">Progreso General</span>
                            <span className="font-semibold">{order.progreso}%</span>
                        </div>
                        <Progress value={order.progreso} className="h-3" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><HardHat className="h-5 w-5 mt-1 text-primary" /><div><strong>Responsable:</strong><p>{responsable?.nombre}</p></div></div>
                        {proyecto && <div className="flex items-start gap-3"><ClipboardList className="h-5 w-5 mt-1 text-primary" /><div><strong>Proyecto:</strong><p>{proyecto.nombre}</p></div></div>}
                        {ordenProduccion && <div className="flex items-start gap-3"><Package className="h-5 w-5 mt-1 text-primary" /><div><strong>Orden de Prod.:</strong><p>{ordenProduccion.id}</p></div></div>}
                    </div>
                </CardContent>
            </Card>

            <InstallationStageTimeline stages={order.etapas} />

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2"><ShieldCheck/> Auditorías de Entrega</span>
                        <Button size="sm" variant="outline" onClick={handleStartAuditProcess} disabled={isStartingProcess}>
                            {isStartingProcess ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <PlusCircle className="mr-2 h-4 w-4"/>}
                            Nueva Auditoría
                        </Button>
                    </CardTitle>
                    <CardDescription>Procesos de auditoría asociados a esta instalación.</CardDescription>
                </CardHeader>
                <CardContent>
                    {linkedAudits.length > 0 ? (
                        <ul className="space-y-2">
                            {linkedAudits.map(audit => (
                                <li key={audit.id} className="flex justify-between items-center p-2 border rounded-md bg-muted/50">
                                    <div>
                                        <p className="text-sm font-medium">Auditoría de Entrega</p>
                                        <p className="text-xs text-muted-foreground">Iniciada: {isClient ? format(parseISO(audit.fechaInicio), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-3 w-20" />}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={audit.estado === 'completado' ? 'default' : 'secondary'} className="capitalize">{audit.estado.replace('_', ' ')}</Badge>
                                        <Button asChild variant="ghost" size="sm">
                                            <Link href={`/dashboard/processes/instance/${audit.id}`}>
                                                Ver <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-center text-sm text-muted-foreground py-4">No hay auditorías asociadas.</p>
                    )}
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><File/> Documentos Adjuntos</CardTitle>
                </CardHeader>
                <CardContent>
                   <p className="text-muted-foreground text-center text-sm py-4">No hay documentos adjuntos.</p>
                   <Button variant="outline" className="w-full">Cargar Documento</Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader><CardTitle>Acciones</CardTitle></CardHeader>
                <CardContent className="flex flex-col gap-2">
                    {order.estado === 'completada' ? (
                         <Button onClick={handleGenerateFirstMaintenance}>
                            <PenTool className="mr-2 h-4 w-4" />
                            Generar 1ra Orden de Mantenimiento
                        </Button>
                    ) : (
                        <>
                            <Button variant="outline">Registrar Avance de Etapa</Button>
                            <Button variant="destructive" className="mt-4">Cancelar Orden</Button>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
