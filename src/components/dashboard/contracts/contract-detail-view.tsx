'use client';

import type { Contract, ContractStatus, ContractType } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, FileText, Wrench, Handshake, Bot, ShieldCheck, CheckCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { ContractHistoryTimeline } from './contract-history-timeline';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ContractDetailViewProps {
  contract: Contract;
}

export function ContractDetailView({ contract }: ContractDetailViewProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const getStatusBadgeVariant = (status: ContractStatus) => {
    switch (status) {
      case 'activo': return 'default';
      case 'pendiente_firma': return 'secondary';
      case 'vencido': case 'cancelado': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusText = (status: ContractStatus) => {
    const map: Record<ContractStatus, string> = {
        borrador: 'Borrador',
        pendiente_firma: 'Pendiente Firma',
        activo: 'Activo',
        vencido: 'Vencido',
        cancelado: 'Cancelado',
    };
    return map[status];
  };

  const getTypeText = (type: ContractType) => {
    const map: Record<ContractType, string> = {
        mantenimiento_preventivo: 'Mantenimiento Preventivo',
        mantenimiento_correctivo: 'Mantenimiento Correctivo',
        instalacion: 'Instalación',
        licencia_software: 'Licencia de Software',
        garantia: 'Garantía',
    };
    return map[type];
  };

  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, EQUIPOS, DOCUMENTOS } = getCompanyData(empresaId);
  const cliente = CLIENTES.find(c => c.id === contract.clienteId);
  const documento = DOCUMENTOS.find(d => d.id === contract.documentoId);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <CardTitle className="text-2xl flex items-center gap-2"><Handshake/> {contract.nombre}</CardTitle>
                            <CardDescription>
                                Contrato #{contract.id.toUpperCase()}
                            </CardDescription>
                        </div>
                        <Badge variant={getStatusBadgeVariant(contract.estado)} className="text-base capitalize">
                            {getStatusText(contract.estado)}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 text-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><FileText className="h-5 w-5 mt-1 text-primary" /><div><strong>Tipo:</strong><p>{getTypeText(contract.tipo)}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Inicio:</strong><p>{isClient ? format(parseISO(contract.fechaInicio), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Vencimiento:</strong><p>{isClient ? format(parseISO(contract.fechaFin), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                        {contract.valorMensual && <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Valor Mensual:</strong><p>{formatCurrency(contract.valorMensual, contract.moneda)}</p></div></div>}
                        <div className="flex items-start gap-3"><CheckCircle className="h-5 w-5 mt-1 text-primary" /><div><strong>Renovación Automática:</strong><p>{contract.autoRenovacion ? 'Sí' : 'No'}</p></div></div>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2"><Wrench className="h-5 w-5"/> Equipos cubiertos</h4>
                        <ul className="list-disc pl-5 text-muted-foreground">
                            {contract.equipoIds?.map(id => {
                                const equipo = EQUIPOS.find(e => e.id === id);
                                return <li key={id}>{equipo?.nombre || 'Equipo no encontrado'}</li>
                            })}
                        </ul>
                         {!contract.equipoIds?.length && <p className="text-muted-foreground text-xs">No hay equipos específicos asociados.</p>}
                    </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2"><FileText className="h-5 w-5"/> Documento Contractual</h4>
                        <div className="flex justify-between items-center border p-3 rounded-md bg-muted/50">
                            <span>{documento?.nombre}</span>
                             <Button asChild variant="outline" size="sm">
                                <Link href={`/dashboard/documents/${contract.documentoId}`}>Ver y Firmar</Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Historial del Contrato</CardTitle>
                </CardHeader>
                <CardContent>
                    <ContractHistoryTimeline history={contract.historial} />
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Bot/> Sugerencias de IA</CardTitle></CardHeader>
                <CardContent>
                    <Alert>
                        <AlertTitle>Riesgo de No Renovación Detectado</AlertTitle>
                        <AlertDescription>Este cliente ha tenido 3 PQRS en los últimos 2 meses. Se sugiere contactar proactivamente antes de la fecha de renovación para ofrecer una mejora en el servicio.</AlertDescription>
                        <Button size="sm" className="mt-2">Crear Tarea de Seguimiento</Button>
                    </Alert>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Acciones</CardTitle></CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline">Editar Contrato</Button>
                    <Button variant="outline">Notificar a Cliente</Button>
                    <Button variant="destructive" className="mt-4">Cancelar Contrato</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
