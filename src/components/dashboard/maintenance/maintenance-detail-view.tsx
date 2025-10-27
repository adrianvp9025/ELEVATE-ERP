
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { OrdenMantenimiento, AuditoriaMantenimiento } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DB_DATA } from '@/lib/data';
import { getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, Wrench, AlertTriangle, ShieldCheck, ClipboardCheck, PenTool, ClipboardEdit, Loader2, PlusCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ActivityChecklist } from './activity-checklist';
import { PartsUsedList } from './parts-used-list';
import { SignatureCapture } from '../reports/signature-capture';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { iniciarProcesoDesdePlantilla } from '@/app/actions/procesos/iniciarProcesoDesdePlantilla';

interface MaintenanceDetailViewProps {
  order: OrdenMantenimiento;
}

export function MaintenanceDetailView({ order: initialOrder }: MaintenanceDetailViewProps) {
  const router = useRouter();
  const [order, setOrder] = useState(initialOrder);
  const { toast } = useToast();
  const [isStartingProcess, setIsStartingProcess] = useState(false);
  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS, USUARIOS, DYNAMIC_PROCESS_INSTANCES } = DB_DATA[empresaId];

  const linkedAudits = DYNAMIC_PROCESS_INSTANCES.filter(p => p.origen === 'mantenimiento' && p.origenId === order.id);

  const getStatusBadgeVariant = (status: OrdenMantenimiento['estado']) => {
    switch (status) {
      case 'cerrado':
      case 'finalizado': return 'default';
      case 'en_proceso': return 'secondary';
      case 'pendiente': default: return 'outline';
    }
  };

  const getPriorityBadgeVariant = (priority: OrdenMantenimiento['prioridad']) => {
    switch (priority) {
      case 'alta': return 'destructive';
      case 'media': return 'secondary';
      case 'baja': default: return 'outline';
    }
  };

  const equipo = EQUIPOS.find(e => e.id === order.equipoId);
  const tecnico = USUARIOS.find(u => u.id === order.tecnicoAsignadoId);
  const coordinador = USUARIOS.find(u => u.id === order.coordinadorId);
  
  const handleSign = (signature: { signatureUrl: string }) => {
    setOrder(prev => ({...prev, firmadoPorCliente: true, firmaClienteURL: signature.signatureUrl}));
  }

  const handleStartAuditProcess = async () => {
    setIsStartingProcess(true);
    try {
      const result = await iniciarProcesoDesdePlantilla({
        templateId: 'proc-maint-audit-01',
        origen: 'mantenimiento',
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
                            <CardTitle className="text-2xl flex items-center gap-2">
                                <PenTool/> Orden de Mantenimiento #{order.id.toUpperCase().split('-')[1]}
                            </CardTitle>
                            <CardDescription>
                                <span className="capitalize">{order.tipo}</span> para el equipo: {equipo?.nombre}
                            </CardDescription>
                        </div>
                        <div className="flex gap-2">
                            <Badge variant={getPriorityBadgeVariant(order.prioridad)} className="text-base capitalize">{order.prioridad}</Badge>
                            <Badge variant={getStatusBadgeVariant(order.estado)} className="text-base capitalize">{order.estado.replace('_', ' ')}</Badge>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 text-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Equipo:</strong><p>{equipo?.nombre} ({equipo?.ubicacion})</p></div></div>
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Técnico:</strong><p>{tecnico?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Coordinador:</strong><p>{coordinador?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Fecha Programada:</strong><p>{format(parseISO(order.fechaProgramada), "PPP", { locale: es })}</p></div></div>
                    </div>
                    <Separator />
                     <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2">Descripción del Problema/Tarea</h4>
                        <p className="text-muted-foreground whitespace-pre-wrap p-3 bg-muted/50 rounded-md">{order.descripcionProblema}</p>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="activities" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="activities">Actividades</TabsTrigger>
                    <TabsTrigger value="parts">Repuestos</TabsTrigger>
                    <TabsTrigger value="documents">Documentos</TabsTrigger>
                </TabsList>
                <TabsContent value="activities">
                    <ActivityChecklist activities={order.actividades} />
                </TabsContent>
                <TabsContent value="parts">
                    <PartsUsedList parts={order.repuestosUtilizados} />
                </TabsContent>
                <TabsContent value="documents">
                    <Card>
                        <CardHeader><CardTitle>Documentos Adjuntos</CardTitle></CardHeader>
                        <CardContent><p className="text-muted-foreground">No hay documentos.</p></CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>

        <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2"><ShieldCheck/> Auditorías</span>
                        <Button size="sm" variant="outline" onClick={handleStartAuditProcess} disabled={isStartingProcess}>
                            {isStartingProcess ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <PlusCircle className="mr-2 h-4 w-4"/>}
                            Nueva
                        </Button>
                    </CardTitle>
                    <CardDescription>Procesos de auditoría asociados a esta orden.</CardDescription>
                </CardHeader>
                <CardContent>
                    {linkedAudits.length > 0 ? (
                        <ul className="space-y-2">
                            {linkedAudits.map(audit => (
                                <li key={audit.id} className="flex justify-between items-center p-2 border rounded-md bg-muted/50">
                                    <div>
                                        <p className="text-sm font-medium">Auditoría Post-Servicio</p>
                                        <p className="text-xs text-muted-foreground">Iniciada: {format(parseISO(audit.fechaInicio), 'd MMM yyyy', { locale: es })}</p>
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
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ClipboardCheck/> Conformidad del Cliente</CardTitle>
                </CardHeader>
                 <CardContent>
                    {order.firmadoPorCliente ? (
                        <div>
                            <p className="text-sm text-green-600 font-semibold mb-2">Firmado por el cliente.</p>
                            <img src={order.firmaClienteURL} alt="Firma del cliente" className="border rounded-md bg-white"/>
                        </div>
                    ) : (
                        <SignatureCapture title="Firma de conformidad" onConfirm={handleSign} />
                    )}
                 </CardContent>
            </Card>
             <Card>
                <CardHeader><CardTitle>Acciones</CardTitle></CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline">Iniciar Tarea</Button>
                    <Button variant="outline">Marcar como Finalizado</Button>
                    <Button variant="destructive" className="mt-4">Cancelar Orden</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
