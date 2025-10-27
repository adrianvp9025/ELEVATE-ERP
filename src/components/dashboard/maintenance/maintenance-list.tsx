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
import { getCurrentEmpresaId } from '@/lib/auth';
import { DB_DATA } from '@/lib/data';
import { PlusCircle, ArrowRight, PenTool, AlertTriangle } from 'lucide-react';
import type { OrdenMantenimiento, EstadoMantenimiento, PrioridadMantenimiento } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';

export function MaintenanceList() {
  const empresaId = getCurrentEmpresaId();
  const { ORDENES_MANTENIMIENTO, EQUIPOS, USUARIOS } = DB_DATA[empresaId];

  const [orders, setOrders] = useState<OrdenMantenimiento[]>(ORDENES_MANTENIMIENTO);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<EstadoMantenimiento | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<PrioridadMantenimiento | 'all'>('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const tecnicos = USUARIOS.filter(u => u.rol === 'tecnico');

  const filteredOrders = useMemo(() => {
    return orders
      .filter(order => 
        order.id.toLowerCase().includes(filter.toLowerCase()) ||
        EQUIPOS.find(e => e.id === order.equipoId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(order => statusFilter === 'all' || order.estado === statusFilter)
      .filter(order => priorityFilter === 'all' || order.prioridad === priorityFilter);
  }, [orders, filter, statusFilter, priorityFilter, EQUIPOS]);
  
  const getStatusBadgeVariant = (status: EstadoMantenimiento) => {
    switch (status) {
      case 'cerrado':
      case 'finalizado': return 'default';
      case 'en_proceso': return 'secondary';
      case 'pendiente': default: return 'outline';
    }
  };

  const getPriorityBadgeVariant = (priority: PrioridadMantenimiento) => {
    switch (priority) {
      case 'alta': return 'destructive';
      case 'media': return 'secondary';
      case 'baja': default: return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Listado de Órdenes</CardTitle>
                <CardDescription>
                Gestiona y haz seguimiento a todas las órdenes de mantenimiento.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dashboard/maintenance/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear Orden
                </Link>
            </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por ID u equipo..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="max-w-sm"
          />
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as EstadoMantenimiento | 'all')}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="en_proceso">En Proceso</SelectItem>
              <SelectItem value="finalizado">Finalizado</SelectItem>
              <SelectItem value="cerrado">Cerrado</SelectItem>
            </SelectContent>
          </Select>
           <Select value={priorityFilter} onValueChange={(v) => setPriorityFilter(v as PrioridadMantenimiento | 'all')}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Prioridad" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las prioridades</SelectItem>
              <SelectItem value="alta">Alta</SelectItem>
              <SelectItem value="media">Media</SelectItem>
              <SelectItem value="baja">Baja</SelectItem>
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
              <TableHead>Equipo</TableHead>
              <TableHead>Técnico</TableHead>
              <TableHead>Fecha Programada</TableHead>
              <TableHead className="text-center">Prioridad</TableHead>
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
                           <PenTool className="h-4 w-4 text-primary" /> 
                           {order.tipo === 'preventivo' ? 'Mantenimiento Preventivo' : 'Mantenimiento Correctivo'}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono ml-6">{order.id.toUpperCase()}</div>
                    </TableCell>
                    <TableCell>{EQUIPOS.find(c => c.id === order.equipoId)?.nombre || 'N/A'}</TableCell>
                     <TableCell>{USUARIOS.find(u => u.id === order.tecnicoAsignadoId)?.nombre || 'N/A'}</TableCell>
                    <TableCell>{isClient ? format(parseISO(order.fechaProgramada), "d MMM, yyyy", { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getPriorityBadgeVariant(order.prioridad)} className="capitalize">{order.prioridad}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(order.estado)} className="capitalize">{order.estado.replace('_', ' ')}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/maintenance/${order.id}`}>
                                Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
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
