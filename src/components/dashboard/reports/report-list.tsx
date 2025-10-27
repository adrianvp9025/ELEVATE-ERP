'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { ReportCard } from './report-card';
import { PlusCircle, BarChart } from 'lucide-react';
import Link from 'next/link';
import type { ReporteTecnico } from '@/lib/types';

export function ReportList() {
  const empresaId = getCurrentEmpresaId();
  const { REPORTES_TECNICOS, ZONAS_DE_TRABAJO, USUARIOS } = getCompanyData(empresaId);

  const [reports, setReports] = useState<ReporteTecnico[]>(REPORTES_TECNICOS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [zoneFilter, setZoneFilter] = useState('all');
  const [technicianFilter, setTechnicianFilter] = useState('all');

  const filteredReports = useMemo(() => {
    return reports
      .filter(report => report.id.toLowerCase().includes(filter.toLowerCase()) || report.descripcion.toLowerCase().includes(filter.toLowerCase()))
      .filter(report => statusFilter === 'all' || report.estado === statusFilter)
      .filter(report => zoneFilter === 'all' || report.zonaTrabajoId === zoneFilter)
      .filter(report => technicianFilter === 'all' || report.tecnicoId === technicianFilter);
  }, [reports, filter, statusFilter, zoneFilter, technicianFilter]);
  
  const technicians = USUARIOS.filter(u => u.rol === 'tecnico');

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Reportes Técnicos</CardTitle>
                <CardDescription>
                Busca, filtra y gestiona los reportes técnicos de campo.
                </CardDescription>
            </div>
             <div className="flex items-center gap-2">
                <Button asChild variant="outline">
                    <Link href="/dashboard/reports/calendar-productivity">
                        <BarChart className="mr-2 h-4 w-4" />
                        Ver Productividad
                    </Link>
                </Button>
                <Button asChild>
                    <Link href="/dashboard/reports/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Crear Reporte
                    </Link>
                </Button>
            </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-4">
          <Input
            placeholder="Buscar por ID o descripción..."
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
              <SelectItem value="en_revision">En Revisión</SelectItem>
              <SelectItem value="aprobado">Aprobado</SelectItem>
              <SelectItem value="rechazado">Rechazado</SelectItem>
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
          <Select value={zoneFilter} onValueChange={setZoneFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Zona" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las zonas</SelectItem>
              {ZONAS_DE_TRABAJO.map(z => <SelectItem key={z.id} value={z.id}>{z.nombreZona}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            No se encontraron reportes con los filtros actuales.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
