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
import { PlusCircle, ArrowRight, Factory } from 'lucide-react';
import type { OrdenProduccion, EstadoProduccion } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductionSummaryCards } from './production-summary-cards';
import { ProductionStatusChart } from './production-status-chart';
import { Progress } from '@/components/ui/progress';

export function ProductionDashboard() {
  const empresaId = getCurrentEmpresaId();
  const { ORDENES_PRODUCCION, CLIENTES } = DB_DATA[empresaId];

  const [orders, setOrders] = useState<OrdenProduccion[]>(ORDENES_PRODUCCION);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<EstadoProduccion | 'all'>('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredOrders = useMemo(() => {
    return orders
      .filter(order => 
        order.nombreProducto.toLowerCase().includes(filter.toLowerCase()) ||
        order.id.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(order => statusFilter === 'all' || order.estado === statusFilter);
  }, [orders, filter, statusFilter]);
  
  const getStatusBadgeVariant = (status: EstadoProduccion) => {
    switch (status) {
      case 'entregada': return 'default';
      case 'en_produccion': return 'secondary';
      case 'retrasada': return 'destructive';
      case 'cancelada': return 'destructive';
      case 'planificada': default: return 'outline';
    }
  };

  const getStatusText = (status: EstadoProduccion) => {
    const map: Record<EstadoProduccion, string> = {
        planificada: 'Planificada',
        en_produccion: 'En Producción',
        control_calidad: 'Control de Calidad',
        lista_para_entrega: 'Lista para Entrega',
        entregada: 'Entregada',
        retrasada: 'Retrasada',
        cancelada: 'Cancelada',
    };
    return map[status];
  }
  
  const renderMobileView = () => (
    <div className="grid gap-4 md:hidden">
      {filteredOrders.length > 0 ? (
        filteredOrders.map((order) => (
          <Link key={order.id} href={`/dashboard/production/${order.id}`} className="block">
            <Card className="hover:bg-muted/50 transition-colors">
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between items-start gap-2">
                    <span className="font-semibold text-sm line-clamp-2">{order.nombreProducto}</span>
                    <Badge variant={getStatusBadgeVariant(order.estado)}>{getStatusText(order.estado)}</Badge>
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                    <p>Cliente: {CLIENTES.find(c => c.id === order.clienteId)?.nombre || 'N/A'}</p>
                    <p>Entrega: {isClient ? format(parseISO(order.fechaEntregaEstimada), "d MMM, yyyy", { locale: es }) : <Skeleton className="h-3 w-20 inline-block" />}</p>
                </div>
                <div>
                  <Progress value={order.progreso} className="h-2" />
                  <p className="text-right text-xs text-muted-foreground mt-1">{order.progreso}% completado</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          No se encontraron órdenes con los filtros actuales.
        </div>
      )}
    </div>
  );
  
  const renderDesktopView = () => (
      <div className="rounded-md border hidden md:block">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Orden / Producto</TableHead>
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
                          <Factory className="h-4 w-4 text-primary" /> 
                          {order.nombreProducto}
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
                          <Link href={`/dashboard/production/${order.id}`}>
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
  );


  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProductionStatusChart />
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Resumen Financiero</CardTitle>
            <CardDescription>Métricas clave del mes actual.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProductionSummaryCards />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                  <CardTitle>Listado de Órdenes</CardTitle>
                  <CardDescription>
                  Gestiona y haz seguimiento a todas las órdenes de producción.
                  </CardDescription>
              </div>
              <Button asChild>
                  <Link href="/dashboard/production/new">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Crear Orden
                  </Link>
              </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <Input
              placeholder="Buscar por producto o ID..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="max-w-sm"
            />
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as EstadoProduccion | 'all')}>
              <SelectTrigger className="sm:w-[180px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="planificada">Planificada</SelectItem>
                <SelectItem value="en_produccion">En Producción</SelectItem>
                <SelectItem value="control_calidad">Control de Calidad</SelectItem>
                <SelectItem value="lista_para_entrega">Lista para Entrega</SelectItem>
                <SelectItem value="entregada">Entregada</SelectItem>
                <SelectItem value="retrasada">Retrasada</SelectItem>
                <SelectItem value="cancelada">Cancelada</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {renderMobileView()}
          {renderDesktopView()}
        </CardContent>
      </Card>
    </div>
  );
}
