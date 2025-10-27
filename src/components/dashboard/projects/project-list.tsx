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
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { PlusCircle } from 'lucide-react';
import type { Proyecto } from '@/lib/types';
import { ProjectCard } from './project-card';

export function ProjectList() {
  const empresaId = getCurrentEmpresaId();
  const { PROYECTOS, CLIENTES, USUARIOS } = getCompanyData(empresaId);

  const [projects] = useState<Proyecto[]>(PROYECTOS);
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [technicianFilter, setTechnicianFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    return projects
      .filter(project => 
        project.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        project.id.toLowerCase().includes(filter.toLowerCase()) || 
        CLIENTES.find(c => c.id === project.clienteId)?.nombre.toLowerCase().includes(filter.toLowerCase())
      )
      .filter(project => statusFilter === 'all' || project.estado === statusFilter)
      .filter(project => technicianFilter === 'all' || project.tecnicosAsignados.includes(technicianFilter));
  }, [projects, filter, statusFilter, technicianFilter, CLIENTES]);

  const technicians = USUARIOS.filter(u => u.rol === 'tecnico');

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <CardTitle>Proyectos</CardTitle>
                <CardDescription>
                Crea, gestiona y haz seguimiento a los proyectos técnicos.
                </CardDescription>
            </div>
            <Button asChild>
                <Link href="/dashboard/projects/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Crear Proyecto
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
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="sm:w-[180px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="planificacion">Planificación</SelectItem>
              <SelectItem value="en_progreso">En Progreso</SelectItem>
              <SelectItem value="finalizado">Finalizado</SelectItem>
              <SelectItem value="cancelado">Cancelado</SelectItem>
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
      <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            No se encontraron proyectos con los filtros actuales.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
