'use client';

import type { Warranty } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, FileText, Wrench, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface WarrantyDetailViewProps {
  warranty: Warranty;
}

export function WarrantyDetailView({ warranty }: WarrantyDetailViewProps) {
  const empresaId = getCurrentEmpresaId();
  const { CLIENTES, EQUIPOS, DOCUMENTOS } = getCompanyData(empresaId);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getStatusBadgeVariant = (status: Warranty['estado']) => {
    switch (status) {
      case 'vigente': return 'default';
      case 'por_vencer': return 'secondary';
      case 'vencida': case 'cancelada': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusText = (status: Warranty['estado']) => {
    const map: Record<Warranty['estado'], string> = {
        vigente: 'Vigente',
        por_vencer: 'Por Vencer',
        vencida: 'Vencida',
        cancelada: 'Cancelada',
    };
    return map[status];
  };

  const getTypeText = (type: Warranty['tipo']) => {
    const map: Record<Warranty['tipo'], string> = {
        fabricante: 'Fabricante',
        instalacion: 'Instalación',
        modernizacion: 'Modernización',
        reparacion: 'Reparación',
        servicio: 'Servicio Extendido',
    };
    return map[type];
  };

  const cliente = CLIENTES.find(c => c.id === warranty.clienteId);
  const equipo = EQUIPOS.find(e => e.id === warranty.equipoId);
  const documento = DOCUMENTOS.find(d => d.id === warranty.documentoId);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <CardTitle className="text-2xl flex items-center gap-2"><ShieldCheck/> {warranty.nombre}</CardTitle>
                            <CardDescription>
                                Garantía #{warranty.id.toUpperCase()}
                            </CardDescription>
                        </div>
                        <Badge variant={getStatusBadgeVariant(warranty.estado)} className="text-base capitalize">
                            {getStatusText(warranty.estado)}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 text-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Equipo:</strong><p>{equipo?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><FileText className="h-5 w-5 mt-1 text-primary" /><div><strong>Tipo:</strong><p>{getTypeText(warranty.tipo)}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Inicio:</strong><p>{isClient ? format(parseISO(warranty.fechaInicio), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Vencimiento:</strong><p>{isClient ? format(parseISO(warranty.fechaFin), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2">Cobertura</h4>
                        <p className="text-muted-foreground whitespace-pre-wrap">{warranty.cobertura}</p>
                    </div>
                    {documento && (
                     <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2"><FileText className="h-5 w-5"/> Documento Asociado</h4>
                        <div className="flex justify-between items-center border p-3 rounded-md bg-muted/50">
                            <span>{documento.nombre}</span>
                             <Button asChild variant="outline" size="sm">
                                <Link href={`/dashboard/documents/${documento.id}`}>Ver Documento</Link>
                            </Button>
                        </div>
                    </div>
                    )}
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader><CardTitle>Acciones</CardTitle></CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline">Renovar Garantía</Button>
                    <Button variant="outline">Generar Cotización de Servicio</Button>
                    <Button variant="destructive" className="mt-4">Cancelar Garantía</Button>
                </CardContent>
            </Card>
             {warranty.estado === 'por_vencer' && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>¡Atención!</AlertTitle>
                    <AlertDescription>
                        Esta garantía está a punto de vencer. Contacta al cliente para gestionar una renovación.
                    </AlertDescription>
                </Alert>
            )}
        </div>
    </div>
  );
}
