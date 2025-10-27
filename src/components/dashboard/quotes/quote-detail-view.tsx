'use client';

import type { Cotizacion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CLIENTES, USUARIOS, ZONAS_DE_TRABAJO } from '@/lib/data';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, User, MapPin, Hash, MessageSquare, Briefcase, FileText } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency } from '@/lib/utils';
import { QuoteHistoryTimeline } from './quote-history-timeline';
import { QuoteActions } from './quote-actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface QuoteDetailViewProps {
  quote: Cotizacion;
}

export function QuoteDetailView({ quote }: QuoteDetailViewProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'aprobada': return 'default';
      case 'pendiente': return 'secondary';
      case 'rechazada': return 'destructive';
      case 'vencida': case 'borrador': default: return 'outline';
    }
  };

  const getStatusText = (status: string) => {
    const map: { [key: string]: string } = {
        borrador: 'Borrador', pendiente: 'Pendiente',
        aprobada: 'Aprobada', rechazada: 'Rechazada', vencida: 'Vencida'
    };
    return map[status];
  };

  const cliente = CLIENTES.find(c => c.id === quote.clienteId);
  const vendedor = USUARIOS.find(u => u.id === quote.vendedorId);
  const zona = ZONAS_DE_TRABAJO.find(z => z.id === quote.zonaTrabajoId);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <CardTitle className="text-2xl">Cotización #{quote.id.split('-')[1]}</CardTitle>
                            <CardDescription>
                                Creada el {isClient ? format(parseISO(quote.fechaCreacion), "PPPp", { locale: es }) : <Skeleton className="h-4 w-40" />}
                            </CardDescription>
                        </div>
                        <Badge variant={getStatusBadgeVariant(quote.estado)} className="text-base">
                            {getStatusText(quote.estado)}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><Briefcase className="h-5 w-5 mt-1 text-primary" /><div><strong>Cliente:</strong><p>{cliente?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><User className="h-5 w-5 mt-1 text-primary" /><div><strong>Vendedor:</strong><p>{vendedor?.nombre}</p></div></div>
                        <div className="flex items-start gap-3"><MapPin className="h-5 w-5 mt-1 text-primary" /><div><strong>Zona:</strong><p>{zona?.nombreZona}</p></div></div>
                        <div className="flex items-start gap-3"><Calendar className="h-5 w-5 mt-1 text-primary" /><div><strong>Vencimiento:</strong><p>{isClient ? format(parseISO(quote.fechaVencimiento), "PPP", { locale: es }) : <Skeleton className="h-4 w-24" />}</p></div></div>
                    </div>
                    <Separator />
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><FileText className="h-5 w-5" /> Conceptos</h4>
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Descripción</TableHead>
                                        <TableHead className="text-right">Cant.</TableHead>
                                        <TableHead className="text-right">Vlr. Unitario</TableHead>
                                        <TableHead className="text-right">Subtotal</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {quote.conceptos.map(c => (
                                        <TableRow key={c.id}>
                                            <TableCell>{c.descripcion}</TableCell>
                                            <TableCell className="text-right">{c.cantidad}</TableCell>
                                            <TableCell className="text-right">{formatCurrency(c.valorUnitario, quote.moneda)}</TableCell>
                                            <TableCell className="text-right font-medium">{formatCurrency(c.subtotal, quote.moneda)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        <div className="flex justify-end mt-2">
                            <div className="text-right">
                                <p className="text-muted-foreground">Valor Total</p>
                                <p className="text-2xl font-bold">{formatCurrency(quote.valorTotal, quote.moneda)}</p>
                            </div>
                        </div>
                    </div>
                     
                    {quote.comentariosVendedor && (
                        <div>
                            <h4 className="font-semibold mb-2 flex items-center gap-2"><MessageSquare className="h-5 w-5" /> Comentarios del Vendedor</h4>
                            <p className="text-muted-foreground whitespace-pre-wrap p-3 bg-muted/50 rounded-md">{quote.comentariosVendedor}</p>
                        </div>
                    )}
                    
                    {quote.comentariosCliente && (
                         <Alert variant="default">
                            <MessageSquare className="h-4 w-4" />
                            <AlertTitle className="font-semibold">Comentarios del Cliente</AlertTitle>
                            <AlertDescription className="text-foreground">
                                {quote.comentariosCliente}
                            </AlertDescription>
                        </Alert>
                    )}

                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
            <QuoteActions quote={quote} />
            <Card>
                <CardHeader>
                    <CardTitle>Historial de la Cotización</CardTitle>
                </CardHeader>
                <CardContent>
                    <QuoteHistoryTimeline history={quote.historialCambios} />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
