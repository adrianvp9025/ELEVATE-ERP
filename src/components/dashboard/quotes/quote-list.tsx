'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { PlusCircle, MoreHorizontal, ArrowRight } from 'lucide-react';
import type { Cotizacion, CotizacionEstado } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';

export function QuoteList() {
  const empresaId = getCurrentEmpresaId();
  const { COTIZACIONES, CLIENTES } = getCompanyData(empresaId);

  const [quotes] = useState<Cotizacion[]>(COTIZACIONES);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredQuotes = useMemo(() => {
    return quotes
      .filter(quote => 
        quote.id.toLowerCase().includes(filter.toLowerCase()) || 
        CLIENTES.find(c => c.id === quote.clienteId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(quote => statusFilter === 'all' || quote.estado === statusFilter);
  }, [quotes, filter, statusFilter, CLIENTES]);
  
  const getStatusBadgeVariant = (status: CotizacionEstado) => {
    switch (status) {
      case 'aprobada': return 'default';
      case 'pendiente': return 'secondary';
      case 'rechazada': return 'destructive';
      case 'vencida':
      case 'borrador':
      default: return 'outline';
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(value);
  }

  const getStatusText = (status: CotizacionEstado) => {
    const map: Record<CotizacionEstado, string> = {
        borrador: 'Borrador',
        pendiente: 'Pendiente',
        aprobada: 'Aprobada',
        rechazada: 'Rechazada',
        vencida: 'Vencida',
    };
    return map[status];
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Cotizaciones</CardTitle>
                <CardDescription>
                Crea, gestiona y haz seguimiento a las cotizaciones de venta.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dashboard/quotes/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear Cotización
                </Link>
            </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por ID o cliente..."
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
              <SelectItem value="borrador">Borrador</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="aprobada">Aprobada</SelectItem>
              <SelectItem value="rechazada">Rechazada</SelectItem>
              <SelectItem value="vencida">Vencida</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead className="text-right">Valor Total</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead><span className="sr-only">Acciones</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredQuotes.length > 0 ? (
              filteredQuotes.map((quote) => (
                <TableRow key={quote.id}>
                    <TableCell className="font-mono text-xs">{quote.id.toUpperCase()}</TableCell>
                    <TableCell className="font-medium">{CLIENTES.find(c => c.id === quote.clienteId)?.nombre}</TableCell>
                    <TableCell>{isClient ? format(parseISO(quote.fechaCreacion), "d MMM, yyyy", { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                    <TableCell className="text-right">{formatCurrency(quote.valorTotal)}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(quote.estado)}>{getStatusText(quote.estado)}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/quotes/${quote.id}`}>
                                Ver <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No se encontraron cotizaciones con los filtros actuales.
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
