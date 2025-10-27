'use client';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Download, Wand2, FileText } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function ReportListClient() {
    const empresaId = getCurrentEmpresaId();
    const { REPORTES_TECNICOS, EQUIPOS } = getCompanyData(empresaId);
    // En una app real, el ID del cliente vendría de la sesión.
    const clientId = 'cliente-1';
    const clientReports = REPORTES_TECNICOS.filter(r => r.clienteId === clientId && r.enviadoAlCliente);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Historial de Reportes</CardTitle>
                <CardDescription>Listado de todos los reportes de servicio disponibles.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID Reporte</TableHead>
                                <TableHead>Equipo</TableHead>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Resumen (IA)</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clientReports.length > 0 ? clientReports.map(report => (
                                <TableRow key={report.id}>
                                    <TableCell className="font-mono text-xs">{report.id.toUpperCase()}</TableCell>
                                    <TableCell className="font-medium">{EQUIPOS.find(e => e.id === report.equipoId)?.nombre}</TableCell>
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
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">No se encontraron reportes.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
