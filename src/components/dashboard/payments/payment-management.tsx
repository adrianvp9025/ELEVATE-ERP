'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Download, Check, X, MoreHorizontal } from 'lucide-react';
import type { Pago, PagoEstado } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { formatCurrency } from '@/lib/utils';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export function PaymentManagement() {
  const empresaId = getCurrentEmpresaId();
  const { PAGOS, CLIENTES } = getCompanyData(empresaId);

  const [payments, setPayments] = useState<Pago[]>(PAGOS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');

  const filteredPayments = useMemo(() => {
    return payments
      .filter(p => 
        p.facturaId.toLowerCase().includes(filter.toLowerCase()) || 
        CLIENTES.find(c => c.id === p.clienteId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(p => statusFilter === 'all' || p.estado === statusFilter)
      .filter(p => clientFilter === 'all' || p.clienteId === clientFilter);
  }, [payments, filter, statusFilter, clientFilter, CLIENTES]);
  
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
        <CardTitle>Todos los Pagos</CardTitle>
        <CardDescription>
          Filtra y gestiona los pagos registrados en el sistema.
        </CardDescription>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por Factura ID o cliente..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="pagado">Pagado</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="vencido">Vencido</SelectItem>
              <SelectItem value="rechazado">Rechazado</SelectItem>
            </SelectContent>
          </Select>
           <Select value={clientFilter} onValueChange={setClientFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Cliente" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los clientes</SelectItem>
              {CLIENTES.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Factura ID</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha Venc.</TableHead>
              <TableHead className="text-right">Valor</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPayments.length > 0 ? (
              filteredPayments.map((pago) => (
                <TableRow key={pago.id}>
                    <TableCell className="font-mono">{pago.facturaId}</TableCell>
                    <TableCell className="font-medium">{CLIENTES.find(c => c.id === pago.clienteId)?.nombre}</TableCell>
                    <TableCell>{format(parseISO(pago.fechaVencimiento), 'd MMM yyyy', { locale: es })}</TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(pago.valor, pago.moneda)}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(pago.estado)} className="capitalize">{pago.estado}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem><Download className="mr-2 h-4 w-4" /> Descargar Factura</DropdownMenuItem>
                                {/* Logic for manual approval would go here */}
                                <DropdownMenuItem><Check className="mr-2 h-4 w-4" /> Aprobar Pago</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive"><X className="mr-2 h-4 w-4" /> Rechazar Pago</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No se encontraron pagos con los filtros actuales.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        </div>
      </CardContent>
    </Card>
  );
}
