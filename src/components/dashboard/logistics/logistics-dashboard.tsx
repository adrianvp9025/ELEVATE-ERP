'use client';
import { useState } from 'react';
import { LogisticsMapView } from './logistics-map-view';
import { RoutePlanner } from './route-planner';
import { getCompanyData, getCurrentEmpresaId } from '@/lib/auth';
import type { TechnicalTask, User, Route } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

export function LogisticsDashboard() {
  const empresaId = getCurrentEmpresaId();
  const { TAREAS_TECNICAS, USUARIOS, ROUTES_DATA } = getCompanyData(empresaId);

  const [tasks, setTasks] = useState<TechnicalTask[]>(TAREAS_TECNICAS.filter(t => t.status !== 'finalizada'));
  const [technicians, setTechnicians] = useState<User[]>(USUARIOS.filter(u => u.rol === 'tecnico'));
  const [routes, setRoutes] = useState<Route[]>(ROUTES_DATA);

  // In a real app, this state would be more complex, derived from task assignments
  const unassignedTasks = tasks.filter(t => !routes.some(r => r.stops.some(s => s.taskId === t.id)));
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-150px)]">
      <div className="lg:col-span-2 h-full">
         <LogisticsMapView tasks={tasks} routes={routes} technicians={technicians} />
      </div>
      <div className="lg:col-span-1 h-full overflow-y-auto">
        <RoutePlanner 
          unassignedTasks={unassignedTasks}
          technicians={technicians}
          routes={routes}
          setRoutes={setRoutes}
        />
      </div>
    </div>
  );
}
