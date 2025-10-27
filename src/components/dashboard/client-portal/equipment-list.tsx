'use client';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { History, ArrowRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';
import type { EquipoEstado } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';


export function EquipmentList() {
    const empresaId = getCurrentEmpresaId();
    const { EQUIPOS } = getCompanyData(empresaId);
    // En una app real, el ID del cliente vendría de la sesión de autenticación.
    const clientId = 'cliente-1';
    const clientEquipos = EQUIPOS.filter(e => e.clienteId === clientId);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const getStatusBadgeVariant = (status: EquipoEstado) => {
      switch (status) {
        case 'instalado': return 'default';
        case 'en_mantenimiento': return 'secondary';
        case 'fuera_de_servicio': return 'destructive';
        case 'planificado': default: return 'outline';
      }
    };

     const getStatusText = (status: EquipoEstado) => {
        const map: Record<EquipoEstado, string> = {
        instalado: 'Instalado',
        en_mantenimiento: 'En Mantenimiento',
        fuera_de_servicio: 'Fuera de Servicio',
        planificado: 'Planificado'
        };
        return map[status];
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Listado de Equipos</CardTitle>
                <CardDescription>Aquí puedes ver todos tus equipos registrados y su estado actual.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nombre / Identificador</TableHead>
                                <TableHead>Ubicación</TableHead>
                                <TableHead>Fecha de Instalación</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clientEquipos.length > 0 ? clientEquipos.map(equipo => (
                                <TableRow key={equipo.id}>
                                    <TableCell className="font-medium">{equipo.nombre}</TableCell>
                                    <TableCell>{equipo.ubicacion}</TableCell>
                                    <TableCell>{isClient && equipo.fechaInstalacion ? format(parseISO(equipo.fechaInstalacion), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusBadgeVariant(equipo.estado)}>
                                            {getStatusText(equipo.estado)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button asChild variant="ghost" size="sm">
                                            <Link href={`/dashboard/client-portal/equipment/${equipo.id}`}>
                                                Ver Historial <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">No tienes equipos registrados.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
