'use client';

import type { Equipo, ReporteTecnico } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, MapPin, Tag, Wrench, ShieldCheck, FileText, Download, Wand2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface EquipmentDetailViewClientProps {
  equipment: Equipo;
}

export function EquipmentDetailViewClient({ equipment }: EquipmentDetailViewClientProps) {
  const empresaId = getCurrentEmpresaId();
  const { REPORTES_TECNICOS } = getCompanyData(empresaId);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'instalado': return 'default';
      case 'en_mantenimiento': return 'secondary';
      case 'fuera_de_servicio': return 'destructive';
      case 'planificado': default: return 'outline';
    }
  };

  const getStatusText = (status: string) => {
    const map: { [key: string]: string } = {
        instalado: 'Instalado',
        en_mantenimiento: 'En Mantenimiento',
        fuera_de_servicio: 'Fuera de Servicio',
        planificado: 'Planificado'
    };
    return map[status] || 'Desconocido';
  };

  const getTypeText = (type: string) => {
    const map: { [key: string]: string } = {
        ascensor: 'Ascensor',
        escalera_mecanica: 'Escalera Mecánica',
        rampa: 'Rampa',
        montacargas: 'Montacargas'
    };
    return map[type] || 'Desconocido';
  };

  const linkedReports = REPORTES_TECNICOS.filter(r => r.equipoId === equipment.id && r.enviadoAlCliente);

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                        <CardTitle className="text-2xl">{equipment.nombre}</CardTitle>
                        <CardDescription>
                            {getTypeText(equipment.tipo)} - #{equipment.id.toUpperCase()}
                        </CardDescription>
                    </div>
                    <Badge variant={getStatusBadgeVariant(equipment.estado)} className="text-base">
                        {getStatusText(equipment.estado)}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="flex items-start gap-3"><MapPin className="h-5 w-5 mt-1 text-primary" /><div><strong>Ubicación:</strong><p>{equipment.ubicacion}</p></div></div>
                    <div className="flex items-start gap-3"><Tag className="h-5 w-5 mt-1 text-primary" /><div><strong>Marca/Modelo:</strong><p>{equipment.marca} {equipment.modelo}</p></div></div>
                    <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Serie:</strong><p>{equipment.numeroSerie}</p></div></div>
                    <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Instalación:</strong><p>{isClient && equipment.fechaInstalacion ? format(parseISO(equipment.fechaInstalacion), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                    <div className="flex items-start gap-3"><ShieldCheck className="h-5 w-5 mt-1 text-primary" /><div><strong>Mantenimiento:</strong><p>{equipment.mantenimientoActivo ? 'Activo' : 'Inactivo'}</p></div></div>
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Historial de Servicio</CardTitle>
                <CardDescription>Reportes de mantenimiento y servicio realizados en este equipo.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Reporte ID</TableHead>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Resumen (IA)</TableHead>
                                <TableHead className="text-right">Acción</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {linkedReports.length > 0 ? linkedReports.map((report: ReporteTecnico) => (
                                <TableRow key={report.id}>
                                    <TableCell className="font-mono text-xs">{report.id.toUpperCase()}</TableCell>
                                    <TableCell>{isClient ? format(parseISO(report.fechaCreacion), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                    <TableCell className="text-muted-foreground italic text-xs">
                                        <div className="flex items-start gap-2">
                                            <Wand2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                                            <span>{report.resumenIA}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/dashboard/client-portal/reports/${report.id}`}>
                                                <FileText className="mr-2 h-4 w-4" /> Ver Reporte
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow><TableCell colSpan={4} className="h-24 text-center">No hay reportes de servicio para este equipo.</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
