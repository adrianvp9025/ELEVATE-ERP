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
import { PQRS, CLIENTES } from '@/lib/data';
import { ArrowRight, Bot } from 'lucide-react';
import type { Pqrs, PqrsEstado, PqrsTipo } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { TicketsStatusChart } from './tickets-status-chart';
import { Skeleton } from '@/components/ui/skeleton';

export function TicketManagement() {
  const [tickets, setTickets] = useState<Pqrs[]>(PQRS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredTickets = useMemo(() => {
    return tickets
      .filter(p => 
        p.id.toLowerCase().includes(filter.toLowerCase()) || 
        p.titulo.toLowerCase().includes(filter.toLowerCase()) ||
        CLIENTES.find(c => c.id === p.clienteId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(p => statusFilter === 'all' || p.estado === statusFilter)
      .filter(p => clientFilter === 'all' || p.clienteId === clientFilter);
  }, [tickets, filter, statusFilter, clientFilter]);
  
  const getStatusBadgeVariant = (status: PqrsEstado) => {
    switch (status) {
        case 'cerrado':
        case 'resuelto':
            return 'default';
        case 'en_progreso': 
            return 'secondary';
        case 'abierto':
        default:
            return 'destructive';
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Bandeja de Entrada de Tickets</CardTitle>
            <CardDescription>
              Filtra y gestiona los tickets de soporte de los clientes.
            </CardDescription>
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <Input
                placeholder="Buscar por ID, título o cliente..."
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
                  <SelectItem value="abierto">Abierto</SelectItem>
                  <SelectItem value="en_progreso">En Progreso</SelectItem>
                  <SelectItem value="resuelto">Resuelto</SelectItem>
                  <SelectItem value="cerrado">Cerrado</SelectItem>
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
                  <TableHead>ID / Tipo</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Fecha Creación</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.length > 0 ? (
                  filteredTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                        <TableCell>
                            <div className="font-mono text-xs">{ticket.id.toUpperCase()}</div>
                            <div className="text-muted-foreground capitalize text-xs">{ticket.tipo}</div>
                        </TableCell>
                        <TableCell className="font-medium">{CLIENTES.find(c => c.id === ticket.clienteId)?.nombre}</TableCell>
                        <TableCell>{ticket.titulo}</TableCell>
                        <TableCell>{isClient ? format(parseISO(ticket.fechaCreacion), 'd MMM yyyy, HH:mm', { locale: es }) : <Skeleton className="h-4 w-32" />}</TableCell>
                        <TableCell className="text-center">
                            <div className="flex flex-col items-center gap-1">
                                <Badge variant={getStatusBadgeVariant(ticket.estado)} className="capitalize">{ticket.estado.replace(/_/g, ' ')}</Badge>
                                {ticket.respuestaIA && !ticket.revisadoPorHumano && (
                                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                                        <Bot className="mr-1 h-3 w-3" /> IA
                                    </Badge>
                                )}
                            </div>
                        </TableCell>
                        <TableCell className="text-right">
                             <Button asChild variant="outline" size="sm">
                                <Link href={`/dashboard/tickets/${ticket.id}`}>
                                    Gestionar <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No se encontraron tickets con los filtros actuales.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-6 lg:col-span-1">
        <TicketsStatusChart />
      </div>
    </div>
  );
}
