import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { ReporteTecnico, ReporteEstado } from '@/lib/types';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import { Calendar, User, Wrench, ArrowRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

interface ReportCardProps {
  report: ReporteTecnico;
}

export function ReportCard({ report }: ReportCardProps) {
  const getStatusBadgeVariant = (status: ReporteEstado): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'aprobado':
        return 'default';
      case 'en_revision':
        return 'secondary';
      case 'rechazado':
        return 'destructive';
      case 'pendiente':
      default:
        return 'outline';
    }
  };

  const getStatusText = (status: ReporteEstado) => {
    const map: Record<ReporteEstado, string> = {
        pendiente: 'Pendiente',
        en_revision: 'En Revisión',
        aprobado: 'Aprobado',
        rechazado: 'Rechazado'
    };
    return map[status];
  }

  const empresaId = getCurrentEmpresaId();
  const { EQUIPOS, USUARIOS } = getCompanyData(empresaId);
  
  const equipo = EQUIPOS.find(e => e.id === report.equipoId);
  const tecnico = USUARIOS.find(u => u.id === report.tecnicoId);
  const formattedDate = format(parseISO(report.fechaCreacion), "d 'de' MMMM, yyyy", { locale: es });

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-lg">Reporte #{report.id.split('-')[1]}</CardTitle>
            <Badge variant={getStatusBadgeVariant(report.estado)}>{getStatusText(report.estado)}</Badge>
        </div>
        <CardDescription className="line-clamp-2 pt-1">{report.descripcion}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4" />
            <span>{equipo?.nombre || 'Equipo desconocido'}</span>
        </div>
        <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{tecnico?.nombre || 'Técnico desconocido'}</span>
        </div>
        <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{formattedDate}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
            <Link href={`/dashboard/reports/${report.id}`}>
                Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
