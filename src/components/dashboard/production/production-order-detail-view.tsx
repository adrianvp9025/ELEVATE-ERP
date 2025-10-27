'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { OrdenProduccion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DB_DATA } from '@/lib/data';
import { getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, Factory, ClipboardCheck, HardHat, DollarSign, Package, PackageCheck, ClipboardEdit, Loader2, Link as LinkIcon, PlusCircle, ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { ProductionStageTimeline } from './production-stage-timeline';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { iniciarProcesoDesdePlantilla } from '@/app/actions/procesos/iniciarProcesoDesdePlantilla';
import { Skeleton } from '@/components/ui/skeleton';


interface ProductionOrderDetailViewProps {
  order: OrdenProduccion;
}

export function ProductionOrderDetailView({ order }: ProductionOrderDetailViewProps) {
  const router = useRouter();
  const { toast } = useToast();
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, USUARIOS, DYNAMIC_PROCESS_INSTANCES } = DB_DATA[empresaId];
  const [isStartingProcess, setIsStartingProcess] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
    
  const getStatusBadgeVariant = (status: OrdenProduccion['estado']) => {
    switch (status) {
      case 'entregada': return 'default';
      case 'en_produccion': case 'control_calidad': case 'lista_para_entrega': return 'secondary';
      case 'retrasada': return 'destructive';
      case 'cancelada': return 'destructive';
      case 'planificada': default: return 'outline';
    }
  };

  const getStatusText = (status: OrdenProduccion['estado']) => {
    const map: Record<OrdenProduccion['estado'], string> = {
        planificada: 'Planificada',
        en_produccion: 'En Producción',
        control_calidad: 'Control de Calidad',
        lista_para_entrega: 'Lista para Entrega',
        entregada: 'Entregada',
        retrasada: 'Retrasada',
        cancelada: 'Cancelada',
    };
    return map[status];
  };

  const cliente = CLIENTES.find(c => c.id === order.clienteId);
  const responsable = USUARIOS.find(u => u.id === order.responsableId);
  
  const linkedAudits = DYNAMIC_PROCESS_INSTANCES.filter(p => p.origen === 'produccion' && p.origenId === order.id);

  const handleStartProcess = async () => {
    setIsStartingProcess(true);
    try {
      const result = await iniciarProcesoDesdePlantilla({
        templateId: 'proc-qc-01',
        origen: 'produccion',
        origenId: order.id,
      });

      if (result.success && result.redirectUrl) {
        toast({ title: 'Proceso de Auditoría Iniciado', description: 'Redirigiendo a la vista de ejecución.' });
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
                            <CardTitle className="text-2xl">{order.nombreProducto}</CardTitle>
                            <CardDescription>
                                Orden de Producción #{order.id.toUpperCase()}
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
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Inicio Estimado:</strong><p>{isClient ? format(parseISO(order.fechaInicioEstimada), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Entrega Estimada:</strong><p>{isClient ? format(parseISO(order.fechaEntregaEstimada), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                    </div>
                </CardContent>
            </Card>
            <ProductionStageTimeline stages={order.etapas} />
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2"><ClipboardCheck/> Auditorías de Calidad</span>
                        <Button size="sm" variant="outline" onClick={handleStartProcess} disabled={isStartingProcess}>
                            {isStartingProcess ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <PlusCircle className="mr-2 h-4 w-4"/>}
                            Nueva Auditoría
                        </Button>
                    </CardTitle>
                    <CardDescription>Procesos de control de calidad asociados a esta orden.</CardDescription>
                </CardHeader>
                <CardContent>
                    {linkedAudits.length > 0 ? (
                        <ul className="space-y-2">
                            {linkedAudits.map(audit => (
                                <li key={audit.id} className="flex justify-between items-center p-2 border rounded-md bg-muted/50">
                                    <div>
                                        <p className="text-sm font-medium">Auditoría {audit.templateId}</p>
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
                    <CardTitle className="flex items-center gap-2"><DollarSign/> Costos de Producción</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <h4 className="font-semibold text-base">Costos Directos</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm pl-4">
                            <div><p className="text-muted-foreground">Mano de Obra:</p><p className="font-medium">{formatCurrency(order.costos.directos.manoObra)}</p></div>
                            <div><p className="text-muted-foreground">Maquinaria:</p><p className="font-medium">{formatCurrency(order.costos.directos.maquinaria)}</p></div>
                            <div><p className="text-muted-foreground">Insumos:</p><p className="font-medium">{formatCurrency(order.costos.directos.insumos)}</p></div>
                            <div><p className="text-muted-foreground">Repuestos:</p><p className="font-medium">{formatCurrency(order.costos.directos.repuestos)}</p></div>
                        </div>
                        <h4 className="font-semibold text-base">Costos Indirectos</h4>
                         <div className="grid grid-cols-2 gap-2 text-sm pl-4">
                            <div><p className="text-muted-foreground">Administrativos:</p><p className="font-medium">{formatCurrency(order.costos.indirectos.administrativos)}</p></div>
                            <div><p className="text-muted-foreground">Otros:</p><p className="font-medium">{formatCurrency(order.costos.indirectos.otros)}</p></div>
                        </div>
                        <Separator/>
                        <div>
                            <p className="text-sm font-bold">Costo Total Estimado</p>
                            <p className="text-2xl font-bold text-primary">{formatCurrency(order.costos.total)}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                     <CardTitle className="flex items-center gap-2"><PackageCheck/> Historial de Entregas</CardTitle>
                </CardHeader>
                <CardContent>
                   <ul className="space-y-3">
                        {order.entregas.map(d => (
                            <li key={d.id} className="flex justify-between items-center p-2 rounded-md border">
                                <div className="flex items-center gap-2">
                                    <Package className="h-4 w-4 text-primary" />
                                    <div>
                                        <p className="font-medium text-sm">Entrega Parcial ({d.cantidad} uds.)</p>
                                        <p className="text-xs text-muted-foreground">{isClient ? format(parseISO(d.fecha), "PPP", { locale: es }) : <Skeleton className="h-3 w-24" />} - Recibido por: {d.recibidoPor}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                        {order.entregas.length === 0 && <p className="text-muted-foreground text-center text-sm py-4">No hay entregas registradas aún.</p>}
                    </ul>
                </CardContent>
            </Card>
             <Card>
                <CardHeader><CardTitle>Acciones de Orden</CardTitle></CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline">Registrar Avance</Button>
                    <Button variant="outline">Registrar Entrega Parcial</Button>
                    <Button variant="destructive" className="mt-4">Cancelar Orden</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
