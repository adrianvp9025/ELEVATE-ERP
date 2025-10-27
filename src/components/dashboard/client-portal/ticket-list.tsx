'use client';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, ArrowRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import type { PqrsEstado } from '@/lib/types';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface TicketListProps {
    limit?: number;
}

export function TicketList({ limit }: TicketListProps) {
    const empresaId = getCurrentEmpresaId();
    const { PQRS } = getCompanyData(empresaId);
    // En una app real, el ID del cliente vendría de la sesión.
    const clientId = 'cliente-1';
    let clientTickets = PQRS.filter(p => p.clienteId === clientId);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (limit) {
        clientTickets = clientTickets.slice(0, limit);
    }
    
    const getStatusBadgeVariant = (status: PqrsEstado) => {
        switch (status) {
            case 'resuelto':
            case 'cerrado': 
                return 'default';
            case 'en_progreso': 
                return 'secondary';
            case 'abierto':
            default:
                return 'destructive';
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Mis Tickets de Soporte</CardTitle>
                <CardDescription>Listado de todas tus solicitudes (PQRS) enviadas.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Título</TableHead>
                                <TableHead>Fecha</TableHead>
                                <TableHead className="text-center">Estado</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clientTickets.length > 0 ? clientTickets.map(ticket => (
                                <TableRow key={ticket.id}>
                                    <TableCell className="font-mono text-xs">{ticket.id.toUpperCase()}</TableCell>
                                    <TableCell className="font-medium">{ticket.titulo}</TableCell>
                                    <TableCell>{isClient ? format(parseISO(ticket.fechaCreacion), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={getStatusBadgeVariant(ticket.estado)} className="capitalize">{ticket.estado.replace('_', ' ')}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button asChild variant="ghost" size="sm">
                                            <Link href={`/dashboard/client-portal/tickets/${ticket.id}`}>
                                                Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">No has creado ningún ticket.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
                 {limit && PQRS.filter(p => p.clienteId === clientId).length > limit && (
                    <div className="text-center mt-4">
                        <Button variant="link" asChild>
                            <Link href="/dashboard/client-portal/tickets">Ver todos los tickets</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
