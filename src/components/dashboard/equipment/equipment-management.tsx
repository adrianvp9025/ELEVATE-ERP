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
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { PlusCircle, MoreHorizontal, ArrowRight, Wrench } from 'lucide-react';
import type { Equipo, EquipoEstado } from '@/lib/types';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { EquipmentChart } from './equipment-chart';

export function EquipmentManagement() {
  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS, CLIENTES } = getCompanyData(empresaId);

  const [equipments] = useState<Equipo[]>(EQUIPOS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');

  const filteredEquipments = useMemo(() => {
    return equipments
      .filter(eq => 
        eq.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        eq.id.toLowerCase().includes(filter.toLowerCase()) || 
        eq.numeroSerie?.toLowerCase().includes(filter.toLowerCase()) ||
        CLIENTES.find(c => c.id === eq.clienteId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(eq => statusFilter === 'all' || eq.estado === statusFilter)
      .filter(eq => clientFilter === 'all' || eq.clienteId === clientFilter);
  }, [equipments, filter, statusFilter, clientFilter, CLIENTES]);

  const getStatusBadgeVariant = (status: EquipoEstado) => {
    switch (status) {
      case 'instalado': return 'default';
      case 'en_mantenimiento': return 'secondary';
      case 'fuera_de_servicio': return 'destructive';
      case 'planificado': default: return 'outline';
    }
  };

  const getStatusText = (status: EquipoEstado) => {
    const map: Record<EquipoEstado, string> = {
      instalado: 'Instalado',
      en_mantenimiento: 'En Mantenimiento',
      fuera_de_servicio: 'Fuera de Servicio',
      planificado: 'Planificado'
    };
    return map[status];
  };

  return (
    <div className="space-y-6">
      <EquipmentChart />
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                  <CardTitle>Inventario de Equipos</CardTitle>
                  <CardDescription>
                  Gestiona y haz seguimiento a todos los equipos instalados.
                  </CardDescription>
              </div>
              <Button asChild>
                  <Link href="/dashboard/equipment/new">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Registrar Equipo
                  </Link>
              </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <Input
              placeholder="Buscar por nombre, ID, serie..."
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
                <SelectItem value="instalado">Instalado</SelectItem>
                <SelectItem value="en_mantenimiento">En Mantenimiento</SelectItem>
                <SelectItem value="fuera_de_servicio">Fuera de Servicio</SelectItem>
                <SelectItem value="planificado">Planificado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre / ID</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead className="text-center">Estado</TableHead>
                <TableHead><span className="sr-only">Acciones</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEquipments.length > 0 ? (
                filteredEquipments.map((eq) => (
                  <TableRow key={eq.id}>
                      <TableCell>
                          <div className="font-medium">{eq.nombre}</div>
                          <div className="text-xs text-muted-foreground font-mono">{eq.id.toUpperCase()}</div>
                      </TableCell>
                      <TableCell>{CLIENTES.find(c => c.id === eq.clienteId)?.nombre}</TableCell>
                      <TableCell className="text-muted-foreground">{eq.ubicacion}</TableCell>
                      <TableCell className="text-center">
                          <Badge variant={getStatusBadgeVariant(eq.estado)}>{getStatusText(eq.estado)}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                          <Button asChild variant="ghost" size="sm">
                              <Link href={`/dashboard/equipment/${eq.id}`}>
                                  Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                              </Link>
                          </Button>
                      </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No se encontraron equipos con los filtros actuales.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
