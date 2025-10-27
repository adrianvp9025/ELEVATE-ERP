'use client';

import type { InventarioItem } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ZONAS_DE_TRABAJO, MOVIMIENTOS_INVENTARIO, USUARIOS } from '@/lib/data';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Box, Tag, DollarSign, MapPin, Hash, CheckCircle, XCircle, ArrowDown, ArrowUp } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface InventoryDetailViewProps {
  item: InventarioItem;
}

export function InventoryDetailView({ item }: InventoryDetailViewProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const getCategoryText = (category: string) => {
    const map: { [key: string]: string } = {
        repuesto: 'Repuesto',
        herramienta: 'Herramienta',
        consumible: 'Consumible'
    };
    return map[category] || 'Desconocido';
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'activo': return 'default';
      case 'fuera_de_uso': return 'secondary';
      case 'dado_de_baja': return 'destructive';
      default: return 'outline';
    }
  };

  const getMovementTypeIcon = (type: string) => {
    if (type === 'entrada') return <ArrowUp className="h-4 w-4 text-green-500" />;
    return <ArrowDown className="h-4 w-4 text-red-500" />;
  }

  const location = ZONAS_DE_TRABAJO.find(z => z.id === item.ubicacionId);
  const movements = MOVIMIENTOS_INVENTARIO.filter(m => m.itemId === item.id);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row gap-6">
                        {item.imageUrl ? (
                             <Image 
                                src={item.imageUrl} 
                                alt={item.nombre} 
                                width={150} 
                                height={150} 
                                className="rounded-lg object-cover aspect-square border"
                                data-ai-hint="inventory item"
                            />
                        ) : (
                             <div className="w-full md:w-[150px] aspect-square bg-muted rounded-lg flex items-center justify-center shrink-0">
                                <Box className="h-16 w-16 text-muted-foreground" />
                            </div>
                        )}
                        <div className="flex-1">
                            <div className="flex flex-wrap justify-between items-start gap-2">
                                <div>
                                    <CardTitle className="text-2xl">{item.nombre}</CardTitle>
                                    <CardDescription>
                                        Código: {item.codigo}
                                    </CardDescription>
                                </div>
                                <Badge variant={getStatusBadgeVariant(item.estado)} className="text-base capitalize">
                                    {item.estado.replace('_', ' ')}
                                </Badge>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4 mt-4 text-sm">
                                <div className="flex items-start gap-3"><Tag className="h-5 w-5 mt-1 text-primary" /><div><strong>Categoría:</strong><p>{getCategoryText(item.categoria)}</p></div></div>
                                <div className="flex items-start gap-3"><MapPin className="h-5 w-5 mt-1 text-primary" /><div><strong>Almacén/Zona:</strong><p>{location?.nombreZona}</p></div></div>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                     <Separator />
                     <div className="grid sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3"><DollarSign className="h-5 w-5 mt-1 text-primary" /><div><strong>Costo Unitario:</strong><p>{formatCurrency(item.costoUnitario, 'COP')}</p></div></div>
                     </div>
                     <div className="space-y-2">
                        <h4 className="font-semibold flex items-center gap-2"><Box className="h-5 w-5" /> Stock</h4>
                        <div className="flex gap-8">
                            <div><p className="text-muted-foreground">Cantidad Actual</p><p className="text-2xl font-bold">{item.stock}</p></div>
                            <div><p className="text-muted-foreground">Stock Mínimo</p><p className="text-2xl font-bold">{item.stockMinimo}</p></div>
                        </div>
                     </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="history" className="w-full">
                <TabsList>
                    <TabsTrigger value="history">Historial de Movimientos</TabsTrigger>
                </TabsList>
                <TabsContent value="history">
                    <Card>
                        <CardHeader><CardTitle>Bitácora</CardTitle></CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Fecha</TableHead>
                                        <TableHead>Tipo</TableHead>
                                        <TableHead className="text-right">Cantidad</TableHead>
                                        <TableHead>Usuario</TableHead>
                                        <TableHead>Referencia</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {movements.length > 0 ? movements.map(mov => (
                                        <TableRow key={mov.id}>
                                            <TableCell>
                                              {isClient ? format(parseISO(mov.fecha), 'd MMM yyyy, HH:mm', { locale: es }) : <Skeleton className="h-4 w-32" />}
                                            </TableCell>
                                            <TableCell className="capitalize flex items-center gap-2">
                                                {getMovementTypeIcon(mov.tipo)} {mov.tipo}
                                            </TableCell>
                                            <TableCell className={cn("text-right font-medium", mov.tipo === 'entrada' ? 'text-green-600' : 'text-red-600' )}>
                                                {mov.tipo === 'entrada' ? '+' : '-'}{mov.cantidad}
                                            </TableCell>
                                            <TableCell>{USUARIOS.find(u => u.id === mov.usuarioId)?.nombre}</TableCell>
                                            <TableCell className="text-muted-foreground">{mov.referencia || '-'}</TableCell>
                                        </TableRow>
                                    )) : (
                                        <TableRow><TableCell colSpan={5} className="h-24 text-center">No hay movimientos registrados para este ítem.</TableCell></TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader><CardTitle>Acciones Rápidas</CardTitle></CardHeader>
                <CardContent className="flex flex-col gap-2">
                    <Button variant="outline">Registrar Entrada</Button>
                    <Button variant="outline">Registrar Salida</Button>
                    <Button variant="destructive" className="mt-4">Dar de Baja Ítem</Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
