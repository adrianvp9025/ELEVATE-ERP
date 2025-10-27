'use client';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import type { TechnicalTask } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';


export function ClientTaskList() {
    const empresaId = getCurrentEmpresaId();
    const { TAREAS_TECNICAS, EQUIPOS, USUARIOS } = getCompanyData(empresaId);
    const clientId = 'cliente-1';
    const clientTasks = TAREAS_TECNICAS.filter(t => t.clienteId === clientId && t.status === 'finalizada');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Historial de Tareas</CardTitle>
                <CardDescription>Aquí puedes ver el historial de las tareas técnicas completadas en tus equipos.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Fecha de Finalización</TableHead>
                                <TableHead>Tarea</TableHead>
                                <TableHead>Equipo</TableHead>
                                <TableHead>Técnico</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clientTasks.length > 0 ? clientTasks.map(task => (
                                <TableRow key={task.id}>
                                    <TableCell>{isClient ? format(parseISO(task.updatedAt), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                    <TableCell className="font-medium">{task.title}</TableCell>
                                    <TableCell>{EQUIPOS.find(e => e.id === task.relatedEquipment)?.nombre || 'N/A'}</TableCell>
                                    <TableCell className="text-muted-foreground">{USUARIOS.find(u => u.id === task.assignedTo)?.nombre}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">No hay tareas finalizadas para mostrar.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
