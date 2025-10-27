import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { Proyecto, ProyectoEstado } from '@/lib/types';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Calendar, User, ArrowRight, ClipboardList } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface ProjectCardProps {
  project: Proyecto;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getStatusBadgeVariant = (status: ProyectoEstado): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'finalizado':
        return 'default';
      case 'en_progreso':
        return 'secondary';
      case 'cancelado':
        return 'destructive';
      case 'planificacion':
      default:
        return 'outline';
    }
  };

  const getStatusText = (status: ProyectoEstado) => {
    const map: Record<ProyectoEstado, string> = {
        planificacion: 'Planificación',
        en_progreso: 'En Progreso',
        finalizado: 'Finalizado',
        cancelado: 'Cancelado',
        pendiente: 'Pendiente'
    };
    return map[status];
  }

  const empresaId = getCurrentEmpresaId();
  const { CLIENTES } = getCompanyData(empresaId);
  const cliente = CLIENTES.find(c => c.id === project.clienteId);
  const formattedDate = isClient ? format(parseISO(project.fechaFinEstimada), "d 'de' MMMM, yyyy", { locale: es }) : null;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start gap-2">
            <CardTitle className="text-lg line-clamp-2">{project.nombre}</CardTitle>
            <Badge variant={getStatusBadgeVariant(project.estado)} className="capitalize shrink-0">{getStatusText(project.estado)}</Badge>
        </div>
        <CardDescription className="flex items-center gap-2 pt-1">
            <ClipboardList className="h-4 w-4" />
            <span>{project.id.toUpperCase()}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4 text-sm">
        <div>
            <div className="flex justify-between mb-1">
                <span className="text-muted-foreground">Progreso</span>
                <span className="font-semibold">{project.progreso}%</span>
            </div>
            <Progress value={project.progreso} className="h-2" />
        </div>
        <div className="text-muted-foreground space-y-2">
            <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{cliente?.nombre || 'Cliente desconocido'}</span>
            </div>
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Finaliza: {formattedDate || <Skeleton className="h-4 w-24" />}</span>
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
            <Link href={`/dashboard/projects/${project.id}`}>
                Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
