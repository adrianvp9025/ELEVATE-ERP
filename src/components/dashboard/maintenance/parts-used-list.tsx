'use client';
import { useState } from 'react';
import type { RepuestoUtilizado } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { Input } from '@/components/ui/input';

interface PartsUsedListProps {
  parts: RepuestoUtilizado[];
}

export function PartsUsedList({ parts: initialParts }: PartsUsedListProps) {
    const [parts, setParts] = useState(initialParts);
    
    const totalCost = parts.reduce((acc, part) => acc + (part.cantidad * part.costoUnitario), 0);

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle>Repuestos y Materiales Utilizados</CardTitle>
                    <Button variant="outline" size="sm">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Añadir Repuesto
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Referencia</TableHead>
                                <TableHead>Nombre</TableHead>
                                <TableHead className="text-right">Cantidad</TableHead>
                                <TableHead className="text-right">Costo Unit.</TableHead>
                                <TableHead className="text-right">Subtotal</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {parts.length > 0 ? parts.map(part => (
                                <TableRow key={part.id}>
                                    <TableCell className="font-mono">{part.referencia}</TableCell>
                                    <TableCell>{part.nombre}</TableCell>
                                    <TableCell className="text-right">{part.cantidad}</TableCell>
                                    <TableCell className="text-right">{formatCurrency(part.costoUnitario)}</TableCell>
                                    <TableCell className="text-right font-medium">{formatCurrency(part.cantidad * part.costoUnitario)}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">No se han registrado repuestos.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
            <CardFooter className="justify-end">
                <div className="flex items-center gap-4">
                    <span className="font-semibold">Costo Total de Repuestos:</span>
                    <span className="text-xl font-bold">{formatCurrency(totalCost)}</span>
                </div>
            </CardFooter>
        </Card>
    );
}
