'use client';
import { useState, useMemo } from 'react';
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
import { getCurrentEmpresaId } from '@/lib/auth';
import { DB_DATA } from '@/lib/data';
import { PlusCircle, ArrowRight, HardHat } from 'lucide-react';
import type { OrdenInstalacion, EstadoInstalacion } from '@/lib/types';
import { Progress } from '@/components/ui/progress';

export function InstallationList() {
  const empresaId = getCurrentEmpresaId();
  const { ORDENES_INSTALACION = [], CLIENTES, USUARIOS } = DB_DATA[empresaId] || {};

  const [orders, setOrders] = useState<OrdenInstalacion[]>(ORDENES_INSTALACION);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<EstadoInstalacion | 'all'>('all');

  const filteredOrders = useMemo(() => {
    return orders
      .filter(order => 
        order.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        order.id.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(order => statusFilter === 'all' || order.estado === statusFilter);
  }, [orders, filter, statusFilter]);
  
  const getStatusBadgeVariant = (status: EstadoInstalacion) => {
    switch (status) {
      case 'completada': return 'default';
      case 'en_ejecucion': case 'auditoria': return 'secondary';
      case 'cancelada': return 'destructive';
      case 'pendiente': default: return 'outline';
    }
  };

  const getStatusText = (status: EstadoInstalacion) => {
    const map: Record<EstadoInstalacion, string> = {
        pendiente: 'Pendiente',
        en_ejecucion: 'En Ejecución',
        auditoria: 'En Auditoría',
        completada: 'Completada',
        cancelada: 'Cancelada',
    };
    return map[status];
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Órdenes de Instalación</CardTitle>
                <CardDescription>
                Gestiona y haz seguimiento a todas las órdenes de instalación.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dashboard/installations/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear Orden
                </Link>
            </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por nombre o ID..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
          />
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as EstadoInstalacion | 'all')}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="en_ejecucion">En Ejecución</SelectItem>
              <SelectItem value="auditoria">En Auditoría</SelectItem>
              <SelectItem value="completada">Completada</SelectItem>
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
              <TableHead>Orden</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Progreso</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead><span className="sr-only">Acciones</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <TableRow key={order.id}>
                    <TableCell>
                        <div className="font-medium flex items-center gap-2">
                           <HardHat className="h-4 w-4 text-primary" /> 
                           {order.nombre}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono ml-6">{order.id.toUpperCase()}</div>
                    </TableCell>
                    <TableCell>{CLIENTES.find(c => c.id === order.clienteId)?.nombre || 'N/A'}</TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <Progress value={order.progreso} className="w-24 h-2" />
                            <span className="text-xs text-muted-foreground">{order.progreso}%</span>
                        </div>
                    </TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(order.estado)}>{getStatusText(order.estado)}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/installations/${order.id}`}>
                                Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No se encontraron órdenes con los filtros actuales.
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
