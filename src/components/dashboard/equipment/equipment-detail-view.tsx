'use client';

import type { Equipo, Warranty } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CLIENTES, ZONAS_DE_TRABAJO, REPORTES_TECNICOS, GARANTIAS } from '@/lib/data';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, MapPin, Tag, Wrench, ShieldCheck, FileText, Paperclip, QrCode } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ReportHistoryTimeline } from '../reports/report-history-timeline';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface EquipmentDetailViewProps {
  equipment: Equipo;
}

export function EquipmentDetailView({ equipment }: EquipmentDetailViewProps) {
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
  
    const getWarrantyStatusBadgeVariant = (status: Warranty['estado']) => {
        switch (status) {
        case 'vigente': return 'default';
        case 'por_vencer': return 'secondary';
        case 'vencida': case 'cancelada': return 'destructive';
        default: return 'outline';
        }
    };

  const cliente = CLIENTES.find(c => c.id === equipment.clienteId);
  const zona = ZONAS_DE_TRABAJO.find(z => z.id === equipment.zonaTrabajoId);
  const linkedReports = REPORTES_TECNICOS.filter(r => r.equipoId === equipment.id);
  const linkedWarranties = GARANTIAS.filter(g => g.equipoId === equipment.id);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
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
                <CardContent className="space-y-6 text-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><MapPin className="h-5 w-5 mt-1 text-primary" /><div><strong>Ubicación:</strong><p>{equipment.ubicacion}</p></div></div>
                        <div className="flex items-start gap-3"><Tag className="h-5 w-5 mt-1 text-primary" /><div><strong>Marca/Modelo:</strong><p>{equipment.marca} {equipment.modelo}</p></div></div>
                        <div className="flex items-start gap-3"><Wrench className="h-5 w-5 mt-1 text-primary" /><div><strong>Serie:</strong><p>{equipment.numeroSerie}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Instalación:</strong><p>{isClient && equipment.fechaInstalacion ? format(parseISO(equipment.fechaInstalacion), "PPP", { locale: es }) : 'N/A'}</p></div></div>
                        <div className="flex items-start gap-3"><ShieldCheck className="h-5 w-5 mt-1 text-primary" /><div><strong>Mantenimiento:</strong><p>{equipment.mantenimientoActivo ? 'Activo' : 'Inactivo'}</p></div></div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="history" className="w-full">
                <TabsList>
                    <TabsTrigger value="history">Historial de Mantenimiento</TabsTrigger>
                    <TabsTrigger value="warranties">Garantías</TabsTrigger>
                    <TabsTrigger value="files">Archivos Adjuntos</TabsTrigger>
                    <TabsTrigger value="log">Bitácora de Cambios</TabsTrigger>
                </TabsList>
                <TabsContent value="history">
                    <Card>
                        <CardHeader><CardTitle>Reportes Técnicos</CardTitle></CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Fecha</TableHead>
                                        <TableHead>Descripción</TableHead>
                                        <TableHead className="text-center">Estado</TableHead>
                                        <TableHead className="text-right">Acción</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {linkedReports.length > 0 ? linkedReports.map(report => (
                                        <TableRow key={report.id}>
                                            <TableCell className="font-mono text-xs">{report.id.toUpperCase()}</TableCell>
                                            <TableCell>{isClient ? format(parseISO(report.fechaCreacion), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                            <TableCell className="text-muted-foreground">{report.descripcion.substring(0, 50)}...</TableCell>
                                            <TableCell className="text-center"><Badge variant={report.estado === 'aprobado' ? 'default' : 'secondary'}>{report.estado}</Badge></TableCell>
                                            <TableCell className="text-right">
                                                <Button asChild variant="outline" size="sm"><Link href={`/dashboard/reports/${report.id}`}>Ver Reporte</Link></Button>
                                            </TableCell>
                                        </TableRow>
                                    )) : (
                                        <TableRow><TableCell colSpan={5} className="h-24 text-center">No hay reportes para este equipo.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="warranties">
                    <Card>
                        <CardHeader><CardTitle>Garantías Asociadas</CardTitle></CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader><TableRow><TableHead>Nombre</TableHead><TableHead>Vencimiento</TableHead><TableHead className="text-center">Estado</TableHead><TableHead className="text-right">Acción</TableHead></TableRow></TableHeader>
                                <TableBody>
                                    {linkedWarranties.length > 0 ? linkedWarranties.map(warranty => (
                                        <TableRow key={warranty.id}>
                                            <TableCell className="font-medium">{warranty.nombre}</TableCell>
                                            <TableCell>{isClient ? format(parseISO(warranty.fechaFin), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                            <TableCell className="text-center"><Badge variant={getWarrantyStatusBadgeVariant(warranty.estado)}>{warranty.estado.replace('_', ' ')}</Badge></TableCell>
                                            <TableCell className="text-right"><Button asChild variant="outline" size="sm"><Link href={`/dashboard/warranties/${warranty.id}`}>Ver Garantía</Link></Button></TableCell>
                                        </TableRow>
                                    )) : (
                                         <TableRow><TableCell colSpan={4} className="h-24 text-center">No hay garantías asociadas a este equipo.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="files">
                    <Card>
                        <CardHeader><CardTitle>Documentación</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-center">No hay archivos adjuntos.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="log">
                    <Card>
                        <CardHeader><CardTitle>Historial de Cambios</CardTitle></CardHeader>
                        <CardContent>
                           <p className="text-muted-foreground text-center">No hay historial de cambios disponible.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><QrCode/> Código QR de Identificación</CardTitle></CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <div className="p-4 border rounded-lg bg-white">
                        {equipment.qrCodeUrl ? (
                            <Image src={equipment.qrCodeUrl} alt={`QR Code for ${equipment.id}`} width={150} height={150} />
                        ) : (
                            <p>No QR Code available</p>
                        )}
                    </div>
                    <p className="text-xs text-muted-foreground text-center">Escanea este código en sitio para iniciar una tarea y validar la ubicación.</p>
                    <Button variant="outline" size="sm">Imprimir Etiqueta</Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Acciones Rápidas</CardTitle></CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline" asChild><Link href="/dashboard/reports/new">Crear Reporte Técnico</Link></Button>
                    <Button variant="outline" asChild><Link href="/dashboard/projects/new">Crear Nuevo Proyecto</Link></Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
