'use client';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, CreditCard } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { formatCurrency } from '@/lib/utils';
import type { PagoEstado } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function PaymentList() {
    const empresaId = getCurrentEmpresaId();
    const { PAGOS } = getCompanyData(empresaId);
    // En una app real, el ID del cliente vendría de la sesión.
    const clientId = 'cliente-1';
    const clientPayments = PAGOS.filter(p => p.clienteId === clientId);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const getStatusBadgeVariant = (status: PagoEstado) => {
        switch (status) {
            case 'pagado': return 'default';
            case 'vencido': return 'destructive';
            case 'rechazado': return 'destructive';
            case 'pendiente': default: return 'secondary';
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Historial de Pagos y Facturas</CardTitle>
                <CardDescription>Consulta el estado de tus facturas y los pagos realizados.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Factura ID</TableHead>
                                <TableHead>Descripción</TableHead>
                                <TableHead>Fecha Vencimiento</TableHead>
                                <TableHead className="text-right">Valor</TableHead>
                                <TableHead className="text-center">Estado</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clientPayments.length > 0 ? clientPayments.map(pago => (
                                <TableRow key={pago.id}>
                                    <TableCell className="font-mono">{pago.facturaId}</TableCell>
                                    <TableCell className="text-muted-foreground">{pago.descripcion}</TableCell>
                                    <TableCell>{isClient ? format(parseISO(pago.fechaVencimiento), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                    <TableCell className="text-right font-medium">{formatCurrency(pago.valor, pago.moneda)}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={getStatusBadgeVariant(pago.estado)} className="capitalize">{pago.estado}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Button variant="outline" size="sm" disabled={!pago.facturaUrl}><Download className="mr-2 h-4 w-4" /> Factura</Button>
                                        {(pago.estado === 'pendiente' || pago.estado === 'vencido') && <Button size="sm"><CreditCard className="mr-2 h-4 w-4" /> Pagar</Button>}
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">No se encontraron pagos o facturas.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
