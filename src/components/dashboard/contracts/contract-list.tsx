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
import { PlusCircle, ArrowRight, Handshake } from 'lucide-react';
import type { Contract, ContractStatus } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';

export function ContractList() {
  const empresaId = getCurrentEmpresaId();
  const { CONTRATOS, CLIENTES } = getCompanyData(empresaId);

  const [contracts] = useState<Contract[]>(CONTRATOS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredContracts = useMemo(() => {
    return contracts
      .filter(contract => 
        contract.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        contract.id.toLowerCase().includes(filter.toLowerCase()) || 
        CLIENTES.find(c => c.id === contract.clienteId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(contract => statusFilter === 'all' || contract.estado === statusFilter)
      .filter(contract => clientFilter === 'all' || contract.clienteId === clientFilter);
  }, [contracts, filter, statusFilter, clientFilter, CLIENTES]);
  
  const getStatusBadgeVariant = (status: ContractStatus) => {
    switch (status) {
      case 'activo': return 'default';
      case 'pendiente_firma': return 'secondary';
      case 'vencido': case 'cancelado': return 'destructive';
      case 'borrador': default: return 'outline';
    }
  };

  const getStatusText = (status: ContractStatus) => {
    const map: Record<ContractStatus, string> = {
        borrador: 'Borrador',
        pendiente_firma: 'Pendiente Firma',
        activo: 'Activo',
        vencido: 'Vencido',
        cancelado: 'Cancelado',
    };
    return map[status];
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Todos los Contratos</CardTitle>
                <CardDescription>
                Busca, filtra y gestiona los contratos.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dashboard/contracts/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear Contrato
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
              <SelectItem value="activo">Activo</SelectItem>
              <SelectItem value="pendiente_firma">Pendiente Firma</SelectItem>
              <SelectItem value="vencido">Vencido</SelectItem>
              <SelectItem value="cancelado">Cancelado</SelectItem>
              <SelectItem value="borrador">Borrador</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contrato</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha Vencimiento</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead><span className="sr-only">Acciones</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredContracts.length > 0 ? (
              filteredContracts.map((contract) => (
                <TableRow key={contract.id}>
                    <TableCell>
                        <div className="font-medium flex items-center gap-2">
                           <Handshake className="h-4 w-4 text-primary" /> 
                           {contract.nombre}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">{contract.id.toUpperCase()}</div>
                    </TableCell>
                    <TableCell>{CLIENTES.find(c => c.id === contract.clienteId)?.nombre}</TableCell>
                    <TableCell className="text-muted-foreground">{isClient ? format(parseISO(contract.fechaFin), "d MMM, yyyy", { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(contract.estado)}>{getStatusText(contract.estado)}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/contracts/${contract.id}`}>
                                Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No se encontraron contratos con los filtros actuales.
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
