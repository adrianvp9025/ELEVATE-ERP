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
import { PlusCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import type { Warranty } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';

export function WarrantyList() {
  const empresaId = getCurrentEmpresaId();
  const { GARANTIAS, CLIENTES, EQUIPOS } = getCompanyData(empresaId);

  const [warranties] = useState<Warranty[]>(GARANTIAS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredWarranties = useMemo(() => {
    return warranties
      .filter(w => 
        w.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        w.id.toLowerCase().includes(filter.toLowerCase()) || 
        CLIENTES.find(c => c.id === w.clienteId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(w => statusFilter === 'all' || w.estado === statusFilter)
      .filter(w => clientFilter === 'all' || w.clienteId === clientFilter);
  }, [warranties, filter, statusFilter, clientFilter, CLIENTES]);
  
  const getStatusBadgeVariant = (status: Warranty['estado']) => {
    switch (status) {
      case 'vigente': return 'default';
      case 'por_vencer': return 'secondary';
      case 'vencida': case 'cancelada': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusText = (status: Warranty['estado']) => {
    const map: Record<Warranty['estado'], string> = {
        vigente: 'Vigente',
        por_vencer: 'Por Vencer',
        vencida: 'Vencida',
        cancelada: 'Cancelada',
    };
    return map[status];
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Todas las Garantías</CardTitle>
                <CardDescription>
                Busca, filtra y gestiona las garantías registradas.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dashboard/warranties/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Registrar Garantía
                </Link>
            </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por nombre, ID o cliente..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
          />
          <Select value={clientFilter} onValueChange={setClientFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Cliente" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los clientes</SelectItem>
              {CLIENTES.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="vigente">Vigente</SelectItem>
              <SelectItem value="por_vencer">Por Vencer</SelectItem>
              <SelectItem value="vencida">Vencida</SelectItem>
              <SelectItem value="cancelada">Cancelada</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Garantía</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Equipo</TableHead>
              <TableHead>Fecha Vencimiento</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead><span className="sr-only">Acciones</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredWarranties.length > 0 ? (
              filteredWarranties.map((warranty) => (
                <TableRow key={warranty.id}>
                    <TableCell>
                        <div className="font-medium flex items-center gap-2">
                           <ShieldCheck className="h-4 w-4 text-primary" /> 
                           {warranty.nombre}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono ml-6">{warranty.id.toUpperCase()}</div>
                    </TableCell>
                    <TableCell>{CLIENTES.find(c => c.id === warranty.clienteId)?.nombre}</TableCell>
                    <TableCell>{EQUIPOS.find(e => e.id === warranty.equipoId)?.nombre}</TableCell>
                    <TableCell className="text-muted-foreground">{isClient ? format(parseISO(warranty.fechaFin), "d MMM, yyyy", { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(warranty.estado)}>{getStatusText(warranty.estado)}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/warranties/${warranty.id}`}>
                                Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No se encontraron garantías con los filtros actuales.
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
