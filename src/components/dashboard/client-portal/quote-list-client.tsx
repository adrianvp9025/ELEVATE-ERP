'use client';

import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, Check, X } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { formatCurrency } from '@/lib/utils';
import type { CotizacionEstado } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';


export function QuoteListClient() {
    const { toast } = useToast();
    const empresaId = getCurrentEmpresaId();
    const { COTIZACIONES } = getCompanyData(empresaId);
    // En una app real, el ID del cliente vendría de la sesión.
    const clientId = 'cliente-1';
    const clientQuotes = COTIZACIONES.filter(q => q.clienteId === clientId);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const getStatusBadgeVariant = (status: CotizacionEstado) => {
        switch (status) {
          case 'aprobada': return 'default';
          case 'pendiente': return 'secondary';
          case 'rechazada': return 'destructive';
          case 'vencida': default: return 'outline';
        }
    };
    
    const handleAction = (action: 'approve' | 'reject', quoteId: string) => {
        toast({
            title: `Cotización ${action === 'approve' ? 'Aprobada' : 'Rechazada'}`,
            description: `Has ${action === 'approve' ? 'aprobado' : 'rechazado'} la cotización #${quoteId.split('-')[1]}.`,
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Mis Cotizaciones</CardTitle>
                <CardDescription>Listado de todas tus cotizaciones.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Fecha Creación</TableHead>
                                <TableHead>Fecha Vencimiento</TableHead>
                                <TableHead className="text-right">Valor</TableHead>
                                <TableHead className="text-center">Estado</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {clientQuotes.length > 0 ? clientQuotes.map(quote => (
                                <TableRow key={quote.id}>
                                    <TableCell className="font-mono text-xs">{quote.id.toUpperCase()}</TableCell>
                                    <TableCell>{isClient ? format(parseISO(quote.fechaCreacion), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                    <TableCell>{isClient ? format(parseISO(quote.fechaVencimiento), 'd MMM yyyy', { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                                    <TableCell className="text-right font-medium">{formatCurrency(quote.valorTotal, quote.moneda)}</TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant={getStatusBadgeVariant(quote.estado)} className="capitalize">{quote.estado}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right space-x-2">
                                        <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> PDF</Button>
                                        {quote.estado === 'pendiente' && (
                                            <>
                                                <Button size="sm" onClick={() => handleAction('approve', quote.id)}><Check className="mr-2 h-4 w-4" /> Aprobar</Button>
                                                <Button variant="destructive" size="sm" onClick={() => handleAction('reject', quote.id)}><X className="mr-2 h-4 w-4" /> Rechazar</Button>
                                            </>
                                        )}
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center">No se encontraron cotizaciones.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
