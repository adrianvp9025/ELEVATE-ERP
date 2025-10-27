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
import { PlusCircle, ArrowRight, MoreHorizontal, PlayCircle } from 'lucide-react';
import type { TechnicalTask, TaskStatus } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Skeleton } from '@/components/ui/skeleton';

export function TaskList() {
  const empresaId = getCurrentEmpresaId();
  const { TAREAS_TECNICAS, USUARIOS, EQUIPOS } = getCompanyData(empresaId);
  const [isClient, setIsClient] = useState(false);
  const [tasks, setTasks] = useState<TechnicalTask[]>(TAREAS_TECNICAS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [technicianFilter, setTechnicianFilter] = useState('all');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter(task => 
        task.title.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(task => statusFilter === 'all' || task.status === statusFilter)
      .filter(task => technicianFilter === 'all' || task.assignedTo === technicianFilter);
  }, [tasks, filter, statusFilter, technicianFilter]);

  const getStatusBadgeVariant = (status: TaskStatus) => {
    switch (status) {
      case 'finalizada': return 'default';
      case 'en_curso': return 'secondary';
      case 'pendiente': return 'outline';
      default: return 'outline';
    }
  };

  const technicians = USUARIOS.filter(u => u.rol === 'tecnico');

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Listado de Tareas</CardTitle>
                <CardDescription>
                Filtra y gestiona todas las tareas técnicas programadas.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dashboard/tasks/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear Tarea
                </Link>
            </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por título..."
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
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="en_curso">En Curso</SelectItem>
              <SelectItem value="finalizada">Finalizada</SelectItem>
            </SelectContent>
          </Select>
           <Select value={technicianFilter} onValueChange={setTechnicianFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Técnico" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los técnicos</SelectItem>
              {technicians.map(t => <SelectItem key={t.id} value={t.id}>{t.nombre}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tarea</TableHead>
              <TableHead>Técnico Asignado</TableHead>
              <TableHead>Equipo</TableHead>
              <TableHead>Fecha Límite</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TableRow key={task.id}>
                    <TableCell>
                        <div className="font-medium">{task.title}</div>
                        <div className="text-xs text-muted-foreground font-mono">{task.id.toUpperCase()}</div>
                    </TableCell>
                    <TableCell>{USUARIOS.find(u => u.id === task.assignedTo)?.nombre}</TableCell>
                    <TableCell>{EQUIPOS.find(e => e.id === task.relatedEquipment)?.nombre || 'N/A'}</TableCell>
                    <TableCell>{isClient ? format(parseISO(task.dueDate), "d MMM, yyyy", { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(task.status)} className="capitalize">{task.status.replace('_', ' ')}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                            <Button asChild variant="outline" size="sm">
                                <Link href={`/dashboard/tasks/${task.id}/execute`}>
                                    <PlayCircle className="mr-2 h-4 w-4" />
                                    Ejecutar
                                </Link>
                            </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal /></Button></DropdownMenuTrigger>
                                <DropdownMenuContent>
                                    <DropdownMenuItem asChild><Link href={`/dashboard/tasks/${task.id}/edit`}>Editar Tarea</Link></DropdownMenuItem>
                                    <DropdownMenuItem>Marcar como Finalizada</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Cancelar Tarea</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No se encontraron tareas con los filtros actuales.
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
