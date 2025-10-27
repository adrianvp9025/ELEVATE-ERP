'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ListChecks, Loader, CheckCircle } from 'lucide-react';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';

export function ProcessSummaryCards() {
  const empresaId = getCurrentEmpresaId();
  const { DYNAMIC_PROCESS_INSTANCES } = getCompanyData(empresaId);

  const totalProcesses = DYNAMIC_PROCESS_INSTANCES.length;
  const inProgressProcesses = DYNAMIC_PROCESS_INSTANCES.filter(p => p.estado === 'en_progreso').length;
  const completedProcesses = DYNAMIC_PROCESS_INSTANCES.filter(p => p.estado === 'completado').length;
  
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Procesos Totales
          </CardTitle>
          <ListChecks className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalProcesses}</div>
          <p className="text-xs text-muted-foreground">
            Todas las instancias iniciadas.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            En Progreso
          </CardTitle>
          <Loader className="h-4 w-4 text-muted-foreground animate-spin" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600">{inProgressProcesses}</div>
          <p className="text-xs text-muted-foreground">
            Auditorías y procesos activos.
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completados</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{completedProcesses}</div>
          <p className="text-xs text-muted-foreground">
            Procesos finalizados con éxito.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
