'use client';
import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { PlusCircle, FileText, ArrowRight, FolderOpen } from 'lucide-react';
import type { Documento, EstadoFirma } from '@/lib/types';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Skeleton } from '@/components/ui/skeleton';


export function DocumentList() {
  const empresaId = getCurrentEmpresaId();
  const { DOCUMENTOS, CLIENTES } = getCompanyData(empresaId);
  const [isClient, setIsClient] = useState(false);
  const [documents, setDocuments] = useState<Documento[]>(DOCUMENTOS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [clientFilter, setClientFilter] = useState('all');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredDocuments = useMemo(() => {
    return documents
      .filter(doc => 
        doc.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        doc.id.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(doc => statusFilter === 'all' || doc.estadoFirmas === statusFilter)
      .filter(doc => clientFilter === 'all' || doc.clienteId === clientFilter);
  }, [documents, filter, statusFilter, clientFilter]);

  const getStatusBadgeVariant = (status: EstadoFirma) => {
    switch (status) {
      case 'COMPLETADO': return 'default';
      case 'PENDIENTE': return 'secondary';
      case 'RECHAZADO': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                 <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                        <BreadcrumbLink href="/dashboard/documents" className="flex items-center gap-2"><FolderOpen className="h-4 w-4" />Documentos</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                        <BreadcrumbLink href="#">Contratos</BreadcrumbLink>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <CardTitle className="mt-2">Contratos de Clientes</CardTitle>
                <CardDescription>
                  Listado de todos los documentos que requieren gestión o firma.
                </CardDescription>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Subir Documento
            </Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por nombre o ID..."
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
              <SelectValue placeholder="Estado de Firma" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="PENDIENTE">Pendiente</SelectItem>
              <SelectItem value="COMPLETADO">Completado</SelectItem>
              <SelectItem value="RECHAZADO">Rechazado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Documento</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Fecha de Subida</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead><span className="sr-only">Acciones</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDocuments.length > 0 ? (
              filteredDocuments.map((doc) => (
                <TableRow key={doc.id}>
                    <TableCell>
                        <div className="font-medium flex items-center gap-2">
                           <FileText className="h-4 w-4 text-primary" /> 
                           {doc.nombre}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono ml-6">{doc.id.toUpperCase()}</div>
                    </TableCell>
                    <TableCell>{CLIENTES.find(c => c.id === doc.clienteId)?.nombre}</TableCell>
                    <TableCell className="text-muted-foreground">{isClient ? format(parseISO(doc.fechaSubida), "d MMM, yyyy", { locale: es }) : <Skeleton className="h-4 w-24" />}</TableCell>
                    <TableCell className="text-center">
                        <Badge variant={getStatusBadgeVariant(doc.estadoFirmas)}>{doc.estadoFirmas}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button asChild variant="ghost" size="sm">
                            <Link href={`/dashboard/documents/${doc.id}`}>
                                Gestionar <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No se encontraron documentos con los filtros actuales.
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
